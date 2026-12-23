import crypto from 'crypto';
import env from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

export function isCloudinaryConfigured() {
  return Boolean(
    env.cloudinaryCloudName && env.cloudinaryApiKey && env.cloudinaryApiSecret
  );
}

function signCloudinaryParams(params) {
  const sorted = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join('&');
  return crypto
    .createHash('sha1')
    .update(`${sorted}${env.cloudinaryApiSecret}`)
    .digest('hex');
}

export async function uploadProfileImage(dataUri) {
  if (!isCloudinaryConfigured()) {
    throw new ApiError(
      400,
      'Cloudinary credentials are not configured yet. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET to backend/.env.'
    );
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const folder = 'sabkadoctor/profiles';
  const signature = signCloudinaryParams({ folder, timestamp });

  const body = new URLSearchParams({
    file: dataUri,
    api_key: env.cloudinaryApiKey,
    timestamp: String(timestamp),
    folder,
    signature,
  });

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${env.cloudinaryCloudName}/image/upload`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    }
  );

  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.secure_url) {
    throw new ApiError(
      502,
      data?.error?.message || 'Failed to upload profile photo to Cloudinary.'
    );
  }

  return {
    url: data.secure_url,
    publicId: data.public_id,
  };
}

export async function deleteProfileImage(publicId) {
  if (!publicId || !isCloudinaryConfigured()) return;

  const timestamp = Math.floor(Date.now() / 1000);
  const signature = signCloudinaryParams({ public_id: publicId, timestamp });

  const body = new URLSearchParams({
    public_id: publicId,
    api_key: env.cloudinaryApiKey,
    timestamp: String(timestamp),
    signature,
  });

  await fetch(
    `https://api.cloudinary.com/v1_1/${env.cloudinaryCloudName}/image/destroy`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    }
  ).catch(() => {});
}
