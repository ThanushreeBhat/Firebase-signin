import { auth } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  sendEmailVerification,
} from "firebase/auth";

export async function createAccount(email, password) {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await sendEmailVerification(result.user);

    alert("Verification email sent!");
    return result;
  } catch (error) {
    alert(error.message);
    return null;
  }
}
export async function login(email, password) {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    return result;
  } catch (error) {
    alert(error.message);
    return null;
  }
}

export async function logout() {
  try {
    await signOut(auth);
  } catch (error) {
    alert(error.message);
  }
}

export async function resetEmail(email) {
  try {
    await sendPasswordResetEmail(auth, email);
    alert("Password reset email sent!");
  } catch (error) {
    alert(error.message);
  }
}
