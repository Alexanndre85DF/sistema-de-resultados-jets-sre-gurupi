// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getDatabase, ref, set, push, onValue, remove } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDF-ETpfOBpN-QITDc0xEP5ANngjyA0Cs8",
  authDomain: "jets-8a4be.firebaseapp.com",
  projectId: "jets-8a4be",
  storageBucket: "jets-8a4be.firebasestorage.app",
  messagingSenderId: "1033540195067",
  appId: "1:1033540195067:web:1d865848d08069d678565e",
  databaseURL: "https://jets-8a4be-default-rtdb.firebaseio.com"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db, ref, set, push, onValue, remove };
