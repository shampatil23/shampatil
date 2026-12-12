import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getDatabase, type Database } from 'firebase/database';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY?.trim() || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim() || '',
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL?.trim() || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim() || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim() || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID?.trim() || '',
};

/**
 * True only when the minimum required Firebase Realtime Database
 * environment variables have been configured.
 */
export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.databaseURL &&
    firebaseConfig.projectId
);

let appInstance: FirebaseApp | null = null;
let databaseInstance: Database | null = null;

export function getFirebaseApp(): FirebaseApp | null {
  if (!isFirebaseConfigured) {
    return null;
  }
  if (!appInstance) {
    appInstance =
      getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
  }
  return appInstance;
}

export function getRealtimeDb(): Database | null {
  if (!isFirebaseConfigured) {
    return null;
  }
  if (!databaseInstance) {
    const app = getFirebaseApp();
    if (app) {
      databaseInstance = getDatabase(app);
    }
  }
  return databaseInstance;
}

export const DB_PATHS = {
  root: 'portfolio',
  profile: 'portfolio/profile',
  stats: 'portfolio/stats',
  technologies: 'portfolio/technologies',
  projects: 'portfolio/projects',
  highlights: 'portfolio/highlights',
  experience: 'portfolio/experience',
  education: 'portfolio/education',
  blogs: 'portfolio/blogs',
  gallery: 'portfolio/gallery',
  socialLinks: 'portfolio/socialLinks',
  contactMessages: 'contactMessages',
} as const;
