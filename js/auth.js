// ===== USER AUTHENTICATION SYSTEM =====

// Initialize users from localStorage
function initializeUsers() {
    let users = [];

    try {
        users = JSON.parse(localStorage.getItem('svestonUsers')) || [];
    } catch (error) {
        users = [];
    }

    if (!Array.isArray(users) || users.length === 0) {
        users = [
            {
                id: 1,
                name: "Demo User",
                email: "demo@sveston.com",
                password: "demo123", // In production, this would be hashed
                phone: "03001234567",
                isAdmin: false,
                createdAt: new Date().toISOString()
            }
        ];
    }

    users = users.map(user => ({
        ...user,
        isAdmin: !!user.isAdmin
    }));

    const adminExists = users.some(user => user.email === 'admin@sveston.com');
    if (!adminExists) {
        const nextId = users.length ? Math.max(...users.map(user => user.id || 0)) + 1 : 1;
        users.push({
            id: nextId,
            name: "Store Admin",
            email: "admin@sveston.com",
            password: "admin123", // In production, this would be hashed
            phone: "03007654321",
            isAdmin: true,
            createdAt: new Date().toISOString()
        });
    }

    localStorage.setItem('svestonUsers', JSON.stringify(users));
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeUsers();
    checkUserSession();
    setupEventListeners();
});

// Check if user is already logged in
function checkUserSession() {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        window.location.href = 'index.html';
    }
}

// Setup event listeners
function setupEventListeners() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Signup form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }

    // Toggle password visibility
    const toggleLoginPassword = document.getElementById('toggleLoginPassword');
    if (toggleLoginPassword) {
        toggleLoginPassword.addEventListener('click', function() {
            togglePasswordVisibility('loginPassword', this);
        });
    }

    const toggleSignupPassword = document.getElementById('toggleSignupPassword');
    if (toggleSignupPassword) {
        toggleSignupPassword.addEventListener('click', function() {
            togglePasswordVisibility('signupPassword', this);
        });
    }

    const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');
    if (toggleConfirmPassword) {
        toggleConfirmPassword.addEventListener('click', function() {
            togglePasswordVisibility('confirmPassword', this);
        });
    }

    // Social login buttons
    const googleLogin = document.getElementById('googleLogin');
    if (googleLogin) {
        googleLogin.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Google login is coming soon!', 'info');
        });
    }

    const facebookLogin = document.getElementById('facebookLogin');
    if (facebookLogin) {
        facebookLogin.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Facebook login is coming soon!', 'info');
        });
    }
}

// Toggle password visibility
function togglePasswordVisibility(inputId, button) {
    const input = document.getElementById(inputId);
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Handle Login
function handleLogin(e) {
    e.preventDefault();
    
    // Clear previous errors
    clearErrors();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Validation
    if (!email) {
        showError('loginEmailError', 'Email is required');
        return;
    }
    
    if (!isValidEmail(email)) {
        showError('loginEmailError', 'Please enter a valid email');
        return;
    }
    
    if (!password) {
        showError('loginPasswordError', 'Password is required');
        return;
    }
    
    if (password.length < 6) {
        showError('loginPasswordError', 'Password must be at least 6 characters');
        return;
    }
    
    // Check user credentials
    const users = JSON.parse(localStorage.getItem('svestonUsers'));
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Create session
        const userSession = {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            isAdmin: !!user.isAdmin,
            loginTime: new Date().toISOString()
        };
        
        localStorage.setItem('currentUser', JSON.stringify(userSession));
        
        if (rememberMe) {
            localStorage.setItem('rememberEmail', email);
        }
        
        showNotification('✓ Login successful! Redirecting...', 'success');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    } else {
        showNotification('Invalid email or password', 'danger');
    }
}

// Handle Signup
function handleSignup(e) {
    e.preventDefault();
    
    // Clear previous errors
    clearErrors();
    
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const phone = document.getElementById('signupPhone').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;
    
    // Validation
    if (!name) {
        showError('signupNameError', 'Name is required');
        return;
    }
    
    if (name.length < 3) {
        showError('signupNameError', 'Name must be at least 3 characters');
        return;
    }
    
    if (!email) {
        showError('signupEmailError', 'Email is required');
        return;
    }
    
    if (!isValidEmail(email)) {
        showError('signupEmailError', 'Please enter a valid email');
        return;
    }
    
    if (!password) {
        showError('signupPasswordError', 'Password is required');
        return;
    }
    
    if (password.length < 6) {
        showError('signupPasswordError', 'Password must be at least 6 characters');
        return;
    }
    
    if (password !== confirmPassword) {
        showError('confirmPasswordError', 'Passwords do not match');
        return;
    }
    
    if (!agreeTerms) {
        showError('agreeTermsError', 'You must agree to Terms & Conditions');
        return;
    }
    
    // Check if email already exists
    const users = JSON.parse(localStorage.getItem('svestonUsers'));
    const emailExists = users.some(u => u.email === email);
    
    if (emailExists) {
        showError('signupEmailError', 'Email already registered. Please login or use a different email');
        return;
    }
    
    // Create new user
    const newUser = {
        id: users.length + 1,
        name: name,
        email: email,
        password: password, // In production, encrypt this!
        phone: phone,
        isAdmin: false,
        createdAt: new Date().toISOString()
    };
    
    // Add to users array
    users.push(newUser);
    localStorage.setItem('svestonUsers', JSON.stringify(users));
    
    // Create session
    const userSession = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        isAdmin: false,
        loginTime: new Date().toISOString()
    };
    
    localStorage.setItem('currentUser', JSON.stringify(userSession));
    
    showNotification('✓ Account created successfully! Redirecting...', 'success');
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

// Validation helpers
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show error message
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.remove('d-none');
    }
}

// Clear all error messages
function clearErrors() {
    const errorElements = document.querySelectorAll('[id$="Error"]');
    errorElements.forEach(el => {
        el.textContent = '';
        el.classList.add('d-none');
    });
}

// Show notification toast
function showNotification(message, type = 'info') {
    const authToast = document.getElementById('authToast');
    const toastMessage = document.getElementById('toastMessage');
    
    if (authToast && toastMessage) {
        toastMessage.textContent = message;
        
        // Update toast color based on type
        const toastHeader = authToast.querySelector('.toast-header');
        const icon = toastHeader.querySelector('i');
        
        toastHeader.className = 'toast-header';
        
        if (type === 'success') {
            toastHeader.classList.add('bg-success', 'text-white');
            icon.className = 'fas fa-check-circle text-white me-2';
        } else if (type === 'danger') {
            toastHeader.classList.add('bg-danger', 'text-white');
            icon.className = 'fas fa-exclamation-circle text-white me-2';
        } else if (type === 'warning') {
            toastHeader.classList.add('bg-warning');
            icon.className = 'fas fa-exclamation-triangle text-dark me-2';
        } else {
            toastHeader.classList.add('bg-info', 'text-white');
            icon.className = 'fas fa-info-circle text-white me-2';
        }
        
        const toast = new bootstrap.Toast(authToast);
        toast.show();
    }
}
