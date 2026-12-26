import env from './env.js';
import { ApiError } from '../utils/ApiError.js';

export function getAppleOAuthConfig({ requirePrivateKey = true } = {}) {
  const clientId = env.appleClientId;
  const teamId = env.appleTeamId;
  const keyId = env.appleKeyId;
  const privateKey = env.applePrivateKey;
  const callbackUrl = env.appleCallbackUrl;
  const issuer = env.appleIssuer;
  const tokenUrl = env.appleTokenUrl;
  const jwksUrl = env.appleJwksUrl;

  if (!clientId) {
    throw new ApiError(500, 'Apple OAuth is not configured (missing APPLE_CLIENT_ID).');
  }
  if (!issuer || !jwksUrl) {
    throw new ApiError(
      500,
      'Apple OAuth is not configured (missing APPLE_ISSUER or APPLE_JWKS_URL).'
    );
  }
  if (requirePrivateKey && (!teamId || !keyId || !privateKey || !tokenUrl || !callbackUrl)) {
    throw new ApiError(
      500,
      'Apple OAuth is not configured (missing APPLE_TEAM_ID, APPLE_KEY_ID, APPLE_PRIVATE_KEY, APPLE_TOKEN_URL, or APPLE_CALLBACK_URL).'
    );
  }

  return {
    clientId,
    teamId,
    keyId,
    privateKey,
    callbackUrl,
    issuer,
    tokenUrl,
    jwksUrl,
  };
}
