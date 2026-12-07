import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported, logEvent, type Analytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { getFirestore, doc, getDoc, setDoc, updateDoc, collection, addDoc, getDocs, onSnapshot } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Production Firebase Configuration
export const firebaseConfig = {
  apiKey: "AIzaSyDkZ1sV_r5rQBo3jORK48K4WDe09bsGzSE",
  authDomain: "iportfolio-15688.firebaseapp.com",
  projectId: "iportfolio-15688",
  storageBucket: "iportfolio-15688.firebasestorage.app",
  messagingSenderId: "264629157599",
  appId: "1:264629157599:web:628c633cb3c19e57f8336a",
  measurementId: "G-7N7729SP10"
};

// Initialize Firebase App instance
export const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Initialize Firebase Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();

// Safe Analytics Initialization with environment fallback
let analyticsInstance: Analytics | null = null;
if (typeof window !== "undefined") {
  isSupported()
    .then((supported) => {
      if (supported) {
        analyticsInstance = getAnalytics(app);
        console.log("Firebase Analytics initialized for iportfolio-15688");
      }
    })
    .catch((err) => {
      console.warn("Firebase Analytics initialization skipped:", err);
    });
}

/**
 * Log user actions and page interactions to Firebase Analytics
 */
export function trackFirebaseEvent(eventName: string, params?: Record<string, any>) {
  try {
    if (analyticsInstance) {
      logEvent(analyticsInstance, eventName, params);
    }
  } catch (err) {
    console.debug("Analytics event skipped:", eventName, err);
  }
}

export { analyticsInstance as analytics };
