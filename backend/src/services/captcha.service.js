import crypto from 'crypto';
import env from '../config/env.js';
import CaptchaChallenge from '../models/CaptchaChallenge.model.js';
import { ApiError } from '../utils/ApiError.js';

const CAPTCHA_EXPIRY_MS = 5 * 60 * 1000;

function signPayload(payloadB64) {
  return crypto
    .createHmac('sha256', env.jwtSecret)
    .update(payloadB64)
    .digest('base64url');
}

/**
 * Generates a single-use HMAC-signed checkbox CAPTCHA token stored in MongoDB (5 min TTL).
 */
export async function createCaptchaChallenge() {
  const nonce = crypto.randomBytes(16).toString('hex');
  const exp = Date.now() + CAPTCHA_EXPIRY_MS;

  await CaptchaChallenge.create({
    nonce,
    used: false,
    expiresAt: new Date(exp),
  });

  const payloadB64 = Buffer.from(JSON.stringify({ nonce, exp })).toString('base64url');
  const sig = signPayload(payloadB64);

  return {
    captchaToken: `${payloadB64}.${sig}`,
  };
}

/**
 * Atomically verifies and consumes a single-use CAPTCHA token so it cannot be replayed.
 */
export async function verifyCaptcha(captchaToken = '', captchaChecked = false) {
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

  if (!payload.nonce || !payload.exp || Date.now() > payload.exp) {
    throw new ApiError(400, 'Verification expired. Please check the box again.');
  }

  // Atomic single-use consumption prevents Postman / script replay attacks
  const consumed = await CaptchaChallenge.findOneAndUpdate(
    {
      nonce: payload.nonce,
      used: false,
      expiresAt: { $gt: new Date() },
    },
    { $set: { used: true } },
    { new: true }
  );

  if (!consumed) {
    throw new ApiError(400, 'Verification already used or expired. Please check the box again.');
  }
}
