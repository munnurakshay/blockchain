// js/firebase-config.js

// **1. PASTE YOUR FIREBASE CONFIG HERE**
const firebaseConfig = {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: "",
    measurementId: ""
  };

// 2. Initialize Firebase
firebase.initializeApp(firebaseConfig);

// 3. Get references to the services we need
const auth = firebase.auth();
const db = firebase.firestore(); 

// 4. Create Google Auth Provider
const googleProvider = new firebase.auth.GoogleAuthProvider();
