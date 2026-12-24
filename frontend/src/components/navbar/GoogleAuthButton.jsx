import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { authApi } from '../../config/api';

export default function GoogleAuthButton({
  label = 'Google',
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

  const handleGoogleClick = () => {
    if (loading || disabled) return;

    const clientId = (import.meta.env.VITE_GOOGLE_CLIENT_ID || '').trim();
    if (!clientId) {
      onError?.(
        'Google OAuth is not configured yet. Set VITE_GOOGLE_CLIENT_ID in frontend/.env.'
      );
      return;
    }

    const oauth2 = window.google?.accounts?.oauth2;
    if (!oauth2) {
      onError?.('Google Sign-In script is still loading. Please try again in a moment.');
      return;
    }

    onError?.('');
    setBusy(true);

    try {
      const codeClient = oauth2.initCodeClient({
        client_id: clientId,
        scope: 'openid email profile',
        ux_mode: 'popup',
        callback: async (response) => {
          if (response?.error || !response?.code) {
            setBusy(false);
            if (response?.error !== 'popup_closed_by_user') {
              onError?.('Google sign-in was cancelled or could not be completed.');
            }
            return;
          }

          try {
            const data = await authApi.googleLogin({ code: response.code });
            onSuccess?.(data);
          } catch (err) {
            onError?.(err.message || 'Google authentication failed.');
          } finally {
            setBusy(false);
          }
        },
        error_callback: () => {
          setBusy(false);
          onError?.('Google sign-in popup was blocked or closed.');
        },
      });

      codeClient.requestCode();
    } catch {
      setBusy(false);
      onError?.('Could not initialize Google Sign-In. Please try again.');
    }
  };

  return (
    <button
      type="button"
      onClick={handleGoogleClick}
      disabled={loading || disabled}
      className="w-full py-2.5 px-3 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-[#0F172A] text-[12.5px] font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin text-[#0059D6]" />
      ) : (
        <img src="/icons/Google Logo.svg" alt="" className="w-4 h-4 shrink-0" />
      )}
      <span className="truncate">{loading ? 'Connecting...' : label}</span>
    </button>
  );
}
