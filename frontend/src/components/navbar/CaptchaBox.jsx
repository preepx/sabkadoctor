import React, { useEffect, useRef, useState } from 'react';
import { ShieldAlert, RotateCw } from 'lucide-react';

const RECAPTCHA_SCRIPT_ID = 'google-recaptcha-v2-script';
const RECAPTCHA_LOAD_CALLBACK = '__onSabkaDoctorRecaptchaLoad';
const RECAPTCHA_SCRIPT_SRC = `https://www.google.com/recaptcha/api.js?onload=${RECAPTCHA_LOAD_CALLBACK}&render=explicit`;
const SITE_KEY = (import.meta.env.VITE_RECAPTCHA_SITE_KEY || '').trim();

let recaptchaScriptPromise = null;

function loadRecaptchaScript() {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window is not available.'));
  }

  if (window.grecaptcha && typeof window.grecaptcha.render === 'function') {
    return Promise.resolve(window.grecaptcha);
  }

  if (recaptchaScriptPromise) {
    return recaptchaScriptPromise;
  }

  recaptchaScriptPromise = new Promise((resolve, reject) => {
    window[RECAPTCHA_LOAD_CALLBACK] = () => {
      if (window.grecaptcha && typeof window.grecaptcha.render === 'function') {
        resolve(window.grecaptcha);
      } else {
        recaptchaScriptPromise = null;
        reject(new Error('reCAPTCHA failed to initialize.'));
      }
    };

    const existing = document.getElementById(RECAPTCHA_SCRIPT_ID);
    if (existing) {
      existing.addEventListener(
        'error',
        () => {
          recaptchaScriptPromise = null;
          reject(new Error('Failed to load reCAPTCHA script.'));
        },
        { once: true }
      );
      return;
    }

    const script = document.createElement('script');
    script.id = RECAPTCHA_SCRIPT_ID;
    script.src = RECAPTCHA_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onerror = () => {
      recaptchaScriptPromise = null;
      reject(new Error('Failed to load Google reCAPTCHA script.'));
    };
    document.head.appendChild(script);
  });

  return recaptchaScriptPromise;
}

/**
 * Google reCAPTCHA v2 ("I'm not a robot" + image puzzle) widget.
 * Produces a single-use token verified server-side via Google's siteverify API.
 */
export default function CaptchaBox({
  onCheckedChange,
  onTokenChange,
  refreshSignal = 0,
}) {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const onCheckedRef = useRef(onCheckedChange);
  const onTokenRef = useRef(onTokenChange);
  const isFirstRefreshRef = useRef(true);

  const [widgetError, setWidgetError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  onCheckedRef.current = onCheckedChange;
  onTokenRef.current = onTokenChange;

  useEffect(() => {
    onCheckedRef.current?.(false);
    onTokenRef.current?.('');

    if (!SITE_KEY || !containerRef.current) {
      return undefined;
    }

    let cancelled = false;
    const container = containerRef.current;
    setWidgetError('');

    loadRecaptchaScript()
      .then((grecaptcha) => {
        if (cancelled || !container) return;

        container.innerHTML = '';
        widgetIdRef.current = grecaptcha.render(container, {
          sitekey: SITE_KEY,
          theme: 'light',
          size: 'normal',
          callback: (token) => {
            if (cancelled) return;
            setWidgetError('');
            onTokenRef.current?.(token);
            onCheckedRef.current?.(true);
          },
          'expired-callback': () => {
            if (cancelled) return;
            onTokenRef.current?.('');
            onCheckedRef.current?.(false);
          },
          'error-callback': () => {
            if (cancelled) return;
            onTokenRef.current?.('');
            onCheckedRef.current?.(false);
            setWidgetError('reCAPTCHA could not load. Please retry.');
          },
        });
      })
      .catch(() => {
        if (cancelled) return;
        onTokenRef.current?.('');
        onCheckedRef.current?.(false);
        setWidgetError('Could not load Google reCAPTCHA. Disable ad blockers or retry.');
      });

    return () => {
      cancelled = true;
      widgetIdRef.current = null;
      if (container) {
        container.innerHTML = '';
      }
    };
  }, [reloadKey]);

  useEffect(() => {
    if (isFirstRefreshRef.current) {
      isFirstRefreshRef.current = false;
      return;
    }
    onCheckedRef.current?.(false);
    onTokenRef.current?.('');
    setWidgetError('');

    if (widgetIdRef.current !== null && window.grecaptcha?.reset) {
      try {
        window.grecaptcha.reset(widgetIdRef.current);
      } catch {
        setReloadKey((prev) => prev + 1);
      }
    }
  }, [refreshSignal]);

  if (!SITE_KEY) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11.5px] font-medium text-amber-800 flex items-center gap-2">
        <ShieldAlert className="w-4 h-4 shrink-0" />
        <span>reCAPTCHA is not configured (missing VITE_RECAPTCHA_SITE_KEY).</span>
      </div>
    );
  }

  return (
    <div className="pt-0.5">
      <div className="h-[72px] md:h-[56px] w-full flex justify-center overflow-visible">
        <div
          ref={containerRef}
          className="w-[304px] origin-top scale-[0.92] md:scale-[0.72]"
          style={{ transformOrigin: 'top center' }}
        />
      </div>
      {widgetError && (
        <div className="mt-1 flex items-center justify-between gap-2 text-[11px] font-medium text-rose-600">
          <span>{widgetError}</span>
          <button
            type="button"
            onClick={() => setReloadKey((prev) => prev + 1)}
            className="inline-flex items-center gap-1 font-semibold text-[#0059D6] hover:underline shrink-0"
          >
            <RotateCw className="w-3 h-3" />
            <span>Retry</span>
          </button>
        </div>
      )}
    </div>
  );
}
