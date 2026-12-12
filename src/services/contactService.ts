import { push, ref, serverTimestamp, set } from 'firebase/database';
import { DB_PATHS, getRealtimeDb, isFirebaseConfigured } from '../lib/firebase';
import type {
  ContactFormPayload,
  ContactSubmissionResult,
} from '../types/portfolio';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function validateContactForm(
  payload: ContactFormPayload
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};
  const name = payload.name.trim();
  const email = payload.email.trim();
  const subject = payload.subject.trim();
  const message = payload.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  } else if (name.length > 120) {
    errors.name = 'Name must be 120 characters or fewer.';
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please provide a valid email address.';
  } else if (email.length > 200) {
    errors.email = 'Email must be 200 characters or fewer.';
  }

  if (subject.length < 2) {
    errors.subject = 'Please add a short subject line.';
  } else if (subject.length > 200) {
    errors.subject = 'Subject must be 200 characters or fewer.';
  }

  if (message.length < 10) {
    errors.message = 'Please include a bit more detail (at least 10 characters).';
  } else if (message.length > 4000) {
    errors.message = 'Message must be 4,000 characters or fewer.';
  }

  return errors;
}

/**
 * Submits a validated contact message to Firebase Realtime Database (`contactMessages/`).
 * When Firebase environment variables are not configured yet, safely informs the visitor
 * that the message passed validation and is ready once Firebase RTDB credentials are connected.
 */
export async function submitContactMessage(
  payload: ContactFormPayload
): Promise<ContactSubmissionResult> {
  const errors = validateContactForm(payload);
  if (Object.keys(errors).length > 0) {
    throw new Error('Please review the highlighted form fields before submitting.');
  }

  const sanitized = {
    name: payload.name.trim(),
    email: payload.email.trim(),
    subject: payload.subject.trim(),
    message: payload.message.trim(),
  };

  const db = getRealtimeDb();
  if (!isFirebaseConfigured || !db) {
    await new Promise((resolve) => setTimeout(resolve, 350));
    return {
      success: true,
      mode: 'preview',
      message:
        'Message validated. Connect your VITE_FIREBASE_* credentials in .env to store live submissions in Firebase Realtime Database.',
    };
  }

  try {
    const messagesRef = ref(db, DB_PATHS.contactMessages);
    const newEntryRef = push(messagesRef);
    await set(newEntryRef, {
      ...sanitized,
      createdAt: serverTimestamp(),
    });

    return {
      success: true,
      mode: 'firebase',
      message: 'Thank you for reaching out. Your message has been delivered.',
      referenceId: newEntryRef.key ?? undefined,
    };
  } catch {
    throw new Error(
      'Unable to deliver your message right now. Please check your connection or try again shortly.'
    );
  }
}
