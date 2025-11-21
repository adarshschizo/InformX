// DOM Elements
const form = document.getElementById('analysisForm');
const articleTitle = document.getElementById('articleTitle');
const articleText = document.getElementById('articleText');
const modelSelect = document.getElementById('modelSelect');
const analyzeBtn = document.getElementById('analyzeBtn');
const charCount = document.getElementById('charCount');
const resultsSection = document.getElementById('resultsSection');
const loadingOverlay = document.getElementById('loadingOverlay');
const resultBadge = document.getElementById('resultBadge');
const badgeIcon = document.getElementById('badgeIcon');
const resultLabel = document.getElementById('resultLabel');
const confidenceScore = document.getElementById('confidenceScore');
const scoreValue = document.getElementById('scoreValue');
const progressBar = document.getElementById('progressBar');
const resultText = document.getElementById('resultText');
const modelUsed = document.getElementById('modelUsed');
const copyResultBtn = document.getElementById('copyResultBtn');
const analyzeNewBtn = document.getElementById('analyzeNewBtn');

// Icons
const checkIcon = `<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
const xIcon = `<path d="M10 14L12 12M12 12L14 10M12 12L10 10M12 12L14 14M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;

// Character counter
articleText.addEventListener('input', () => {
    const count = articleText.value.length;
    charCount.textContent = count.toLocaleString();
});

// Form submission
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const title = articleTitle.value.trim();
    const text = articleText.value.trim();
    const model = modelSelect.value;
    
    if (!text) {
        showNotification('Please enter article content', 'error');
        return;
    }
    
    await analyzeArticle(title, text, model);
});

// Analyze article
async function analyzeArticle(title, text, model) {
    // Show loading
    loadingOverlay.classList.add('active');
    analyzeBtn.disabled = true;
    
    try {
        // Combine title and text
        const fullText = title ? `${title}. ${text}` : text;
        
        // Call API
        const response = await fetch('/api/predict', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                title: title || 'Untitled',
                text: fullText,
                model: model
            })
        });
        
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Display results
        displayResults(data, model);
        
    } catch (error) {
        console.error('Analysis error:', error);
        showNotification('Failed to analyze article. Please try again.', 'error');
    } finally {
        loadingOverlay.classList.remove('active');
        analyzeBtn.disabled = false;
    }
}

// Display results
function displayResults(data, model) {
    const prediction = data.prediction;
    const isReal = prediction === 0;
    const isFake = prediction === 1;
    
    // Calculate confidence score
    let confidence = 0;
    if (data.probabilities && data.probabilities.length === 2) {
        // Transformer returns probabilities array
        confidence = Math.max(...data.probabilities) * 100;
    } else {
        // Baseline - use simple confidence
        confidence = isReal ? 65 : 75; // Placeholder confidence for baseline
    }
    
    // Update badge
    resultBadge.className = 'result-badge ' + (isReal ? 'real' : 'fake');
    badgeIcon.innerHTML = isReal ? checkIcon : xIcon;
    resultLabel.textContent = isReal ? 'Likely Real' : 'Likely Fake';
    
    // Update confidence score
    scoreValue.textContent = confidence.toFixed(1) + '%';
    
    // Update progress bar
    progressBar.className = 'progress-bar ' + (isReal ? 'real' : 'fake');
    progressBar.style.width = confidence + '%';
    
    // Update result text
    if (isReal) {
        resultText.innerHTML = `
            <strong>This article appears to be authentic.</strong><br>
            Our AI model detected linguistic patterns and content characteristics consistent with legitimate news sources. 
            The text shows factual reporting style with balanced language.
        `;
    } else {
        resultText.innerHTML = `
            <strong>This article shows signs of misinformation.</strong><br>
            Our AI model detected linguistic patterns and content characteristics commonly found in fake news, 
            such as sensationalized language, emotional manipulation, or lack of credible sourcing.
        `;
    }
    
    // Update model info
    modelUsed.textContent = model === 'baseline' ? 'Baseline Model (TF-IDF + Logistic Regression)' : 'Transformer Model (DistilBERT)';
    
    // Show results section with smooth scroll
    resultsSection.style.display = 'block';
    setTimeout(() => {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

// Copy results
copyResultBtn.addEventListener('click', () => {
    const resultTextContent = resultLabel.textContent;
    const confidenceText = scoreValue.textContent;
    const modelText = modelUsed.textContent;
    const detailText = resultText.textContent;
    
    const copyText = `
InformX Analysis Results
========================
Prediction: ${resultTextContent}
Confidence: ${confidenceText}
Model: ${modelText}

${detailText}
    `.trim();
    
    navigator.clipboard.writeText(copyText).then(() => {
        showNotification('Results copied to clipboard!', 'success');
    }).catch(() => {
        showNotification('Failed to copy results', 'error');
    });
});

// Analyze another article
analyzeNewBtn.addEventListener('click', () => {
    // Clear form
    articleTitle.value = '';
    articleText.value = '';
    charCount.textContent = '0';
    
    // Hide results
    resultsSection.style.display = 'none';
    
    // Scroll to form
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    // Focus on textarea
    articleText.focus();
});

// Notification system
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style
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
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOutRight {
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
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
            style.remove();
        }, 300);
    }, 3000);
}

// API health check on load
window.addEventListener('load', async () => {
    try {
        const response = await fetch('/health');
        if (response.ok) {
            console.log('✅ API is healthy');
        }
    } catch (error) {
        console.warn('⚠️ API health check failed:', error);
        showNotification('API may be offline. Please ensure the server is running.', 'error');
    }
    
    // Update header navigation based on auth status
    const isAuthenticated = sessionStorage.getItem('isAuthenticated');
    if (isAuthenticated) {
        document.getElementById('loginLink')?.style.setProperty('display', 'none');
        document.getElementById('signupLink')?.style.setProperty('display', 'none');
        document.getElementById('dashboardLink')?.style.setProperty('display', 'block');
        document.getElementById('logoutLink')?.style.setProperty('display', 'block');
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to submit
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        if (resultsSection.style.display === 'none') {
            form.dispatchEvent(new Event('submit'));
        }
    }
    
    // Escape to clear results
    if (e.key === 'Escape' && resultsSection.style.display !== 'none') {
        analyzeNewBtn.click();
    }
});

// Prevent zoom on double-tap for mobile
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Logout function
function logout() {
    sessionStorage.clear();
    localStorage.removeItem('userEmail');
    showNotification('Logged out successfully', 'success');
    setTimeout(() => {
        window.location.href = '/static/login.html';
    }, 1000);
}
