import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth, setPersistence, inMemoryPersistence } from "firebase/auth";

// NOTE: Firebase web config values are public by design. They identify the project;
// they do NOT grant access. Access is enforced by firestore.rules / storage.rules.
const firebaseConfig = {
  apiKey: "AIzaSyAggsGigZcO4_XwzDtBFkUDCRO4K0HbiEU",
  authDomain: "fc-tournament-6abe3.firebaseapp.com",
  projectId: "fc-tournament-6abe3",
  storageBucket: "fc-tournament-6abe3.firebasestorage.app",
  messagingSenderId: "450534814510",
  appId: "1:450534814510:web:78e9cd5529007d0fae40bf",
  measurementId: "G-5YHWVE1ZB4"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);

// Admin sign-in lives in memory only: a page reload signs the admin out.
export const auth = getAuth(app);
setPersistence(auth, inMemoryPersistence).catch(() => {});
