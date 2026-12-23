import mongoose from 'mongoose';

const profileInfoSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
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
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    mobileNumber: {
      type: String,
      required: [true, 'Mobile number is required'],
      trim: true,
    },
    age: {
      type: Number,
      min: [1, 'Age must be at least 1'],
      max: [120, 'Age cannot exceed 120'],
      default: 28,
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other', ''],
      default: 'Male',
    },
    photoUrl: {
      type: String,
      default: '',
    },
    photoPublicId: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

profileInfoSchema.methods.toProfileObject = function toProfileObject() {
  return {
    id: this.userId,
    name: this.fullName,
    fullName: this.fullName,
    email: this.email,
    mobileNumber: this.mobileNumber,
    phone: this.mobileNumber,
    age: this.age,
    gender: this.gender,
    photoUrl: this.photoUrl || '',
    createdAt: this.createdAt,
  };
};

const ProfileInfo = mongoose.model('ProfileInfo', profileInfoSchema);
export default ProfileInfo;
