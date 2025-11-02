// Import the functions you need from the Firebase SDKs
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAQsnQkh4M220YreJ1PxEpRv3OGbj-7JQ4",
  authDomain: "movies-74328.firebaseapp.com",
  projectId: "movies-74328",
  storageBucket: "movies-74328.firebasestorage.app",
  messagingSenderId: "217243145663",
  appId: "1:217243145663:web:a692ecb06a8b1240a0fd0a",
  measurementId: "G-3CF6X2B2WY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const analytics = getAnalytics(app);
const db = getFirestore(app); // Database
const auth = getAuth(app); // Authentication
const storage = getStorage(app); // File storage

export { app, analytics, db, auth, storage };