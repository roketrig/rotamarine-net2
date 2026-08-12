// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBNm2JfYcVOi79_ro4cvz3qJ-eHLZaS-qs",
  authDomain: "rotamarine.firebaseapp.com",
  projectId: "rotamarine",
  storageBucket: "rotamarine.firebasestorage.app",
  messagingSenderId: "541344928803",
  appId: "1:541344928803:web:7d0c8ebc881277ec004d96"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase servislerini başlat ve dışa aktar
export const db = getFirestore(app);
export const storage = getStorage(app);

// Opsiyonel: Auth da ekleyebilirsiniz
// export const auth = getAuth(app);