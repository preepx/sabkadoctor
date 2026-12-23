const rawApiUrl = (import.meta.env.VITE_API_URL || '').trim();

export const API_BASE_URL = rawApiUrl.replace(/\/+$/, '');

export function apiUrl(path = '') {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${normalizedPath}`;
}

export async function apiRequest(
  path,
  { method = 'GET', body, auth = false, defaultError = 'Request failed.' } = {}
) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth) {
    const token = localStorage.getItem('meditics_token');
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  let response;
  try {
    response = await fetch(apiUrl(path), {
      method,
      headers,
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
  } catch {
    throw new Error(
      'Cannot connect to server. Please check VITE_API_URL and make sure the backend is running.'
    );
  }

  const data = await response.json().catch(() => null);
  if (!response.ok || data?.success === false) {
    if (!data && response.status >= 500) {
      throw new Error('Backend server is not reachable. Please make sure the backend is running.');
    }
    throw new Error(data?.message || defaultError);
  }

  return data;
}

export const authApi = {
  getCaptcha() {
    return apiRequest('/api/auth/captcha', {
      defaultError: 'Failed to generate CAPTCHA.',
    });
  },
  post(endpoint, body) {
    return apiRequest(`/api/auth${endpoint}`, {
      method: 'POST',
      body,
      defaultError: 'Authentication request failed.',
    });
  },
  getMe() {
    return apiRequest('/api/auth/me', {
      auth: true,
      defaultError: 'Failed to load authenticated user.',
    });
  },
};

export const profileApi = {
  getProfile() {
    return apiRequest('/api/profile', {
      auth: true,
      defaultError: 'Failed to load profile.',
    });
  },
  updateProfile(payload) {
    return apiRequest('/api/profile', {
      method: 'PUT',
      body: payload,
      auth: true,
      defaultError: 'Failed to update profile.',
    });
  },
};
