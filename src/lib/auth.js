import { auth } from "./firebase";
import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "firebase/auth";

// 🔵 Google Login
const provider = new GoogleAuthProvider();

export const loginWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    return result.user;
  } catch (err) {
    console.log(err);
  }
};

// 🟢 Email Signup
export const signupWithEmail = async (email, password) => {
  try {
    const user = await createUserWithEmailAndPassword(auth, email, password);
    return user.user;
  } catch (err) {
    console.log(err);
  }
};

// 🟡 Email Login
export const loginWithEmail = async (email, password) => {
  try {
    const user = await signInWithEmailAndPassword(auth, email, password);
    return user.user;
  } catch (err) {
    console.log(err);
  }
};

// 🔴 Logout
export const logoutUser = async () => {
  await signOut(auth);
};
