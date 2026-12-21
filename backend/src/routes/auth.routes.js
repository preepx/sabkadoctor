import { Router } from 'express';
import {
  getCaptcha,
  signupSendOtp,
  signupResendOtp,
  signupVerifyOtp,
  login,
  forgotPasswordSendOtp,
  forgotPasswordResendOtp,
  forgotPasswordVerifyOtp,
  forgotPasswordReset,
  getMe,
} from '../controllers/auth.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import {
  loginLimiter,
  otpSendLimiter,
  otpVerifyLimiter,
  captchaLimiter,
} from '../middlewares/rateLimit.middleware.js';

const router = Router();

router.get('/captcha', captchaLimiter, getCaptcha);
router.post('/signup/send-otp', otpSendLimiter, signupSendOtp);
router.post('/signup/resend-otp', otpSendLimiter, signupResendOtp);
router.post('/signup/verify-otp', otpVerifyLimiter, signupVerifyOtp);
router.post('/login', loginLimiter, login);
router.post('/forgot-password/send-otp', otpSendLimiter, forgotPasswordSendOtp);
router.post('/forgot-password/resend-otp', otpSendLimiter, forgotPasswordResendOtp);
router.post('/forgot-password/verify-otp', otpVerifyLimiter, forgotPasswordVerifyOtp);
router.post('/forgot-password/reset', otpVerifyLimiter, forgotPasswordReset);
router.get('/me', protect, getMe);

export default router;
