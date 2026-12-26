import { verifyAppleCredential } from './appleToken.service.js';
import { findOrLinkAppleUser } from './appleAccountLinking.service.js';
import { generateAuthToken } from './token.service.js';

export async function authenticateWithApple({ code, idToken, state, user }) {
  const appleProfile = await verifyAppleCredential({
    code,
    idToken,
    state,
    appleUser: user,
  });

  const { user: dbUser, profile, isNewUser, linkedExisting } =
    await findOrLinkAppleUser(appleProfile);

  const token = generateAuthToken(dbUser);

  return {
    token,
    user: {
      ...profile.toProfileObject(),
      isEmailVerified: dbUser.isEmailVerified,
      isPrivateRelayEmail: Boolean(dbUser.isPrivateRelayEmail),
      authProviders: dbUser.authProviders,
    },
    isNewUser,
    linkedExisting,
  };
}
