import env from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

const RECAPTCHA_VERIFY_URL = 'https://www.google.com/recaptcha/api/siteverify';
const MAX_TOKEN_LENGTH = 4096;
const VERIFY_TIMEOUT_MS = 8000;

/**
 * Returns lightweight CAPTCHA provider configuration status without DB writes.
 */
export async function createCaptchaChallenge() {
  return {
    provider: 'recaptcha-v2',
    configured: Boolean(env.recaptchaSecretKey),
  };
}

/**
 * Verifies a Google reCAPTCHA v2 token server-side against Google's siteverify API.
 * Enforces token validity, optional hostname allowlist, and fails closed.
 */
export async function verifyCaptcha(captchaToken = '', options = {}) {
  const { remoteIp = '' } = typeof options === 'object' && options !== null ? options : {};

  if (!env.recaptchaSecretKey) {
    throw new ApiError(
      500,
      'reCAPTCHA verification is not configured on the server. Please set RECAPTCHA_SECRET_KEY.'
    );
  }

  const token = typeof captchaToken === 'string' ? captchaToken.trim() : '';
  if (!token || token.length > MAX_TOKEN_LENGTH) {
    throw new ApiError(400, 'Please complete the "I\'m not a robot" verification.');
  }

  const formData = new URLSearchParams();
  formData.append('secret', env.recaptchaSecretKey);
  formData.append('response', token);
  if (remoteIp) {
    formData.append('remoteip', remoteIp);
  }

  let data;
  try {
    const response = await fetch(RECAPTCHA_VERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: formData.toString(),
      signal: AbortSignal.timeout(VERIFY_TIMEOUT_MS),
    });

    if (!response.ok) {
      throw new Error(`reCAPTCHA HTTP ${response.status}`);
    }

    data = await response.json();
  } catch (error) {
    console.error('[Captcha] reCAPTCHA verification request failed:', error?.message || error);
    throw new ApiError(503, 'Could not verify reCAPTCHA right now. Please try again.');
  }

  if (!data?.success) {
    const errorCodes = Array.isArray(data?.['error-codes']) ? data['error-codes'].join(', ') : '';
    if (env.nodeEnv !== 'production' && errorCodes) {
      console.warn('[Captcha] reCAPTCHA rejected token:', errorCodes);
    }
    throw new ApiError(400, 'reCAPTCHA verification failed or expired. Please try again.');
  }

  if (env.recaptchaAllowedHostnames.length > 0) {
    const returnedHostname = String(data.hostname || '').toLowerCase();
    if (!returnedHostname || !env.recaptchaAllowedHostnames.includes(returnedHostname)) {
      console.warn('[Captcha] Rejected unexpected hostname:', returnedHostname);
      throw new ApiError(400, 'reCAPTCHA domain is not allowed.');
    }
  }
}
