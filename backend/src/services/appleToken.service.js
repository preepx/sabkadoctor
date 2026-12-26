import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import OAuthState from '../models/OAuthState.model.js';
import { getAppleOAuthConfig } from '../config/appleOAuth.config.js';
import { generateAppleClientSecret } from './appleClientSecret.service.js';
import { ApiError } from '../utils/ApiError.js';

let cachedJwks = null;
let cachedJwksAt = 0;
const JWKS_CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

export async function createAppleOAuthState() {
  const state = crypto.randomBytes(24).toString('hex');
  const nonce = crypto.randomBytes(24).toString('hex');
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

  await OAuthState.create({
    state,
    nonce,
    provider: 'apple',
    used: false,
    expiresAt,
  });

  return { state, nonce };
}

export async function consumeAppleOAuthState(state) {
  if (!state || typeof state !== 'string') {
    throw new ApiError(401, 'Missing Apple OAuth state.');
  }

  const record = await OAuthState.findOneAndUpdate(
    {
      state: state.trim(),
      provider: 'apple',
      used: false,
      expiresAt: { $gt: new Date() },
    },
    { $set: { used: true } },
    { new: true }
  );

  if (!record) {
    throw new ApiError(401, 'Invalid or expired Apple OAuth state. Please try again.');
  }

  return record;
}

async function fetchAppleJwks(jwksUrl) {
  if (cachedJwks && Date.now() - cachedJwksAt < JWKS_CACHE_TTL_MS) {
    return cachedJwks;
  }

  const response = await fetch(jwksUrl);
  if (!response.ok) {
    throw new ApiError(502, 'Unable to fetch Apple public verification keys.');
  }

  const body = await response.json().catch(() => null);
  if (!Array.isArray(body?.keys) || body.keys.length === 0) {
    throw new ApiError(502, 'Invalid JWKS response from Apple.');
  }

  cachedJwks = body.keys;
  cachedJwksAt = Date.now();
  return cachedJwks;
}

async function exchangeAppleAuthorizationCode(code) {
  const { clientId, callbackUrl, tokenUrl } = getAppleOAuthConfig({
    requirePrivateKey: true,
  });
  const clientSecret = generateAppleClientSecret();

  const params = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    code: code.trim(),
    grant_type: 'authorization_code',
    redirect_uri: callbackUrl,
  });

  const response = await fetch(tokenUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  });

  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.id_token) {
    throw new ApiError(
      401,
      'Apple authorization code is invalid or expired. Please try again.'
    );
  }

  return data.id_token;
}

function parseBooleanClaim(value) {
  return value === true || value === 'true';
}

function extractOptionalAppleName(appleUser) {
  const first = String(appleUser?.name?.firstName || '').trim();
  const last = String(appleUser?.name?.lastName || '').trim();
  const combined = `${first} ${last}`.trim();
  return combined || '';
}

/**
 * Verifies Apple authorization response (state, optional code exchange,
 * JWKS RS256 signature, issuer, audience, expiration, and nonce).
 */
export async function verifyAppleCredential({
  code,
  idToken,
  state,
  appleUser,
  skipStateCheck = false,
  expectedNonce = null,
}) {
  const { clientId, issuer, jwksUrl } = getAppleOAuthConfig({
    requirePrivateKey: Boolean(code),
  });

  let storedNonce = expectedNonce;
  if (!skipStateCheck) {
    const stateRecord = await consumeAppleOAuthState(state);
    storedNonce = stateRecord.nonce;
  }

  let resolvedIdToken = typeof idToken === 'string' ? idToken.trim() : '';
  if (typeof code === 'string' && code.trim()) {
    resolvedIdToken = await exchangeAppleAuthorizationCode(code);
  }

  if (!resolvedIdToken) {
    throw new ApiError(400, 'Apple identity token or authorization code is required.');
  }

  const decodedComplete = jwt.decode(resolvedIdToken, { complete: true });
  const kid = decodedComplete?.header?.kid;
  if (!kid) {
    throw new ApiError(401, 'Invalid Apple identity token header.');
  }

  const keys = await fetchAppleJwks(jwksUrl);
  let matchingJwk = keys.find((k) => k.kid === kid);
  if (!matchingJwk) {
    // Bust JWKS cache once in case Apple rotated keys
    cachedJwks = null;
    const freshKeys = await fetchAppleJwks(jwksUrl);
    matchingJwk = freshKeys.find((k) => k.kid === kid);
  }

  if (!matchingJwk) {
    throw new ApiError(401, 'Apple signing key not found for this token.');
  }

  const publicKey = crypto.createPublicKey({ key: matchingJwk, format: 'jwk' });

  let payload;
  try {
    payload = jwt.verify(resolvedIdToken, publicKey, {
      algorithms: ['RS256'],
      issuer,
      audience: clientId,
    });
  } catch (err) {
    if (err?.name === 'TokenExpiredError') {
      throw new ApiError(401, 'Apple identity token has expired. Please try again.');
    }
    throw new ApiError(401, 'Invalid Apple identity token.');
  }

  if (!payload?.sub) {
    throw new ApiError(401, 'Apple token is missing subject identifier.');
  }

  if (storedNonce && payload.nonce !== storedNonce) {
    throw new ApiError(401, 'Apple token nonce mismatch.');
  }

  const email = typeof payload.email === 'string' ? payload.email.toLowerCase().trim() : '';
  const emailVerified = email ? parseBooleanClaim(payload.email_verified) : false;
  const isPrivateRelayEmail =
    parseBooleanClaim(payload.is_private_email) ||
    email.endsWith('@privaterelay.appleid.com');

  return {
    appleId: payload.sub,
    email,
    emailVerified,
    isPrivateRelayEmail,
    fullName: extractOptionalAppleName(appleUser),
  };
}
