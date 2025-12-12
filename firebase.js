import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyC27KAfLiCBHwGKpBfwaqWASj6KdN6kE_4",
  authDomain: "login-auth-57eec.firebaseapp.com",
  projectId: "login-auth-57eec",
  storageBucket: "login-auth-57eec.firebasestorage.app",
  messagingSenderId: "830276908409",
  appId: "1:830276908409:web:8851e7f4d37bae5cbaeba8",
  measurementId: "G-0S63CYKVM7"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);