import { authenticateWithGoogle } from '../services/oauth.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

/**
 * POST /api/auth/oauth/google
 * Verifies a Google credential (ID token or OAuth2 auth code), links/creates the user,
 * and returns a standard JWT session.
 */
export const googleOAuthLogin = asyncHandler(async (req, res) => {
  const { idToken, code } = req.body || {};
  const result = await authenticateWithGoogle({ idToken, code });

  const statusCode = result.isNewUser ? 201 : 200;
  const message = result.isNewUser
    ? 'Account created with Google successfully.'
    : result.linkedExisting
      ? 'Google account linked and logged in successfully.'
      : 'Logged in with Google successfully.';

  res.status(statusCode).json(new ApiResponse(statusCode, result, message));
});
