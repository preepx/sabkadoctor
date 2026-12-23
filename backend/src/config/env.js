import dotenv from 'dotenv';

dotenv.config();

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI || '',
  jwtSecret: process.env.JWT_SECRET || 'sabkadoctor_dev_secret_key',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:3000',
  brevoApiKey: process.env.BREVO_API_KEY || '',
  brevoFromEmail: process.env.BREVO_FROM_EMAIL || '',
  otpExpiryMinutes: Number(process.env.OTP_EXPIRY_MINUTES) || 5,
  cloudinaryCloudName:
    process.env.CLOUDINARY_CLOUD_NAME || process.env.CLOUD_NAME || '',
  cloudinaryApiKey:
    process.env.CLOUDINARY_API_KEY || process.env.CLOUD_API_KEY || '',
  cloudinaryApiSecret:
    process.env.CLOUDINARY_API_SECRET || process.env.CLOUD_API_SECRET || '',
};

export default env;
