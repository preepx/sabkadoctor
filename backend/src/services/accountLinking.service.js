import mongoose from 'mongoose';
import User from '../models/User.model.js';
import ProfileInfo from '../models/ProfileInfo.model.js';
import { ApiError } from '../utils/ApiError.js';

async function runWithOptionalTransaction(work) {
  const session = await mongoose.startSession();
  try {
    let result;
    await session.withTransaction(async () => {
      result = await work(session);
    });
    return result;
  } catch (err) {
    const msg = String(err?.message || '').toLowerCase();
    // Standalone MongoDB instances do not support multi-document transactions.
    if (
      msg.includes('transaction numbers are only allowed on a replica set') ||
      msg.includes('sessions are not supported')
    ) {
      return work(null);
    }
    throw err;
  } finally {
    await session.endSession();
  }
}

async function ensureProfileForUser(user, googleProfile, session) {
  const query = ProfileInfo.findOne({ userId: user._id });
  if (session) query.session(session);
  let profile = await query;

  if (!profile) {
    const [created] = await ProfileInfo.create(
      [
        {
          userId: user._id,
          fullName: user.fullName,
          email: user.email,
          mobileNumber: user.mobileNumber || '',
          age: 28,
          gender: 'Male',
          photoUrl: googleProfile.picture || user.profilePicture || '',
        },
      ],
      session ? { session } : undefined
    );
    profile = created;
  } else if (!profile.photoUrl && googleProfile.picture) {
    profile.photoUrl = googleProfile.picture;
    await profile.save(session ? { session } : undefined);
  }

  return profile;
}

/**
 * Finds an existing user by Google ID or verified email, links providers safely
 * without duplicating accounts or overwriting existing passwords, or creates a new user.
 */
export async function findOrLinkGoogleUser(googleProfile) {
  if (!googleProfile?.emailVerified || !googleProfile?.googleId || !googleProfile?.email) {
    throw new ApiError(403, 'Verified Google account details are required.');
  }

  return runWithOptionalTransaction(async (session) => {
    // Scenario C: Existing Google-linked account
    const byGoogleQuery = User.findOne({ googleId: googleProfile.googleId });
    if (session) byGoogleQuery.session(session);
    const existingByGoogleId = await byGoogleQuery;

    if (existingByGoogleId) {
      let modified = false;
      if (!existingByGoogleId.authProviders.includes('google')) {
        existingByGoogleId.authProviders.push('google');
        modified = true;
      }
      if (!existingByGoogleId.profilePicture && googleProfile.picture) {
        existingByGoogleId.profilePicture = googleProfile.picture;
        modified = true;
      }
      if (!existingByGoogleId.isEmailVerified) {
        existingByGoogleId.isEmailVerified = true;
        modified = true;
      }
      if (modified) {
        await existingByGoogleId.save(session ? { session } : undefined);
      }

      const profile = await ensureProfileForUser(
        existingByGoogleId,
        googleProfile,
        session
      );

      return {
        user: existingByGoogleId,
        profile,
        isNewUser: false,
        linkedExisting: false,
      };
    }

    // Scenarios A & B: Existing email/password account matching verified Google email
    const byEmailQuery = User.findOne({ email: googleProfile.email });
    if (session) byEmailQuery.session(session);
    const existingByEmail = await byEmailQuery;

    if (existingByEmail) {
      if (
        existingByEmail.googleId &&
        existingByEmail.googleId !== googleProfile.googleId
      ) {
        throw new ApiError(
          409,
          'This email is already linked to a different Google account.'
        );
      }

      existingByEmail.googleId = googleProfile.googleId;
      if (!existingByEmail.authProviders.includes('google')) {
        existingByEmail.authProviders.push('google');
      }
      if (!existingByEmail.profilePicture && googleProfile.picture) {
        existingByEmail.profilePicture = googleProfile.picture;
      }
      existingByEmail.isEmailVerified = true;

      await existingByEmail.save(session ? { session } : undefined);

      const profile = await ensureProfileForUser(
        existingByEmail,
        googleProfile,
        session
      );

      return {
        user: existingByEmail,
        profile,
        isNewUser: false,
        linkedExisting: true,
      };
    }

    // New user via Google OAuth
    const [newUser] = await User.create(
      [
        {
          fullName: googleProfile.fullName,
          email: googleProfile.email,
          mobileNumber: '',
          authProviders: ['google'],
          googleId: googleProfile.googleId,
          profilePicture: googleProfile.picture || '',
          isEmailVerified: true,
        },
      ],
      session ? { session } : undefined
    );

    const profile = await ensureProfileForUser(newUser, googleProfile, session);

    return {
      user: newUser,
      profile,
      isNewUser: true,
      linkedExisting: false,
    };
  });
}
