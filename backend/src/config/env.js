import dotenv from 'dotenv';

dotenv.config();

const nodeEnv = process.env.NODE_ENV || 'development';
const jwtSecret = process.env.JWT_SECRET || (nodeEnv === 'production' ? '' : 'sabkadoctor_dev_secret_key');

if (nodeEnv === 'production' && (!jwtSecret || jwtSecret.length < 16)) {
  throw new Error('JWT_SECRET must be set to a strong secret (at least 16 characters) in production.');
}

const recaptchaAllowedHostnames = (process.env.RECAPTCHA_ALLOWED_HOSTNAMES || '')
  .split(',')
  .map((host) => host.trim().toLowerCase())
  .filter(Boolean);

const env = {
  nodeEnv,
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI || '',
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:3000',
  brevoApiKey: process.env.BREVO_API_KEY || '',
  brevoFromEmail: process.env.BREVO_FROM_EMAIL || '',
  otpExpiryMinutes: Number(process.env.OTP_EXPIRY_MINUTES) || 5,
  recaptchaSecretKey: (process.env.RECAPTCHA_SECRET_KEY || '').trim(),
  recaptchaAllowedHostnames,
};

export default env;
