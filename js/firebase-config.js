// Firebase Initialization & Dual Storage Fallback System
// Integrated with project: english-ad00c

// CDN Imports for Firebase v10 Modular SDK
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js';
import { 
  getAuth, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signInAnonymously, 
  onAuthStateChanged,
  signOut
} from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';
import { 
  getFirestore, 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  limit, 
  onSnapshot 
} from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

// User Provided Firebase Configuration (english-ad00c)
export const DEFAULT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyC8GkTwAM9lUhNwaR-_qH_-OplMTAxcuy0",
  authDomain: "english-ad00c.firebaseapp.com",
  projectId: "english-ad00c",
  storageBucket: "english-ad00c.firebasestorage.app",
  messagingSenderId: "460743775527",
  appId: "1:460743775527:web:67ba6b4827c5c50f1e0502",
  measurementId: "G-58P8HEQ79H"
};

const STORAGE_KEY_CONFIG = 'craftvoca_firebase_config';

const getSavedFirebaseConfig = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_CONFIG);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error(e);
  }
  return DEFAULT_FIREBASE_CONFIG;
};

let app = null;
let auth = null;
let db = null;
let isFirebaseActive = false;

const initFirebaseSystem = () => {
  const config = getSavedFirebaseConfig();
  if (config && config.apiKey && config.projectId) {
    try {
      app = initializeApp(config);
      auth = getAuth(app);
      db = getFirestore(app);
      isFirebaseActive = true;
      console.log('🔥 Firebase initialized successfully for english-ad00c!');
    } catch (err) {
      console.warn('⚠️ Firebase init failed, running in Local Storage Fallback mode.', err);
      isFirebaseActive = false;
    }
  } else {
    console.log('ℹ️ Firebase config not detected. Running in Local Storage Fallback mode.');
    isFirebaseActive = false;
  }
};

initFirebaseSystem();

export {
  app,
  auth,
  db,
  isFirebaseActive,
  signInWithPopup,
  GoogleAuthProvider,
  signInAnonymously,
  onAuthStateChanged,
  signOut,
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
  getSavedFirebaseConfig,
  STORAGE_KEY_CONFIG
};
