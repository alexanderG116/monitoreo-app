import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBKGiLsu2nj9ha_Ogt0jZymvqnVPlL3VR0",
  authDomain: "monitoreosensores-908c7.firebaseapp.com",
  databaseURL: "https://monitoreosensores-908c7-default-rtdb.firebaseio.com",
  projectId: "monitoreosensores-908c7",
  storageBucket: "monitoreosensores-908c7.firebasestorage.app",
  messagingSenderId: "443158706123",
  appId: "1:443158706123:web:e8ebc736405cbdcc8da84e",
  measurementId: "G-0MLZ2TTBT3"
};

const app = initializeApp(firebaseConfig);

// Exportamos ambas variables para evitar cualquier incompatibilidad
export const db = getDatabase(app);
export const database = db;