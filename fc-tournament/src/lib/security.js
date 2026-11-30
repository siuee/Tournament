import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

// Dedicated admin account (Firebase Authentication -> Users). The password is never
// stored in this repo or in Firestore; Firebase verifies it server-side, and the
// Firestore/Storage rules only allow deletes for this account's UID.
const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL;

/**
 * Signs in as the admin with the supplied password.
 * Returns true on success (the session is then authorised to delete), false otherwise.
 * Keeps the same signature the delete flows already use.
 */
export async function verifyDeletePassword(inputPassword) {
  if (!inputPassword || !ADMIN_EMAIL) return false;
  try {
    await signInWithEmailAndPassword(auth, ADMIN_EMAIL, inputPassword);
    return true;
  } catch (err) {
    // Don't log the password or the raw error object contents.
    console.error('Admin sign-in failed:', err?.code || 'unknown');
    return false;
  }
}
