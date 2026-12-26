import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { authApi } from '../../config/api';

export default function AppleAuthButton({
  label = 'Apple',
  disabled = false,
  onLoadingChange,
  onSuccess,
  onError,
}) {
  const [loading, setLoading] = useState(false);

  const setBusy = (next) => {
    setLoading(next);
    if (onLoadingChange) onLoadingChange(next);
  };

  const handleAppleClick = async () => {
    if (loading || disabled) return;

    const clientId = (import.meta.env.VITE_APPLE_CLIENT_ID || '').trim();
    const redirectURI =
      (import.meta.env.VITE_APPLE_REDIRECT_URI || '').trim() ||
      `${window.location.origin}/api/auth/oauth/apple/callback`;

    if (!clientId) {
      onError?.(
        'Apple Sign-In is not configured yet. Set VITE_APPLE_CLIENT_ID in frontend/.env.'
      );
      return;
    }

    const appleAuth = window.AppleID?.auth;
    if (!appleAuth) {
      onError?.('Apple Sign-In script is still loading. Please try again in a moment.');
      return;
    }

    onError?.('');
    setBusy(true);

    try {
      const initData = await authApi.initAppleOAuth();
      const { state, nonce } = initData || {};
      if (!state || !nonce) {
        throw new Error('Could not initialize Apple OAuth state.');
      }

      appleAuth.init({
        clientId,
        scope: 'name email',
        redirectURI,
        state,
        nonce,
        usePopup: true,
      });

      const response = await appleAuth.signIn();
      const authPayload = response?.authorization || {};

      if (!authPayload.code && !authPayload.id_token) {
        throw new Error('Apple did not return an authorization response.');
      }

      const data = await authApi.appleLogin({
        code: authPayload.code,
        idToken: authPayload.id_token,
        state: authPayload.state || state,
        user: response?.user,
      });

      onSuccess?.(data);
    } catch (err) {
      const errCode = String(err?.error || err?.message || '').toLowerCase();
      if (
        errCode.includes('popup_closed_by_user') ||
        errCode.includes('user_cancelled_authorize')
      ) {
        onError?.('Apple sign-in was cancelled.');
      } else {
        onError?.(err?.message || 'Apple authentication failed. Please try again.');
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleAppleClick}
      disabled={loading || disabled}
      className="w-full py-2.5 px-3 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-[#0F172A] text-[12.5px] font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin text-[#0F172A]" />
      ) : (
        <img src="/icons/Apple Logo.svg" alt="" className="w-4 h-4 shrink-0" />
      )}
      <span className="truncate">{loading ? 'Connecting...' : label}</span>
    </button>
  );
}
