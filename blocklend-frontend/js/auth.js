// js/auth.js

// DOM Elements
const authTitle = document.getElementById('auth-title');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const toggleAuthMode = document.getElementById('toggle-auth-mode');
const toggleText = document.getElementById('toggle-text');
const googleSignInBtn = document.getElementById('google-signin-btn');
const authMessage = document.getElementById('auth-message');

let isLoginMode = true;

// --- Helper Functions ---

function displayError(message) {
    authMessage.textContent = message;
    authMessage.style.opacity = 1;
    authMessage.style.backgroundColor = 'var(--error-red)';
    setTimeout(() => {
        authMessage.style.opacity = 0;
    }, 4000);
}

function toggleMode(event) {
    event.preventDefault();
    isLoginMode = !isLoginMode;

    if (isLoginMode) {
        authTitle.textContent = 'Welcome Back';
        loginForm.style.display = 'block';
        signupForm.style.display = 'none';
        toggleText.textContent = "Don't have an account?";
        toggleAuthMode.textContent = "Sign Up";
    } else {
        authTitle.textContent = 'Create an Account';
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
        toggleText.textContent = "Already have an account?";
        toggleAuthMode.textContent = "Sign In";
    }
}

// --- Event Listeners ---

// Initial State Check
auth.onAuthStateChanged(user => {
    if (user) {
        window.location.href = 'kyc.html';
    }
});

// Toggle Handler
toggleAuthMode.addEventListener('click', toggleMode);

// Email/Password Sign-In Handler
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    auth.signInWithEmailAndPassword(email, password) 
        .catch((error) => {
            let msg = 'Login failed. Please check your credentials.';
            if (error.code === 'auth/user-not-found') {
                msg = 'No account found with this email.';
            } else if (error.code === 'auth/wrong-password') {
                msg = 'Incorrect password.';
            }
            displayError(msg);
        });
});

// Email/Password Sign-Up Handler
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;

    auth.createUserWithEmailAndPassword(email, password) 
        .then(() => {
             alert("Account created successfully! Redirecting to setup...");
        })
        .catch((error) => {
            let msg = 'Account creation failed.';
            if (error.code === 'auth/weak-password') {
                msg = 'Password should be at least 6 characters.';
            } else if (error.code === 'auth/email-already-in-use') {
                msg = 'This email is already in use.';
            }
            displayError(msg);
        });
});

// Google Sign-In Handler
googleSignInBtn.addEventListener('click', () => {
    auth.signInWithPopup(googleProvider)
        .catch((error) => {
            displayError("Google Sign-In failed.");
            console.error(error);
        });
});