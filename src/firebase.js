// src/firebase.js - Firebase Initialization & Auth Helpers (english-ad00c)

import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signInAnonymously, 
  signOut 
} from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';

const firebaseConfig = {
  apiKey: "AIzaSyC8GkTwAM9lUhNwaR-_qH_-OplMTAxcuy0",
  authDomain: "english-ad00c.firebaseapp.com",
  projectId: "english-ad00c",
  storageBucket: "english-ad00c.firebasestorage.app",
  messagingSenderId: "460743775527",
  appId: "1:460743775527:web:67ba6b4827c5c50f1e0502",
  measurementId: "G-58P8HEQ79H"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const loginWithGoogle = () => signInWithPopup(auth, googleProvider);
export const loginAnonymously = () => signInAnonymously(auth);
export const logout = () => signOut(auth);
