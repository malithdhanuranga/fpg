import { DEFAULT_CMS_CONTENT } from '../data/defaultContent';
import type { CmsContent, NavLink, SiteSettings, SliceIconKey, SliceItem, WheelSlice } from '../types/cms';

const TOKEN_STORAGE_KEY = 'fpg_cms_token';

export function getAuthToken(): string | null {
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setAuthToken(token: string | null): void {
  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
}

async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getAuthToken();
  const headers = new Headers(init.headers);
  if (!headers.has('Content-Type') && init.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const res = await fetch(path, { ...init, headers });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) {
    const message = data?.error || `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data as T;
}

export async function fetchPublicContent(): Promise<CmsContent> {
  try {
    const data = await apiRequest<CmsContent>('/api/content');
    if (data && data.settings && Array.isArray(data.slices) && data.slices.length > 0) {
      return { ...data, source: 'mysql' };
    }
    return DEFAULT_CMS_CONTENT;
  } catch {
    return DEFAULT_CMS_CONTENT;
  }
}

export async function loginAdmin(email: string, password: string): Promise<{ token: string; email: string }> {
  const res = await apiRequest<{ token: string; user: { email: string } }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  setAuthToken(res.token);
  return { token: res.token, email: res.user.email };
}

export async function verifyAdminSession(): Promise<{ email: string } | null> {
  if (!getAuthToken()) return null;
  try {
    const res = await apiRequest<{ user: { email: string } }>('/api/auth/me');
    return res.user;
  } catch {
    setAuthToken(null);
    return null;
  }
}

export async function updateSettings(settings: Partial<SiteSettings>): Promise<SiteSettings> {
  return apiRequest<SiteSettings>('/api/admin/settings', {
    method: 'PUT',
    body: JSON.stringify(settings),
  });
}

export async function createSlice(payload: { title: string; icon: SliceIconKey }): Promise<WheelSlice> {
  return apiRequest<WheelSlice>('/api/admin/slices', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateSlice(
  id: number,
  payload: Partial<{ title: string; icon: SliceIconKey; sortOrder: number }>,
): Promise<WheelSlice> {
  return apiRequest<WheelSlice>(`/api/admin/slices/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function deleteSlice(id: number): Promise<void> {
  await apiRequest(`/api/admin/slices/${id}`, { method: 'DELETE' });
}

export async function createSliceItem(
  sliceId: number,
  payload: { title: string; description: string },
): Promise<SliceItem> {
  return apiRequest<SliceItem>(`/api/admin/slices/${sliceId}/items`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateSliceItem(
  itemId: number,
  payload: Partial<{ title: string; description: string; sortOrder: number }>,
): Promise<SliceItem> {
  return apiRequest<SliceItem>(`/api/admin/items/${itemId}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function deleteSliceItem(itemId: number): Promise<void> {
  await apiRequest(`/api/admin/items/${itemId}`, { method: 'DELETE' });
}

export async function createNavLink(payload: {
  label: string;
  href: string;
  description: string;
}): Promise<NavLink> {
  return apiRequest<NavLink>('/api/admin/nav-links', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateNavLink(
  id: number,
  payload: Partial<{ label: string; href: string; description: string; sortOrder: number }>,
): Promise<NavLink> {
  return apiRequest<NavLink>(`/api/admin/nav-links/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function deleteNavLink(id: number): Promise<void> {
  await apiRequest(`/api/admin/nav-links/${id}`, { method: 'DELETE' });
}
