// js/dashboard.js (FINAL SYNCHRONIZED CODE)

// Global DOM references (Synchronized with new HTML structure)
const loanModal = document.getElementById('loan-request-modal');
const loanForm = document.getElementById('loan-form');
const roleSwitchContainer = document.getElementById('role-switch-container'); // TARGETS THE HEADER DIV
const currentPortalTitle = document.getElementById('current-portal-title'); 
const mainNav = document.getElementById('main-nav'); 
const roleSelector = document.getElementById('role-selector'); 
const borrowerDashboard = document.getElementById('borrower-dashboard'); 
const lenderDashboard = document.getElementById('lender-dashboard'); 

let currentSessionRole = null; 

// 1. Check Auth State and Load User Data
auth.onAuthStateChanged(user => {
    if (user) {
        loadUserData(user); 
    } else {
        window.location.href = 'index.html'; 
    }
});

async function loadUserData(user) {
    const doc = await db.collection('users').doc(user.uid).get();
    
    if (doc.exists) {
        const userData = doc.data();
        const score = userData.reputationScore || 0; 
        
        // FIX: If no role is set in the session, force the Role Selector view.
        if (!currentSessionRole) {
            showRoleSelector();
        } else {
            // Role is set: Load the dashboard view.
            displayDashboard(currentSessionRole, score);
        }
    } else {
        alert("Profile setup incomplete. Redirecting to KYC.");
        window.location.href = 'kyc.html';
    }
}

// 2. Set Role for Current Session and Switch View
function setRole(role) {
    currentSessionRole = role; 
    
    // Default score for first load (fetched score would be 0 initially)
    const score = 0; 
    
    // Immediately switch to the dashboard view
    displayDashboard(role, score);
}

// 3. Show the Role Selector (Called by "Switch Portal" and on initial load)
function showRoleSelector() {
    // 1. Hide Header Actions (Switch button)
    if(roleSwitchContainer) roleSwitchContainer.style.display = 'none';
    
    // 2. Hide all dashboards
    document.querySelectorAll('.view-panel').forEach(el => el.style.display = 'none');
    
    // 3. Show ONLY the Role Selector panel
    if(roleSelector) roleSelector.style.display = 'block'; 
    
    // 4. Update Header Title and clear navigation
    if(currentPortalTitle) currentPortalTitle.textContent = "Select Portal";
    if(mainNav) mainNav.innerHTML = ''; 
}

// 4. Update Navigation Links in the Sidebar
function updateNavigation(role) {
    if(currentPortalTitle) currentPortalTitle.textContent = `${role} Portal: Overview`;
    
    const navItems = [
        { name: 'Overview', icon: 'fas fa-chart-line', role: 'both', action: `setRole('${role}')` },
        { name: 'Request Loan', icon: 'fas fa-file-invoice-dollar', role: 'Borrower', action: 'openLoanRequest()' },
        { name: 'Manage Collateral', icon: 'fas fa-lock', role: 'Borrower', action: "alert('Collateral Management Page (Module 3) Coming Soon!')" },
        { name: 'Fund Loans', icon: 'fas fa-money-check-alt', role: 'Lender', action: 'viewLoanRequests()' },
        { name: 'Investment History', icon: 'fas fa-history', role: 'Lender', action: "alert('Investment History Page (Module 7) Coming Soon!')" },
    ];

    if(mainNav) mainNav.innerHTML = ''; 
    navItems.forEach(item => {
        if (item.role === 'both' || item.role === role) {
            const link = document.createElement('a');
            link.className = 'nav-item';
            
            if (item.name.includes('Overview')) {
                 link.classList.add('active'); 
            }

            link.setAttribute('href', '#');
            link.setAttribute('onclick', item.action);
            link.innerHTML = `<i class="${item.icon}"></i> ${item.name}`;
            if(mainNav) mainNav.appendChild(link);
        }
    });
}

// 5. Display Correct Dashboard View
function displayDashboard(role, score = 0) {
    if(roleSelector) roleSelector.style.display = 'none';
    
    // FIX: Show the Switch Portal button after a role is selected
    if(roleSwitchContainer) roleSwitchContainer.style.display = 'flex'; 
    
    // Hide all view panels
    document.querySelectorAll('.view-panel').forEach(el => el.style.display = 'none');
    
    // Show the selected dashboard
    if (role === 'Borrower') {
        if(borrowerDashboard) borrowerDashboard.style.display = 'block';
        const creditScoreElement = document.getElementById('credit-score');
        if(creditScoreElement) creditScoreElement.textContent = `${score}%`;
    } else if (role === 'Lender') {
        if(lenderDashboard) lenderDashboard.style.display = 'block';
    }
    
    updateNavigation(role);
}

// --- Loan Request Modal Functions and General Functions ---

const openLoanModal = () => { if(loanModal) loanModal.style.display = 'block'; };
const closeLoanModal = () => {
    if(loanModal) loanModal.style.display = 'none';
    if(loanForm) loanForm.reset();
};
function openLoanRequest() { openLoanModal(); }

loanForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const amount = document.getElementById('loan-amount').value;
    const duration = document.getElementById('loan-duration').value;
    const collateralType = document.getElementById('collateral-type').value;
    const collateralDetails = document.getElementById('collateral-details').value;

    closeLoanModal();
    
    alert(`
        Loan Request Submitted! (Simulated Smart Contract Call)
        Details: Amount: $${amount} USDC | Duration: ${duration} months
        Collateral Type: ${collateralType} | Collateral Proof: ${collateralDetails}
        Status: Awaiting Lender funding.
    `);
    
    if(loanForm) loanForm.reset();
});

window.onclick = function(event) {
    if (loanModal && event.target == loanModal) {
        closeLoanModal();
    }
}

function viewLoanRequests() {
    alert("Viewing available loan requests. Lenders filter these based on reputation and collateral.");
}

function signOutUser() {
    auth.signOut().then(() => {
        window.location.href = 'index.html';
    });
}