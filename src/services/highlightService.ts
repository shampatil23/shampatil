import { ref, set } from 'firebase/database';
import { DEFAULT_HIGHLIGHTS } from '../data/portfolioData';
import { DB_PATHS, getRealtimeDb, isFirebaseConfigured } from '../lib/firebase';
import type { HighlightItem } from '../types/portfolio';
import { fetchRtdbValue } from './rtdbHelper';

const LOCAL_HIGHLIGHTS_KEY = 'sham_portfolio_highlights_v3';
export const HIGHLIGHTS_UPDATED_EVENT = 'portfolio:highlights-updated';

function readLocalHighlights(): HighlightItem[] | null {
  try {
    const raw = window.localStorage.getItem(LOCAL_HIGHLIGHTS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as HighlightItem[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : null;
  } catch {
    return null;
  }
}

function writeLocalHighlights(items: HighlightItem[]) {
  try {
    window.localStorage.setItem(LOCAL_HIGHLIGHTS_KEY, JSON.stringify(items));
  } catch {
    throw new Error(
      'Browser storage quota exceeded. Connect Cloudinary & Firebase RTDB for unlimited high-resolution uploads, or remove older local uploads.'
    );
  }
}

export async function getAllHighlights() {
  const localOverride = readLocalHighlights();
  if (localOverride && !isFirebaseConfigured) {
    return { data: localOverride, source: 'local' as const, error: null };
  }

  const result = await fetchRtdbValue<HighlightItem[]>(
    DB_PATHS.highlights,
    localOverride ?? DEFAULT_HIGHLIGHTS,
    true
  );
  return result;
}

export async function getHomeHighlights() {
  const result = await getAllHighlights();
  return {
    ...result,
    data: result.data.filter((item) => item.featuredOnHome),
  };
}

/**
 * Persists highlights (including Hero background slides) to Firebase Realtime Database
 * when configured, and updates local storage + notifies mounted views immediately.
 */
export async function saveHighlights(
  items: HighlightItem[]
): Promise<{ mode: 'firebase' | 'local'; message: string }> {
  const db = getRealtimeDb();

  if (isFirebaseConfigured && db) {
    try {
      await set(ref(db, DB_PATHS.highlights), items);
      window.localStorage.removeItem(LOCAL_HIGHLIGHTS_KEY);
      window.dispatchEvent(new CustomEvent(HIGHLIGHTS_UPDATED_EVENT));
      return {
        mode: 'firebase',
        message: 'Saved directly to Firebase Realtime Database.',
      };
    } catch {
      // Fall back to local persistence if Firebase rules require admin auth token
      writeLocalHighlights(items);
      window.dispatchEvent(new CustomEvent(HIGHLIGHTS_UPDATED_EVENT));
      return {
        mode: 'local',
        message:
          'Saved locally in this browser. Sign in with Firebase admin privileges to sync globally to Realtime Database.',
      };
    }
  }

  writeLocalHighlights(items);
  window.dispatchEvent(new CustomEvent(HIGHLIGHTS_UPDATED_EVENT));
  return {
    mode: 'local',
    message:
      'Saved and applied immediately across the Hero slideshow and Highlights page.',
  };
}

export function resetLocalHighlights() {
  window.localStorage.removeItem(LOCAL_HIGHLIGHTS_KEY);
  window.dispatchEvent(new CustomEvent(HIGHLIGHTS_UPDATED_EVENT));
}
