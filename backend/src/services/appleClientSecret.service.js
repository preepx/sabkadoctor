import jwt from 'jsonwebtoken';
import { getAppleOAuthConfig } from '../config/appleOAuth.config.js';
import { ApiError } from '../utils/ApiError.js';

/**
 * Generates Apple's short-lived ES256 client_secret JWT signed with APPLE_PRIVATE_KEY.
 */
export function generateAppleClientSecret() {
  const { clientId, teamId, keyId, privateKey, issuer } = getAppleOAuthConfig({
    requirePrivateKey: true,
  });

  try {
    const now = Math.floor(Date.now() / 1000);
    return jwt.sign(
      {
        iss: teamId,
        iat: now,
        exp: now + 5 * 60, // 5 minutes
        aud: issuer,
        sub: clientId,
      },
      privateKey,
      {
        algorithm: 'ES256',
        header: {
          alg: 'ES256',
          kid: keyId,
        },
      }
    );
  } catch {
    throw new ApiError(
      500,
      'Failed to sign Apple client secret. Please verify APPLE_PRIVATE_KEY format.'
    );
  }
}
