import dotenv from 'dotenv';

dotenv.config();

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI || '',
  jwtSecret: process.env.JWT_SECRET || 'sabkadoctor_dev_secret_key',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:3000',
  resendApiKey: process.env.RESEND_API_KEY || '',
  feedbackToEmail: process.env.FEEDBACK_TO_EMAIL || '',
  resendFromEmail: process.env.RESEND_FROM_EMAIL || 'Sabka Doctor <onboarding@resend.dev>',
  otpExpiryMinutes: Number(process.env.OTP_EXPIRY_MINUTES) || 10,
};

export default env;
