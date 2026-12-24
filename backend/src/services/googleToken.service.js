import { createGoogleOAuthClient, getGoogleOAuthConfig } from '../config/googleOAuth.config.js';
import { ApiError } from '../utils/ApiError.js';

const VALID_ISSUERS = new Set([
  'accounts.google.com',
  'https://accounts.google.com',
]);

/**
 * Verifies a Google ID token (or exchanges an authorization code first)
 * using Google's official OAuth2Client.verifyIdToken.
 */
export async function verifyGoogleCredential({ idToken, code }) {
  const { clientId } = getGoogleOAuthConfig();
  let resolvedIdToken = typeof idToken === 'string' ? idToken.trim() : '';

  if (!resolvedIdToken && typeof code === 'string' && code.trim()) {
    const oauthClient = createGoogleOAuthClient({ requireSecret: true });
    try {
      const { tokens } = await oauthClient.getToken({
        code: code.trim(),
        redirect_uri: 'postmessage',
      });
      resolvedIdToken = tokens?.id_token || '';
    } catch {
      throw new ApiError(
        401,
        'Google authorization failed or expired. Please try again.'
      );
    }
  }

  if (!resolvedIdToken) {
    throw new ApiError(400, 'Google authentication token or code is required.');
  }

  const verifyClient = createGoogleOAuthClient();
  let ticket;
  try {
    ticket = await verifyClient.verifyIdToken({
      idToken: resolvedIdToken,
      audience: clientId,
    });
  } catch (err) {
    const msg = String(err?.message || '').toLowerCase();
    if (msg.includes('expired') || msg.includes('used too late')) {
      throw new ApiError(401, 'Google session expired. Please sign in again.');
    }
    throw new ApiError(401, 'Invalid Google authentication token.');
  }

  const payload = ticket.getPayload();
  if (!payload || !payload.sub || !payload.email) {
    throw new ApiError(401, 'Google token is missing required user identity claims.');
  }

  if (!VALID_ISSUERS.has(payload.iss)) {
    throw new ApiError(401, 'Invalid Google token issuer.');
  }

  if (payload.aud !== clientId) {
    throw new ApiError(401, 'Google token audience mismatch.');
  }

  if (!payload.exp || payload.exp * 1000 <= Date.now()) {
    throw new ApiError(401, 'Google authentication token has expired.');
  }

  if (payload.email_verified !== true) {
    throw new ApiError(
      403,
      'Your Google email address is not verified. Please verify it with Google first.'
    );
  }

  return {
    googleId: payload.sub,
    email: payload.email.toLowerCase().trim(),
    emailVerified: true,
    fullName: (payload.name || payload.email.split('@')[0] || 'User').trim(),
    picture: payload.picture || '',
  };
}
