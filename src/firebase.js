import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyB6ZpVYBtiof7wH2KhoAm_YTnnwupnDQF8",
  authDomain: "digital-card-fd83b.firebaseapp.com",
  projectId: "digital-card-fd83b",
  storageBucket: "digital-card-fd83b.firebasestorage.app",
  messagingSenderId: "120311445007",
  appId: "1:120311445007:web:4f47fa2568410636cf157a",
  measurementId: "G-CL4M2P124P",
};

const app = initializeApp(firebaseConfig);

export const auth      = getAuth(app);
export const db        = getFirestore(app);
export const analytics = getAnalytics(app);