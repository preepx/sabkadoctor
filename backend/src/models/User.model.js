import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters'],
      maxlength: [80, 'Full name cannot exceed 80 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      unique: true, // Email is the unique account identity
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    mobileNumber: {
      type: String,
      trim: true,
      default: '',
      // Intentionally NOT unique: different email accounts may share the same mobile number
    },
    password: {
      type: String,
      required: function isPasswordRequired() {
        return Array.isArray(this.authProviders)
          ? this.authProviders.includes('local')
          : true;
      },
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,
    },
    authProviders: {
      type: [String],
      enum: ['local', 'google', 'apple'],
      default: ['local'],
    },
    googleId: {
      type: String,
      default: undefined,
    },
    appleId: {
      type: String,
      default: undefined,
    },
    isPrivateRelayEmail: {
      type: Boolean,
      default: false,
    },
    profilePicture: {
      type: String,
      default: '',
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

userSchema.index(
  { googleId: 1 },
  {
    unique: true,
    partialFilterExpression: { googleId: { $type: 'string' } },
  }
);

userSchema.index(
  { appleId: 1 },
  {
    unique: true,
    partialFilterExpression: { appleId: { $type: 'string' } },
  }
);

userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password') || !this.password) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = function comparePassword(candidatePassword) {
  if (!this.password) return Promise.resolve(false);
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.toSafeObject = function toSafeObject() {
  return {
    id: this._id,
    name: this.fullName,
    fullName: this.fullName,
    email: this.email,
    mobileNumber: this.mobileNumber || '',
    phone: this.mobileNumber || '',
    profilePicture: this.profilePicture || '',
    authProviders: this.authProviders || ['local'],
    isPrivateRelayEmail: Boolean(this.isPrivateRelayEmail),
    isEmailVerified: this.isEmailVerified,
    createdAt: this.createdAt,
  };
};

const User = mongoose.model('User', userSchema);
export default User;
