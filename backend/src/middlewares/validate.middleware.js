import { ApiError } from '../utils/ApiError.js';

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

/**
 * Normalizes and validates an Indian (+91) 10-digit mobile number.
 * Accepts E.164 (`+919876543210`) or 10-digit local (`9876543210`).
 */
export function normalizeAndValidateIndianMobile(rawPhone = '') {
  const cleaned = String(rawPhone).replace(/[\s\-()]/g, '');
  const digitsOnly = cleaned.startsWith('+91')
    ? cleaned.slice(3)
    : cleaned.startsWith('91') && cleaned.length === 12
    ? cleaned.slice(2)
    : cleaned;

  if (!/^\d{10}$/.test(digitsOnly)) {
    throw new ApiError(400, 'Please enter a valid 10-digit mobile number with +91.');
  }

  return `+91${digitsOnly}`;
}

export function validateEmail(email = '') {
  const normalized = String(email).trim().toLowerCase();
  if (!EMAIL_REGEX.test(normalized)) {
    throw new ApiError(400, 'Please provide a valid email address.');
  }
  return normalized;
}

export function validatePassword(password = '', label = 'Password') {
  if (typeof password !== 'string' || password.length < 6) {
    throw new ApiError(400, `${label} must be at least 6 characters long.`);
  }
  return password;
}
