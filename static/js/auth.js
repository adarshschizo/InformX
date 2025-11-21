// Authentication handling
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

// Toggle password visibility
if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        togglePassword.classList.toggle('active');
    });
}

// Login form handler
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const rememberMe = document.getElementById('rememberMe')?.checked || false;
        
        // Store session (demo - in production use proper auth)
        sessionStorage.setItem('userEmail', email);
        sessionStorage.setItem('isAuthenticated', 'true');
        
        if (rememberMe) {
            localStorage.setItem('userEmail', email);
        }
        
        showNotification('Login successful! Redirecting...', 'success');
        
        setTimeout(() => {
            window.location.href = '/static/dashboard.html';
        }, 1000);
    });
}

// Signup form handler
if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword')?.value;
        
        if (confirmPassword && password !== confirmPassword) {
            showNotification('Passwords do not match', 'error');
            return;
        }
        
        // Store session (demo)
        sessionStorage.setItem('userName', name);
        sessionStorage.setItem('userEmail', email);
        sessionStorage.setItem('isAuthenticated', 'true');
        
        showNotification('Account created! Redirecting...', 'success');
        
        setTimeout(() => {
            window.location.href = '/static/dashboard.html';
        }, 1000);
    });
}

// Check authentication status
function checkAuth() {
    const isAuthenticated = sessionStorage.getItem('isAuthenticated');
    const currentPage = window.location.pathname;
    
    if (!isAuthenticated && currentPage.includes('dashboard')) {
        window.location.href = '/static/login.html';
    }
}

// Logout function
function logout() {
    sessionStorage.clear();
    localStorage.removeItem('userEmail');
    showNotification('Logged out successfully', 'success');
    setTimeout(() => {
        window.location.href = '/static/login.html';
    }, 1000);
}

// Notification system (reuse from main app)
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: '12px',
        background: type === 'success' 
            ? 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)'
            : type === 'error'
            ? 'linear-gradient(135deg, #ee0979 0%, #ff6a00 100%)'
            : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        fontWeight: '600',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        zIndex: '10000',
        animation: 'slideInRight 0.3s ease',
        maxWidth: '300px'
    });
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Social login handlers (demo)
document.querySelectorAll('.btn-social').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const provider = e.currentTarget.textContent.trim();
        showNotification(`${provider} authentication coming soon!`, 'info');
    });
});

// Initialize
window.addEventListener('load', checkAuth);
