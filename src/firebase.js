// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAJEyL_pjQMMqFlpqAXyhwPufP7jEwKmRc",
  authDomain: "mern-auth-5aae8.firebaseapp.com",
  projectId: "mern-auth-5aae8",
  storageBucket: "mern-auth-5aae8.firebasestorage.app",
  messagingSenderId: "654172304389",
  appId: "1:654172304389:web:7151942272588c72fb186c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);