// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCy877WzsieVCD_BR2Gg_H33JnAidqQhvk",
  authDomain: "srisai-interiors-demo.firebaseapp.com",
  projectId: "srisai-interiors-demo",
  storageBucket: "srisai-interiors-demo.firebasestorage.app",
  messagingSenderId: "103779380247",
  appId: "1:103779380247:web:cb884e663ab1e151758052"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Cloudinary Settings
export const CLOUDINARY_CLOUD_NAME = "dckwedeg";
export const CLOUDINARY_UPLOAD_PRESET = "interior_unsigned";