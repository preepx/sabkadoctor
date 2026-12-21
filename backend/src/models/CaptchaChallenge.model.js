import mongoose from 'mongoose';

const captchaChallengeSchema = new mongoose.Schema(
  {
    nonce: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    used: {
      type: Boolean,
      default: false,
    },
    expiresAt: {
      type: Date,
      required: true,
      index: { expires: 0 }, // Auto-purge after 5 minutes
    },
  },
  {
    timestamps: true,
  }
);

const CaptchaChallenge = mongoose.model('CaptchaChallenge', captchaChallengeSchema);
export default CaptchaChallenge;
