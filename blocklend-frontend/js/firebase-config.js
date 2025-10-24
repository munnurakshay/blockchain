// js/firebase-config.js

// **1. PASTE YOUR FIREBASE CONFIG HERE**
const firebaseConfig = {
    apiKey: "AIzaSyAsRIwJUNseQTGSuBurBvfk8BtKRdivlBo",
    authDomain: "blockchain-9ae73.firebaseapp.com",
    projectId: "blockchain-9ae73",
    storageBucket: "blockchain-9ae73.firebasestorage.app",
    messagingSenderId: "931306988003",
    appId: "1:931306988003:web:40d94de2f38991399240d6",
    measurementId: "G-THKVTF8YL7"
  };

// 2. Initialize Firebase
firebase.initializeApp(firebaseConfig);

// 3. Get references to the services we need
const auth = firebase.auth();
const db = firebase.firestore(); 

// 4. Create Google Auth Provider
const googleProvider = new firebase.auth.GoogleAuthProvider();