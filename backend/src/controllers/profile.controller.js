import User from '../models/User.model.js';
import ProfileInfo from '../models/ProfileInfo.model.js';
import {
  normalizeAndValidateIndianMobile,
  validateEmail,
} from '../middlewares/validate.middleware.js';
import {
  uploadProfileImage,
  deleteProfileImage,
} from '../services/cloudinary.service.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const ALLOWED_GENDERS = new Set(['Male', 'Female', 'Other']);

async function getOrCreateProfile(user) {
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
  return profile;
}

/**
 * GET /api/profile
 * Returns the authenticated user's ProfileInfo document from MongoDB.
 */
export const getProfile = asyncHandler(async (req, res) => {
  const profile = await getOrCreateProfile(req.user);

  res.status(200).json(
    new ApiResponse(
      200,
      {
        user: {
          ...profile.toProfileObject(),
          isEmailVerified: req.user.isEmailVerified,
        },
      },
      'Profile fetched successfully.'
    )
  );
});

/**
 * PUT /api/profile
 * Updates ProfileInfo (fullName, email, mobileNumber, age, gender, photo) and keeps User auth identity synced.
 */
export const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    throw new ApiError(404, 'User not found.');
  }

  const profile = await getOrCreateProfile(user);

  if (req.body.fullName !== undefined) {
    const fullName = String(req.body.fullName || '').trim();
    if (fullName.length < 2 || fullName.length > 80) {
      throw new ApiError(400, 'Full name must be between 2 and 80 characters.');
    }
    profile.fullName = fullName;
    user.fullName = fullName;
  }

  if (req.body.email !== undefined) {
    const email = validateEmail(req.body.email);
    if (email !== user.email) {
      const existing = await User.findOne({ email, _id: { $ne: user._id } });
      if (existing) {
        throw new ApiError(409, 'Another account is already using this email address.');
      }
      profile.email = email;
      user.email = email;
    }
  }

  if (req.body.mobileNumber !== undefined) {
    const mobile = normalizeAndValidateIndianMobile(req.body.mobileNumber);
    profile.mobileNumber = mobile;
    user.mobileNumber = mobile;
  }

  if (req.body.age !== undefined) {
    const parsedAge = Number(req.body.age);
    if (!Number.isFinite(parsedAge) || parsedAge < 1 || parsedAge > 120) {
      throw new ApiError(400, 'Age must be between 1 and 120.');
    }
    profile.age = Math.round(parsedAge);
  }

  if (req.body.gender !== undefined) {
    const gender = String(req.body.gender || '').trim();
    if (!ALLOWED_GENDERS.has(gender)) {
      throw new ApiError(400, 'Gender must be Male, Female, or Other.');
    }
    profile.gender = gender;
  }

  if (req.body.removePhoto) {
    if (profile.photoPublicId) {
      await deleteProfileImage(profile.photoPublicId);
    }
    profile.photoUrl = '';
    profile.photoPublicId = '';
  } else if (req.body.photoBase64) {
    const photoBase64 = String(req.body.photoBase64);
    if (!photoBase64.startsWith('data:image/')) {
      throw new ApiError(400, 'Invalid image format. Please upload a JPG or PNG image.');
    }
    const uploaded = await uploadProfileImage(photoBase64);
    if (profile.photoPublicId) {
      await deleteProfileImage(profile.photoPublicId);
    }
    profile.photoUrl = uploaded.url;
    profile.photoPublicId = uploaded.publicId;
  }

  await Promise.all([profile.save(), user.save()]);

  res.status(200).json(
    new ApiResponse(
      200,
      {
        user: {
          ...profile.toProfileObject(),
          isEmailVerified: user.isEmailVerified,
        },
      },
      'Profile updated successfully.'
    )
  );
});
