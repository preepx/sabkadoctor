import rateLimit from 'express-rate-limit';

function createLimiter({ windowMs, max, message }) {
  return rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (_req, res) => {
      res.status(429).json({
        success: false,
        statusCode: 429,
        message,
      });
    },
  });
}

// Protect login from brute-force password guessing (10 attempts / 15 min)
export const loginLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many login attempts. Please try again after 15 minutes.',
});

// Protect email OTP sending from spam / quota abuse (5 requests / 15 min)
export const otpSendLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Too many OTP requests. Please wait 15 minutes before trying again.',
});

// Protect OTP verification & password reset from brute-force (10 attempts / 15 min)
export const otpVerifyLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many verification attempts. Please try again after 15 minutes.',
});

// Limit CAPTCHA generation requests (30 requests / 5 min)
export const captchaLimiter = createLimiter({
  windowMs: 5 * 60 * 1000,
  max: 30,
  message: 'Too many CAPTCHA requests. Please wait a moment and try again.',
});
