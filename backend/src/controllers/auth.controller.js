import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import env from '../config/env.js';
import User from '../models/User.model.js';
import ProfileInfo from '../models/ProfileInfo.model.js';
import Otp from '../models/Otp.model.js';
import { sendOtpEmail } from '../services/email.service.js';
import { generateAuthToken } from '../services/token.service.js';
import { createCaptchaChallenge, verifyCaptcha } from '../services/captcha.service.js';
import {
  normalizeAndValidateIndianMobile,
  validateEmail,
  validatePassword,
} from '../middlewares/validate.middleware.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

function generateSixDigitOtp() {
  return String(crypto.randomInt(100000, 1000000));
}

const OTP_COOLDOWN_MS = 60 * 1000;
const MAX_OTP_RESENDS = 3;
const MAX_OTP_ATTEMPTS = 5;

async function createAndSendOtp({ email, purpose, recipientName }) {
  const existingOtp = await Otp.findOne({ email, purpose }).sort({ createdAt: -1 });
  if (existingOtp) {
    const elapsedMs = Date.now() - existingOtp.createdAt.getTime();
    if (elapsedMs < OTP_COOLDOWN_MS) {
      const waitSeconds = Math.ceil((OTP_COOLDOWN_MS - elapsedMs) / 1000);
      throw new ApiError(429, `Please wait ${waitSeconds} seconds before requesting another OTP.`);
    }
  }

  const otp = generateSixDigitOtp();
  const otpHash = await bcrypt.hash(otp, 10);
  const expiresAt = new Date(Date.now() + env.otpExpiryMinutes * 60 * 1000);

  await Otp.deleteMany({ email, purpose });
  await Otp.create({ email, otpHash, purpose, expiresAt, resendCount: 0 });

  return sendOtpEmail({
    to: email,
    otp,
    purpose,
    recipientName,
  });
}

async function resendOtpForPurpose({ email, purpose, recipientName }) {
  const existingOtp = await Otp.findOne({ email, purpose }).sort({ createdAt: -1 });
  if (!existingOtp || existingOtp.expiresAt <= new Date()) {
    throw new ApiError(400, 'OTP session expired or not found. Please start again.');
  }

  const elapsedMs = Date.now() - existingOtp.createdAt.getTime();
  if (elapsedMs < OTP_COOLDOWN_MS) {
    const waitSeconds = Math.ceil((OTP_COOLDOWN_MS - elapsedMs) / 1000);
    throw new ApiError(429, `Please wait ${waitSeconds} seconds before resending OTP.`);
  }

  if ((existingOtp.resendCount || 0) >= MAX_OTP_RESENDS) {
    throw new ApiError(429, 'Maximum OTP resend limit reached. Please start again.');
  }

  const otp = generateSixDigitOtp();
  const otpHash = await bcrypt.hash(otp, 10);
  const expiresAt = new Date(Date.now() + env.otpExpiryMinutes * 60 * 1000);

  await Otp.deleteMany({ email, purpose });
  await Otp.create({
    email,
    otpHash,
    purpose,
    expiresAt,
    resendCount: (existingOtp.resendCount || 0) + 1,
  });

  return sendOtpEmail({
    to: email,
    otp,
    purpose,
    recipientName,
  });
}

async function verifyStoredOtp({ email, purpose, otp, deleteOnSuccess = true }) {
  if (!otp || !/^\d{6}$/.test(String(otp).trim())) {
    throw new ApiError(400, 'Please enter a valid 6-digit OTP.');
  }

  const record = await Otp.findOne({ email, purpose }).sort({ createdAt: -1 });
  if (!record) {
    throw new ApiError(400, 'OTP has expired or is invalid. Please request a new one.');
  }

  if (record.expiresAt < new Date()) {
    await Otp.deleteMany({ email, purpose });
    throw new ApiError(400, 'OTP has expired (5 minutes limit). Please request a new one.');
  }

  if ((record.attempts || 0) >= MAX_OTP_ATTEMPTS) {
    await Otp.deleteMany({ email, purpose });
    throw new ApiError(429, 'Too many incorrect OTP attempts. Please request a new OTP.');
  }

  const isMatch = await bcrypt.compare(String(otp).trim(), record.otpHash);
  if (!isMatch) {
    const updated = await Otp.findOneAndUpdate(
      { _id: record._id },
      { $inc: { attempts: 1 } },
      { new: true }
    );
    const attemptsUsed = updated?.attempts || MAX_OTP_ATTEMPTS;
    if (attemptsUsed >= MAX_OTP_ATTEMPTS) {
      await Otp.deleteMany({ email, purpose });
      throw new ApiError(429, 'Too many incorrect OTP attempts. Please request a new OTP.');
    }
    const remaining = MAX_OTP_ATTEMPTS - attemptsUsed;
    throw new ApiError(400, `Incorrect OTP. ${remaining} attempt(s) remaining.`);
  }

  if (deleteOnSuccess) {
    await Otp.deleteMany({ email, purpose });
  }
}

/**
 * GET /api/auth/captcha
 * Generates an SVG CAPTCHA challenge and signed token.
 */
export const getCaptcha = asyncHandler(async (_req, res) => {
  const challenge = await createCaptchaChallenge();
  res.status(200).json(new ApiResponse(200, challenge, 'CAPTCHA provider status.'));
});

/**
 * POST /api/auth/signup/send-otp
 * Validates signup details, checks email uniqueness, and sends OTP.
 */
export const signupSendOtp = asyncHandler(async (req, res) => {
  await verifyCaptcha(req.body.captchaToken, { remoteIp: req.ip });

  const fullName = String(req.body.fullName || '').trim();
  if (fullName.length < 2) {
    throw new ApiError(400, 'Please enter your full name.');
  }

  const email = validateEmail(req.body.email);
  const mobileNumber = normalizeAndValidateIndianMobile(req.body.mobileNumber);
  validatePassword(req.body.password, 'Password');

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, 'An account with this email already exists. Please log in.');
  }

  const emailResult = await createAndSendOtp({
    email,
    purpose: 'signup',
    recipientName: fullName,
  });

  res.status(200).json(
    new ApiResponse(
      200,
      {
        email,
        mobileNumber,
        ...(emailResult.devOtp ? { devOtp: emailResult.devOtp } : {}),
      },
      'Verification OTP sent to your email.'
    )
  );
});

/**
 * POST /api/auth/signup/verify-otp
 * Verifies the email OTP, creates the user in MongoDB, and returns a JWT token.
 */
export const signupVerifyOtp = asyncHandler(async (req, res) => {
  const fullName = String(req.body.fullName || '').trim();
  if (fullName.length < 2) {
    throw new ApiError(400, 'Please enter your full name.');
  }

  const email = validateEmail(req.body.email);
  const mobileNumber = normalizeAndValidateIndianMobile(req.body.mobileNumber);
  const password = validatePassword(req.body.password, 'Password');

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, 'An account with this email already exists. Please log in.');
  }

  await verifyStoredOtp({
    email,
    purpose: 'signup',
    otp: req.body.otp,
  });

  const user = await User.create({
    fullName,
    email,
    mobileNumber,
    password,
    isEmailVerified: true,
  });

  const profile = await ProfileInfo.create({
    userId: user._id,
    fullName,
    email,
    mobileNumber,
    age: 28,
    gender: 'Male',
  });

  const token = generateAuthToken(user);

  res.status(201).json(
    new ApiResponse(
      201,
      {
        token,
        user: {
          ...profile.toProfileObject(),
          isEmailVerified: user.isEmailVerified,
        },
      },
      'Account created and verified successfully.'
    )
  );
});

/**
 * POST /api/auth/login
 * Authenticates an existing user using Email and Password only.
 */
export const login = asyncHandler(async (req, res) => {
  const email = validateEmail(req.body.email);
  const password = validatePassword(req.body.password, 'Password');

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  let profile = await ProfileInfo.findOne({ userId: user._id });
  if (!profile) {
    profile = await ProfileInfo.create({
      userId: user._id,
      fullName: user.fullName,
      email: user.email,
      mobileNumber: user.mobileNumber,
      age: 28,
      gender: 'Male',
    });
  }

  const token = generateAuthToken(user);

  res.status(200).json(
    new ApiResponse(
      200,
      {
        token,
        user: {
          ...profile.toProfileObject(),
          isEmailVerified: user.isEmailVerified,
        },
      },
      'Logged in successfully.'
    )
  );
});

/**
 * POST /api/auth/forgot-password/send-otp
 * Verifies the email exists and sends a password-reset OTP via Resend.
 */
/**
 * POST /api/auth/signup/resend-otp
 * Resends signup OTP for an active OTP session with cooldown and resend cap.
 */
export const signupResendOtp = asyncHandler(async (req, res) => {
  const email = validateEmail(req.body.email);
  const fullName = String(req.body.fullName || '').trim() || 'User';

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, 'An account with this email already exists. Please log in.');
  }

  const emailResult = await resendOtpForPurpose({
    email,
    purpose: 'signup',
    recipientName: fullName,
  });

  res.status(200).json(
    new ApiResponse(
      200,
      {
        email,
        expiresInMinutes: env.otpExpiryMinutes,
        ...(emailResult.devOtp ? { devOtp: emailResult.devOtp } : {}),
      },
      'OTP resent successfully to your email.'
    )
  );
});

export const forgotPasswordSendOtp = asyncHandler(async (req, res) => {
  await verifyCaptcha(req.body.captchaToken, { remoteIp: req.ip });

  const email = validateEmail(req.body.email);

  const genericMessage = 'If an account exists with this email, a password reset OTP has been sent.';
  const user = await User.findOne({ email });
  if (!user) {
    res.status(200).json(new ApiResponse(200, { email }, genericMessage));
    return;
  }

  const emailResult = await createAndSendOtp({
    email,
    purpose: 'forgot-password',
    recipientName: user.fullName,
  });

  res.status(200).json(
    new ApiResponse(
      200,
      {
        email,
        ...(emailResult.devOtp ? { devOtp: emailResult.devOtp } : {}),
      },
      genericMessage
    )
  );
});

/**
 * POST /api/auth/forgot-password/resend-otp
 * Resends password-reset OTP for an active OTP session with cooldown and resend cap.
 */
export const forgotPasswordResendOtp = asyncHandler(async (req, res) => {
  const email = validateEmail(req.body.email);

  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(400, 'OTP session expired or not found. Please start again.');
  }

  const emailResult = await resendOtpForPurpose({
    email,
    purpose: 'forgot-password',
    recipientName: user.fullName,
  });

  res.status(200).json(
    new ApiResponse(
      200,
      {
        email,
        expiresInMinutes: env.otpExpiryMinutes,
        ...(emailResult.devOtp ? { devOtp: emailResult.devOtp } : {}),
      },
      'Password reset OTP resent to your email.'
    )
  );
});

/**
 * POST /api/auth/forgot-password/verify-otp
 * Verifies the password-reset OTP before showing the new password step.
 */
export const forgotPasswordVerifyOtp = asyncHandler(async (req, res) => {
  const email = validateEmail(req.body.email);

  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(400, 'OTP has expired or is invalid. Please request a new one.');
  }

  await verifyStoredOtp({
    email,
    purpose: 'forgot-password',
    otp: req.body.otp,
    deleteOnSuccess: false,
  });

  res.status(200).json(new ApiResponse(200, { email }, 'OTP verified successfully.'));
});

/**
 * POST /api/auth/forgot-password/reset
 * Verifies OTP, checks password confirmation, and updates the user's password.
 */
export const forgotPasswordReset = asyncHandler(async (req, res) => {
  const email = validateEmail(req.body.email);
  const newPassword = validatePassword(req.body.newPassword, 'New password');
  const confirmPassword = String(req.body.confirmPassword || '');

  if (newPassword !== confirmPassword) {
    throw new ApiError(400, 'New password and confirm password do not match.');
  }

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new ApiError(400, 'OTP has expired or is invalid. Please request a new one.');
  }

  await verifyStoredOtp({
    email,
    purpose: 'forgot-password',
    otp: req.body.otp,
  });

  user.password = newPassword;
  await user.save();

  res.status(200).json(
    new ApiResponse(200, null, 'Password has been reset successfully.')
  );
});

/**
 * GET /api/auth/me
 * Returns the authenticated user's profile.
 */
export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json(
    new ApiResponse(200, { user: req.user.toSafeObject() }, 'Profile fetched successfully.')
  );
});
