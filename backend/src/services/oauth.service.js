import { verifyGoogleCredential } from './googleToken.service.js';
import { findOrLinkGoogleUser } from './accountLinking.service.js';
import { generateAuthToken } from './token.service.js';

export async function authenticateWithGoogle({ idToken, code }) {
  const googleProfile = await verifyGoogleCredential({ idToken, code });
  const { user, profile, isNewUser, linkedExisting } =
    await findOrLinkGoogleUser(googleProfile);

  const token = generateAuthToken(user);

  return {
    token,
    user: {
      ...profile.toProfileObject(),
      isEmailVerified: user.isEmailVerified,
      authProviders: user.authProviders,
    },
    isNewUser,
    linkedExisting,
  };
}
