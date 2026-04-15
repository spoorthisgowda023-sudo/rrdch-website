// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCLq_PoSSy2YwlqE64ZlgGDwUdAbVtSWTw",
  authDomain: "rrdch-website.firebaseapp.com",
  projectId: "rrdch-website",
  storageBucket: "rrdch-website.firebasestorage.app",
  messagingSenderId: "1098008398640",
  appId: "1:1098008398640:web:86999f5566106af78056f5",
  measurementId: "G-M8NHZTVYP7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);