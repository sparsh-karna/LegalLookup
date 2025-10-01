// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyDlI69DAa2JD_zBnTXB0xlEvKvwVF-ZjaI",
    authDomain: "sih-project-e6c18.firebaseapp.com",
    projectId: "sih-project-e6c18",
    storageBucket: "sih-project-e6c18.appspot.com",
    messagingSenderId: "86275193098",
    appId: "1:86275193098:web:e2d776f490c94d898d22f3",
    measurementId: "G-GXWCFDHJQ5"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider, signInWithPopup };
