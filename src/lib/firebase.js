import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 🔥 Your Firebase config (replace with your own keys)
const firebaseConfig = {
  apiKey: "AIzaSyDktO5a6IlcSlAE3NZ3VE-J94LBwr8EcZU",
  authDomain: "cloud-chat-app-ec77f.firebaseapp.com",
  projectId: "cloud-chat-app-ec77f",
  storageBucket: "cloud-chat-app-ec77f.firebasestorage.app",
  messagingSenderId: "657471575738",
  appId: "1:657471575738:web:3aabcf645014f4a1051483"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// 🔐 Authentication service
export const auth = getAuth(app);

// 🗄️ Firestore database
export const db = getFirestore(app);
