
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCh8nzm-CgoAcMeU10DjDVAwgAIOqhVXxY",
  authDomain: "clone-37ba8.firebaseapp.com",
  projectId: "clone-37ba8",
  storageBucket: "clone-37ba8.appspot.com",
  messagingSenderId: "20682285682",
  appId: "1:20682285682:web:1a7f513dfbcd3c6d9ad8eb",
  measurementId: "G-1EFK8FNN4F"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);   
export const db = getFirestore(app);
