// src/lib/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// TODO: replace with your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyA4t2l2GVTWqh0HSfLwvkKVTyvSPe3AitY",
  authDomain: "virtual-therapy-hub.firebaseapp.com",
  projectId: "virtual-therapy-hub",
  storageBucket: "virtual-therapy-hub.firebasestorage.app",
  messagingSenderId: "768483129816",
  appId: "1:768483129816:web:bafedace8e0ff758ac9aad",
  measurementId: "G-D388Y5RV59"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
