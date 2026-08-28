// Firebase App
import {
    initializeApp
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-app.js";


// Firebase Authentication
import {
    getAuth
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js";


// Firestore Database
import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js";


// Firebase configuration

const firebaseConfig = {

    apiKey: "AIzaSyCMz9LKsBi8e2YWxAbgAPC3GBkjVCrjYT0",

    authDomain: "squadsync-ai.firebaseapp.com",

    projectId: "squadsync-ai",

    storageBucket: "squadsync-ai.firebasestorage.app",

    messagingSenderId: "24258488373",

    appId: "1:24258488373:web:fcb8304d261a730037297c",

    measurementId: "G-8T7KNZW288"

};


// Initialize Firebase

const app =
    initializeApp(firebaseConfig);


// Authentication

const auth =
    getAuth(app);


// Firestore

const db =
    getFirestore(app);


// Export

export {
    app,
    auth,
    db
};