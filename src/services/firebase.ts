// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAL7CDMwUlTA84G7Iel9wUegQYD71IWHV0",
  authDomain: "shop-36dd8.firebaseapp.com",
  projectId: "shop-36dd8",
  storageBucket: "shop-36dd8.firebasestorage.app",
  messagingSenderId: "76572051632",
  appId: "1:76572051632:web:11d3cb69f9783298275375",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
