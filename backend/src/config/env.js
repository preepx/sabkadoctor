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
  clientUrl: process.env.CLIENT_URL || '',
  backendUrl: process.env.BACKEND_URL || '',
  brevoApiKey: process.env.BREVO_API_KEY || '',
  brevoFromEmail: process.env.BREVO_FROM_EMAIL || '',
  otpExpiryMinutes: Number(process.env.OTP_EXPIRY_MINUTES) || 5,
  cloudinaryCloudName:
    process.env.CLOUDINARY_CLOUD_NAME || process.env.CLOUD_NAME || '',
  cloudinaryApiKey:
    process.env.CLOUDINARY_API_KEY || process.env.CLOUD_API_KEY || '',
  cloudinaryApiSecret:
    process.env.CLOUDINARY_API_SECRET || process.env.CLOUD_API_SECRET || '',
  googleClientId: (process.env.GOOGLE_CLIENT_ID || '').trim(),
  googleClientSecret: (process.env.GOOGLE_CLIENT_SECRET || '').trim(),
  googleCallbackUrl: (process.env.GOOGLE_CALLBACK_URL || '').trim(),
  appleClientId: (process.env.APPLE_CLIENT_ID || '').trim(),
  appleTeamId: (process.env.APPLE_TEAM_ID || '').trim(),
  appleKeyId: (process.env.APPLE_KEY_ID || '').trim(),
  applePrivateKey: (process.env.APPLE_PRIVATE_KEY || '').replace(/\\n/g, '\n').trim(),
  appleCallbackUrl: (process.env.APPLE_CALLBACK_URL || '').trim(),
  appleIssuer: (process.env.APPLE_ISSUER || '').trim(),
  appleTokenUrl: (process.env.APPLE_TOKEN_URL || '').trim(),
  appleJwksUrl: (process.env.APPLE_JWKS_URL || '').trim(),
  recaptchaSecretKey: (process.env.RECAPTCHA_SECRET_KEY || '').trim(),
  recaptchaAllowedHostnames,
};

export default env;
