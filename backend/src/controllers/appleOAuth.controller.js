import { createAppleOAuthState } from '../services/appleToken.service.js';
import { authenticateWithApple } from '../services/appleOAuth.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

/**
 * GET /api/auth/oauth/apple/init
 * Generates single-use OAuth state and nonce for Sign in with Apple.
 */
export const initAppleOAuth = asyncHandler(async (_req, res) => {
  const { state, nonce } = await createAppleOAuthState();
  res.status(200).json(new ApiResponse(200, { state, nonce }, 'Apple OAuth initialized.'));
});

/**
 * POST /api/auth/oauth/apple
 * Verifies Apple authorization code / identity token, links or creates user, and returns JWT.
 */
export const appleOAuthLogin = asyncHandler(async (req, res) => {
  const { code, id_token: idTokenSnake, idToken, state, user } = req.body || {};
  const result = await authenticateWithApple({
    code,
    idToken: idToken || idTokenSnake,
    state,
    user,
  });

  const statusCode = result.isNewUser ? 201 : 200;
  const message = result.isNewUser
    ? 'Account created with Apple successfully.'
    : result.linkedExisting
      ? 'Apple account linked and logged in successfully.'
      : 'Logged in with Apple successfully.';

  res.status(statusCode).json(new ApiResponse(statusCode, result, message));
});
