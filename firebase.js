import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// 🔥 Firebase config របស់អ្នក
const firebaseConfig = {
  apiKey: "AIzaSyB3mKpSPVOuM0tGOnDFCBO7dkwPBdwoqKw",
  authDomain: "tictactoe-b4015.firebaseapp.com",
  databaseURL: "https://tictactoe-b4015-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "tictactoe-b4015",
  storageBucket: "tictactoe-b4015.firebasestorage.app",
  messagingSenderId: "197491151074",
  appId: "1:197491151074:web:dfa4ec9463ac0e75a5cebb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db };