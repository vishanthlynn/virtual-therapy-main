import { signInAnonymously } from "firebase/auth";
import { auth } from "./firebase"; // relative path to firebase.js

export async function loginAnon() {
  try {
    const userCred = await signInAnonymously(auth);
    console.log("Logged in as:", userCred.user.uid);
  } catch (e) {
    console.error("Auth error", e);
  }
}
