import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyD17bxxno_5GGNCQBUtJ4YWOdbDxPO3arM",

  authDomain: "panasonic-e916b.firebaseapp.com",

  databaseURL: "https://panasonic-e916b-default-rtdb.firebaseio.com",

  projectId: "panasonic-e916b",

  storageBucket: "panasonic-e916b.appspot.com",

  messagingSenderId: "439424499061",

  appId: "1:439424499061:web:dcf8d8d88204649fc9a73c",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
export const auth = getAuth(app);

export default db;
