import { OAuth2Client } from 'google-auth-library';
import env from './env.js';
import { ApiError } from '../utils/ApiError.js';

export function getGoogleOAuthConfig() {
  const clientId = env.googleClientId.trim();
  const clientSecret = env.googleClientSecret.trim();
  const callbackUrl = env.googleCallbackUrl.trim();

  if (!clientId) {
    throw new ApiError(
      500,
      'Google OAuth is not configured on the server (missing GOOGLE_CLIENT_ID).'
    );
  }

  return {
    clientId,
    clientSecret,
    callbackUrl,
  };
}

export function createGoogleOAuthClient({ requireSecret = false } = {}) {
  const { clientId, clientSecret, callbackUrl } = getGoogleOAuthConfig();

  if (requireSecret && !clientSecret) {
    throw new ApiError(
      500,
      'Google OAuth is not configured on the server (missing GOOGLE_CLIENT_SECRET).'
    );
  }

  return new OAuth2Client(
    clientId,
    clientSecret || undefined,
    callbackUrl || 'postmessage'
  );
}
