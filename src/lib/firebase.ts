// src/lib/firebase.ts
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";

// If you are seeing an `auth/configuration-not-found` error, it's likely because
// you have not enabled the Google sign-in provider in your Firebase project.
//
// To fix this, go to the Firebase Console for your project:
// 1. Navigate to the "Authentication" section.
// 2. Click on the "Sign-in method" tab.
// 3. Find "Google" in the list of providers and enable it.
//
// This will resolve the configuration error and allow users to sign in.

const firebaseConfig = {
  projectId: "hazy-vrjfz",
  appId: "1:1084091742885:web:f10a27e6eb135f4f142b4c",
  storageBucket: "hazy-vrjfz.firebasestorage.app",
  apiKey: "AIzaSyBD5VZUdocPq2c37cZsFN6C_yM7UNJmcrg",
  authDomain: "hazy-vrjfz.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "1084091742885"
};

// Initialize Firebase
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

const auth = getAuth(app);

export { app, auth };
