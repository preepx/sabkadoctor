# Sign in with Apple (Apple OAuth 2.0) Setup Guide

Follow these steps in the **Apple Developer Portal** to enable Sign in with Apple for Sabka Doctor.

---

## 1. Apple Developer Account Requirements
- An active **Apple Developer Program** membership is required to register App IDs, Services IDs, and Sign in with Apple keys.

## 2. Create an App ID & Enable Sign in with Apple
1. Go to **Certificates, Identifiers & Profiles → Identifiers**.
2. Click **+** → select **App IDs** → **App** → Continue.
3. Enter a **Description** (e.g., `Sabka Doctor`) and **Bundle ID** (e.g., `com.sabkadoctor.web`).
4. Under **Capabilities**, check **Sign in with Apple** → Continue → **Register**.

## 3. Create a Services ID (Your `APPLE_CLIENT_ID` / `VITE_APPLE_CLIENT_ID`)
1. Go to **Identifiers** → click **+** → select **Services IDs** → Continue.
2. Enter a **Description** (e.g., `Sabka Doctor Web`) and an **Identifier** (e.g., `com.sabkadoctor.web.service`).
   - This **Identifier** is your `APPLE_CLIENT_ID` and `VITE_APPLE_CLIENT_ID`.
3. Check **Sign in with Apple** and click **Configure**.

## 4. Configure Website Domains & Return URLs
Inside the **Sign in with Apple** configuration for your Services ID:
1. Select your **Primary App ID** created in Step 2.
2. **Domains and Subdomains**:
   - Add your HTTPS production domain (e.g., `sabkadoctor.vercel.app`).
   - *Note*: Apple does **not** accept bare `localhost` or `http://` domains.
3. **Return URLs**:
   - Add your HTTPS callback URL: `https://<your-domain>/api/auth/oauth/apple/callback`
4. Click **Next → Done → Continue → Save**.

## 5. Create a Sign in with Apple Private Key (`.p8`)
1. Go to **Keys** → click **+** → enter a **Key Name** (e.g., `Sabka Doctor Apple Auth Key`).
2. Check **Sign in with Apple** → click **Configure** → select your **Primary App ID** → Save.
3. Click **Continue → Register**.
4. **Download the `.p8` file immediately** (you can only download it once) and note the **Key ID** (`APPLE_KEY_ID`).

## 6. Find Your Team ID (`APPLE_TEAM_ID`)
- Look at the top-right corner of the Apple Developer portal under your account name, or go to **Membership Details → Team ID**.

## 7. Configure Backend & Frontend Environment Variables
In `backend/.env`:
```env
APPLE_CLIENT_ID=com.sabkadoctor.web.service
APPLE_TEAM_ID=<YOUR_10_CHAR_TEAM_ID>
APPLE_KEY_ID=<YOUR_10_CHAR_KEY_ID>
APPLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----"
APPLE_CALLBACK_URL=https://<your-domain>/api/auth/oauth/apple/callback
APPLE_ISSUER=https://appleid.apple.com
APPLE_TOKEN_URL=https://appleid.apple.com/auth/token
APPLE_JWKS_URL=https://appleid.apple.com/auth/keys
```

In `frontend/.env`:
```env
VITE_APPLE_CLIENT_ID=com.sabkadoctor.web.service
VITE_APPLE_REDIRECT_URI=https://<your-domain>/api/auth/oauth/apple/callback
```

## 8. Localhost Development Limitations & HTTPS
- Apple **rejects `http://localhost`** in Services ID domain/return URLs.
- To test Sign in with Apple locally, use an **HTTPS tunnel** (such as `ngrok` or `cloudflared`) pointing to your frontend/backend, and register that HTTPS tunnel domain and callback URL in your Services ID.

## 9. Production Domain Configuration
- Add your final production domain (without `https://`) under **Domains and Subdomains**.
- Add `https://<your-production-domain>/api/auth/oauth/apple/callback` under **Return URLs** and set the same value in `APPLE_CALLBACK_URL` and `VITE_APPLE_REDIRECT_URI`.
