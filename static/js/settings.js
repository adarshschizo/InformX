// Settings Page Logic
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadUserData();
    loadPreferences();
    setupEventListeners();
});

function loadUserData() {
    const user = JSON.parse(sessionStorage.getItem('user') || '{}');
    
    // Set profile avatar initials
    const avatarEl = document.getElementById('profileAvatar');
    if (avatarEl && user.name) {
        const initials = user.name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
        avatarEl.textContent = initials;
    }
    
    // Load profile form data
    const profileName = document.getElementById('profileName');
    const profileEmail = document.getElementById('profileEmail');
    const profileBio = document.getElementById('profileBio');
    
    if (profileName) profileName.value = user.name || '';
    if (profileEmail) profileEmail.value = user.email || '';
    if (profileBio) profileBio.value = user.bio || '';
}

function loadPreferences() {
    // Load preferences from localStorage
    const preferences = {
        emailNotifications: localStorage.getItem('emailNotifications') !== 'false',
        autoSave: localStorage.getItem('autoSave') !== 'false',
        showExplanations: localStorage.getItem('showExplanations') !== 'false',
        defaultModel: localStorage.getItem('defaultModel') || 'baseline'
    };
    
    // Set toggle switches
    const emailNotifEl = document.getElementById('emailNotifications');
    const autoSaveEl = document.getElementById('autoSave');
    const showExplEl = document.getElementById('showExplanations');
    const defaultModelEl = document.getElementById('defaultModel');
    
    if (emailNotifEl) emailNotifEl.checked = preferences.emailNotifications;
    if (autoSaveEl) autoSaveEl.checked = preferences.autoSave;
    if (showExplEl) showExplEl.checked = preferences.showExplanations;
    if (defaultModelEl) defaultModelEl.value = preferences.defaultModel;
}

function setupEventListeners() {
    // Profile form submission
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', handleProfileUpdate);
    }
    
    // Password form submission
    const passwordForm = document.getElementById('passwordForm');
    if (passwordForm) {
        passwordForm.addEventListener('submit', handlePasswordUpdate);
    }
    
    // Toggle switches
    const toggles = ['emailNotifications', 'autoSave', 'showExplanations'];
    toggles.forEach(id => {
        const toggle = document.getElementById(id);
        if (toggle) {
            toggle.addEventListener('change', (e) => {
                localStorage.setItem(id, e.target.checked);
                showNotification(`${formatToggleName(id)} ${e.target.checked ? 'enabled' : 'disabled'}`, 'success');
            });
        }
    });
    
    // Default model select
    const defaultModelEl = document.getElementById('defaultModel');
    if (defaultModelEl) {
        defaultModelEl.addEventListener('change', (e) => {
            localStorage.setItem('defaultModel', e.target.value);
            showNotification('Default model updated', 'success');
        });
    }
}

function handleProfileUpdate(e) {
    e.preventDefault();
    
    const profileName = document.getElementById('profileName').value;
    const profileBio = document.getElementById('profileBio').value;
    
    // Get current user data
    const user = JSON.parse(sessionStorage.getItem('user') || '{}');
    
    // Update user object
    user.name = profileName;
    user.bio = profileBio;
    
    // Save back to sessionStorage
    sessionStorage.setItem('user', JSON.stringify(user));
    
    // Update avatar initials
    const avatarEl = document.getElementById('profileAvatar');
    if (avatarEl && profileName) {
        const initials = profileName
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
        avatarEl.textContent = initials;
    }
    
    showNotification('Profile updated successfully!', 'success');
}

function handlePasswordUpdate(e) {
    e.preventDefault();
    
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmNewPassword = document.getElementById('confirmNewPassword').value;
    
    // Basic validation
    if (!currentPassword || !newPassword || !confirmNewPassword) {
        showNotification('All fields are required', 'error');
        return;
    }
    
    if (newPassword !== confirmNewPassword) {
        showNotification('New passwords do not match', 'error');
        return;
    }
    
    if (newPassword.length < 8) {
        showNotification('Password must be at least 8 characters', 'error');
        return;
    }
    
    // In a real app, this would call the backend API
    // For now, simulate success
    showNotification('Password updated successfully!', 'success');
    
    // Clear form
    document.getElementById('passwordForm').reset();
}

function formatToggleName(name) {
    return name
        .replace(/([A-Z])/g, ' $1')
        .replace(/^./, str => str.toUpperCase());
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 2rem;
        right: 2rem;
        background: ${type === 'success' ? 'rgba(0, 255, 136, 0.1)' : 'rgba(238, 9, 121, 0.1)'};
        border: 1px solid ${type === 'success' ? 'rgba(0, 255, 136, 0.3)' : 'rgba(238, 9, 121, 0.3)'};
        color: ${type === 'success' ? '#00ff88' : '#ff6a00'};
        padding: 1rem 1.5rem;
        border-radius: var(--radius-md);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 400px;
    `;
    notification.textContent = message;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations to document
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
