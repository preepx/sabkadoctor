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

async function ensureProfileForUser(user, session) {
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
          photoUrl: user.profilePicture || '',
        },
      ],
      session ? { session } : undefined
    );
    profile = created;
  }

  return profile;
}

/**
 * Links or authenticates an Apple user:
 * - Scenario D: Already linked by appleId (works even if Apple omits email on subsequent logins)
 * - Scenarios A/B/C: Matches verified email to existing local/Google user without duplicating or overwriting password/profile
 * - New user: Requires verified email from Apple
 */
export async function findOrLinkAppleUser(appleProfile) {
  if (!appleProfile?.appleId) {
    throw new ApiError(401, 'Apple user identifier is required.');
  }

  return runWithOptionalTransaction(async (session) => {
    // Scenario D: Existing Apple-linked account (authenticate by stable sub)
    const byAppleQuery = User.findOne({ appleId: appleProfile.appleId });
    if (session) byAppleQuery.session(session);
    const existingByAppleId = await byAppleQuery;

    if (existingByAppleId) {
      let modified = false;
      if (!existingByAppleId.authProviders.includes('apple')) {
        existingByAppleId.authProviders.push('apple');
        modified = true;
      }
      if (appleProfile.isPrivateRelayEmail && !existingByAppleId.isPrivateRelayEmail) {
        existingByAppleId.isPrivateRelayEmail = true;
        modified = true;
      }
      if (modified) {
        await existingByAppleId.save(session ? { session } : undefined);
      }

      const profile = await ensureProfileForUser(existingByAppleId, session);

      return {
        user: existingByAppleId,
        profile,
        isNewUser: false,
        linkedExisting: false,
      };
    }

    // Never link or create an account without a verified email when appleId is not yet linked
    if (!appleProfile.email || !appleProfile.emailVerified) {
      throw new ApiError(
        403,
        'Apple did not provide a verified email address. Please sign in with your existing email or Google account first.'
      );
    }

    // Scenarios A, B, C: Existing local or Google account matching verified Apple email
    const byEmailQuery = User.findOne({ email: appleProfile.email });
    if (session) byEmailQuery.session(session);
    const existingByEmail = await byEmailQuery;

    if (existingByEmail) {
      if (
        existingByEmail.appleId &&
        existingByEmail.appleId !== appleProfile.appleId
      ) {
        throw new ApiError(
          409,
          'This email is already linked to a different Apple account.'
        );
      }

      existingByEmail.appleId = appleProfile.appleId;
      if (!existingByEmail.authProviders.includes('apple')) {
        existingByEmail.authProviders.push('apple');
      }
      if (appleProfile.isPrivateRelayEmail) {
        existingByEmail.isPrivateRelayEmail = true;
      }
      existingByEmail.isEmailVerified = true;

      await existingByEmail.save(session ? { session } : undefined);

      const profile = await ensureProfileForUser(existingByEmail, session);

      return {
        user: existingByEmail,
        profile,
        isNewUser: false,
        linkedExisting: true,
      };
    }

    // Brand new Apple user (use name from first-time Apple payload, or email prefix)
    const resolvedName =
      appleProfile.fullName || appleProfile.email.split('@')[0] || 'Apple User';

    const [newUser] = await User.create(
      [
        {
          fullName: resolvedName,
          email: appleProfile.email,
          mobileNumber: '',
          authProviders: ['apple'],
          appleId: appleProfile.appleId,
          isPrivateRelayEmail: Boolean(appleProfile.isPrivateRelayEmail),
          isEmailVerified: true,
        },
      ],
      session ? { session } : undefined
    );

    const profile = await ensureProfileForUser(newUser, session);

    return {
      user: newUser,
      profile,
      isNewUser: true,
      linkedExisting: false,
    };
  });
}
