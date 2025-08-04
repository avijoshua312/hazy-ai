// src/lib/firebase.ts
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";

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
