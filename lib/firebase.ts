// lib/firebase.ts
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCN2-9n5lJmzs_SfIQUkwRoyIw1PhrNMpY", // Note: This key is public and safe to expose
  authDomain: "supportkbv2.firebaseapp.com",
  projectId: "supportkbv2",
  storageBucket: "supportkbv2.firebasestorage.app",
  messagingSenderId: "386607178997",
  appId: "1:386607178997:web:6fd9748d08f2836cccd1bc",
  measurementId: "G-5TS7GFR28X"
};

// Initialize Firebase
// We add a check to see if the app is already initialized
// This prevents errors in Next.js hot-reloading environment
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
