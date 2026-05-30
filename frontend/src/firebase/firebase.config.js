import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  // apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  // authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  // projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  // storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  // messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  // appId: import.meta.env.VITE_FIREBASE_APP_ID,
  apiKey: "AIzaSyAUPWGmhVUe_eULnoZGnvRCIJiHz5RrNNU",
  authDomain: "digilife-41c7a.firebaseapp.com",
  projectId: "digilife-41c7a",
  storageBucket: "digilife-41c7a.firebasestorage.app",
  messagingSenderId: "1028386441482",
  appId: "1:1028386441482:web:df8a112904bce80a4f12f3"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default auth;
