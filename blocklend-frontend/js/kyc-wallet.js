// js/kyc-wallet.js (Includes TEMPORARY MetaMask Bypass)

// DOM Elements
const detailsForm = document.getElementById('details-form');
const walletStep = document.getElementById('wallet-step'); 
const connectWalletBtn = document.getElementById('connect-wallet-btn');
const proceedBtn = document.getElementById('proceed-btn');
const walletStatus = document.getElementById('wallet-status');
const walletAddressDisplay = document.getElementById('wallet-address');
const kycMessage = document.getElementById('kyc-message');

// Progress Tracker Elements
const step1 = document.getElementById('step-1');
const step2 = document.getElementById('step-2');
const step3 = document.getElementById('step-3');

let connectedAddress = null;

// --- Helper Functions ---

function displayMessage(message, isError = true) {
    kycMessage.textContent = message;
    kycMessage.style.opacity = 1;
    kycMessage.style.backgroundColor = isError ? 'var(--error-red)' : 'var(--success-green)'; 
    setTimeout(() => {
        kycMessage.style.opacity = 0;
    }, 4000);
}

function updateProgress(currentStep) {
    step1.classList.remove('completed', 'active');
    step2.classList.remove('completed', 'active');
    step3.classList.remove('completed', 'active');

    if (currentStep === 1) {
        step1.classList.add('active');
    } else if (currentStep === 2) {
        step1.classList.add('completed');
        step2.classList.add('active');
    } else if (currentStep === 3) {
        step1.classList.add('completed');
        step2.classList.add('completed');
        step3.classList.add('completed');
    }
}

// 1. Initial Auth Check
auth.onAuthStateChanged(user => {
    if (!user) {
        window.location.href = 'index.html';
    } else {
        updateProgress(1); 
        db.collection('users').doc(user.uid).get().then(doc => {
            if (doc.exists && doc.data().walletAddress) {
                window.location.href = 'dashboard.html';
            }
        });
    }
});


// 2. Handle User Details Form Submission (Step 1 -> Step 2)
detailsForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const user = auth.currentUser;
    if (!user) return displayMessage("Authentication error. Please sign in again.", true);

    const fullName = document.getElementById('full-name').value.trim();
    const phoneNumber = document.getElementById('phone-number').value.trim();
    const country = document.getElementById('country').value; 

    if (!fullName || !phoneNumber || !country || country === "Select Country of Residence") {
        return displayMessage("Please complete all required details.", true);
    }

    try {
        await db.collection('users').doc(user.uid).set({
            email: user.email,
            fullName: fullName,
            phoneNumber: phoneNumber,
            country: country,
            walletAddress: null,
            role: null,
            reputationScore: 0
        }, { merge: true });

        // UI Transition: Advance to Step 2
        displayMessage("Details saved successfully! Proceed to Wallet Setup.", false);
        
        detailsForm.style.display = 'none'; 
        walletStep.style.display = 'block'; 
        updateProgress(2); 

    } catch (error) {
        console.error("Failed to save details:", error); 
        displayMessage("Failed to save details. Check your connection or console.", true);
    }
});


// 3. Handle MetaMask Connection (TEMPORARY BYPASS LOGIC)
connectWalletBtn.addEventListener('click', async () => {
    
    // --- TEMPORARY BYPASS START ---
    // NOTE: This logic replaces the Ethers.js code until MetaMask is installed.
    
    const placeholderAddress = '0x1A2B3C4D5E6F7A8B9C0D1E2F3A4B5C6D7E8F9A0B';
    const placeholderSignature = '0xDEADAFFEBEEFDEADBEEFDEADBEEFDEADBEEFDEADBEEFDEADBEEFDEADBEEF';
    const user = auth.currentUser;
    
    if (!user) {
        return displayMessage("Bypass failed. User not authenticated.", true);
    }

    try {
        // Save placeholder data to simulate a successful connection
        await db.collection('users').doc(user.uid).update({
            walletAddress: placeholderAddress,
            walletSignature: placeholderSignature,
        });

        // Final UI Update (Simulated Success)
        connectedAddress = placeholderAddress;
        walletStatus.textContent = 'Wallet Connection SIMULATED! ✅';
        walletAddressDisplay.textContent = `Address: ${placeholderAddress.substring(0, 6)}...${placeholderAddress.slice(-4)}`;
        
        connectWalletBtn.style.display = 'none'; 
        proceedBtn.disabled = false;
        updateProgress(3); 
        displayMessage("MetaMask connection bypassed for testing.", false);
        
    } catch (error) {
        console.error("SIMULATED connection failed to update Firebase:", error);
        displayMessage("Bypass failed. Check Firebase config/rules.", true);
    }
    
    // --- TEMPORARY BYPASS END ---
});


// 4. Handle Proceed to Dashboard (Final Step)
proceedBtn.addEventListener('click', () => {
    if (connectedAddress) {
        window.location.href = 'dashboard.html';
    } else {
        displayMessage('Please connect and verify your wallet before proceeding.', true);
    }
});