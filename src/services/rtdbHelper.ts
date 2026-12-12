import { get, ref } from 'firebase/database';
import { getRealtimeDb } from '../lib/firebase';

/**
 * Converts Firebase RTDB object maps or arrays into a clean typed array.
 */
export function normalizeRtdbList<T>(raw: unknown): T[] | null {
  if (!raw) return null;
  if (Array.isArray(raw)) {
    return raw.filter(Boolean) as T[];
  }
  if (typeof raw === 'object') {
    const entries = Object.values(raw as Record<string, T>);
    return entries.length > 0 ? entries : null;
  }
  return null;
}

/**
 * Fetches a node from Firebase Realtime Database when configured.
 * Gracefully falls back to local default data when Firebase is not yet configured
 * or the requested node has not been seeded yet.
 */
export async function fetchRtdbValue<T>(
  path: string,
  fallback: T,
  asList = false
): Promise<{ data: T; source: 'firebase' | 'local'; error: string | null }> {
  const db = getRealtimeDb();
  if (!db) {
    return { data: fallback, source: 'local', error: null };
  }

  try {
    const snapshot = await get(ref(db, path));
    if (!snapshot.exists()) {
      return { data: fallback, source: 'local', error: null };
    }
    const raw = snapshot.val();
    if (asList) {
      const normalized = normalizeRtdbList(raw);
      if (normalized && normalized.length > 0) {
        return { data: normalized as unknown as T, source: 'firebase', error: null };
      }
      return { data: fallback, source: 'local', error: null };
    }
    return {
      data: { ...(fallback as object), ...(raw as object) } as T,
      source: 'firebase',
      error: null,
    };
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : 'Unable to load live data from Firebase Realtime Database.';
    return { data: fallback, source: 'local', error: message };
  }
}
