import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your config
const firebaseConfig = {
  apiKey: "AIzaSyAHw4vC31h__m4Pdq_7qur8BE_9cMkmlIc",
  authDomain: "miku-expense-app.firebaseapp.com",
  projectId: "miku-expense-app",
  storageBucket: "miku-expense-app.firebasestorage.app",
  messagingSenderId: "1059856892730",
  appId: "1:1059856892730:web:b40048ee740484c676c603"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// 🔥 IMPORTANT exports
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);