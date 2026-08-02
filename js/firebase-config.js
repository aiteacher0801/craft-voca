// Firebase Initialization & Dual Storage Fallback System
// Integrated with project: english-f8f01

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

// User Provided Firebase Configuration (english-f8f01)
export const DEFAULT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyBoWoBrjm7fwxejNoIvRGC--Pe2wYYgeU8",
  authDomain: "english-f8f01.firebaseapp.com",
  projectId: "english-f8f01",
  storageBucket: "english-f8f01.firebasestorage.app",
  messagingSenderId: "979168506021",
  appId: "1:979168506021:web:a0fe8c94c969669e6c9d4c",
  measurementId: "G-9S5Y8D1ZW0"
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
      console.log('🔥 Firebase initialized successfully for english-f8f01!');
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
