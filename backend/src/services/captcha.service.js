import crypto from 'crypto';
import env from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

const CAPTCHA_EXPIRY_MS = 5 * 60 * 1000;

function signPayload(payloadB64) {
  return crypto
    .createHmac('sha256', env.jwtSecret)
    .update(payloadB64)
    .digest('base64url');
}

/**
 * Generates a stateless HMAC-signed checkbox CAPTCHA token valid for 5 minutes.
 */
export function createCaptchaChallenge() {
  const payload = {
    nonce: crypto.randomBytes(12).toString('hex'),
    exp: Date.now() + CAPTCHA_EXPIRY_MS,
  };

  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = signPayload(payloadB64);

  return {
    captchaToken: `${payloadB64}.${sig}`,
  };
}

/**
 * Validates the checkbox CAPTCHA state and signed token.
 */
export function verifyCaptcha(captchaToken = '', captchaChecked = false) {
  if (!captchaChecked || !captchaToken) {
    throw new ApiError(400, 'Please verify that you are not a robot.');
  }

  const parts = String(captchaToken).split('.');
  if (parts.length !== 2) {
    throw new ApiError(400, 'Invalid verification token. Please check the box again.');
  }

  const [payloadB64, sig] = parts;
  const expectedSig = signPayload(payloadB64);
  if (
    sig.length !== expectedSig.length ||
    !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))
  ) {
    throw new ApiError(400, 'Invalid verification token. Please check the box again.');
  }

  let payload;
  try {
    payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
  } catch {
    throw new ApiError(400, 'Invalid verification token. Please check the box again.');
  }

  if (!payload.exp || Date.now() > payload.exp) {
    throw new ApiError(400, 'Verification expired. Please check the box again.');
  }
}
