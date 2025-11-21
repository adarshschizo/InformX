// History Page Logic
let currentPage = 1;
const itemsPerPage = 10;
let historyData = [];
let filteredData = [];

document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadHistory();
    setupFilters();
});

function loadHistory() {
    // Load history from localStorage (in production, this would be from API)
    const storedHistory = localStorage.getItem('analysisHistory');
    historyData = storedHistory ? JSON.parse(storedHistory) : getSampleHistory();
    filteredData = [...historyData];
    renderHistory();
}

function getSampleHistory() {
    // Sample data for demonstration
    const now = new Date();
    return [
        {
            id: 1,
            title: "Local Officials Announce New Infrastructure Project",
            text: "City officials today announced a major infrastructure project...",
            result: "real",
            confidence: 92.5,
            model: "transformer",
            timestamp: new Date(now - 2 * 60 * 60 * 1000).toISOString()
        },
        {
            id: 2,
            title: "Scientists Discover Cure for All Diseases",
            text: "In a groundbreaking discovery that seems too good to be true...",
            result: "fake",
            confidence: 88.3,
            model: "baseline",
            timestamp: new Date(now - 5 * 60 * 60 * 1000).toISOString()
        },
        {
            id: 3,
            title: "Stock Market Shows Mixed Results Today",
            text: "The stock market closed with mixed results today as investors...",
            result: "real",
            confidence: 95.1,
            model: "transformer",
            timestamp: new Date(now - 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: 4,
            title: "Celebrity Spotted with Alien at Local Restaurant",
            text: "Witnesses claim to have seen a famous celebrity dining with...",
            result: "fake",
            confidence: 96.7,
            model: "transformer",
            timestamp: new Date(now - 2 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: 5,
            title: "New Study Links Exercise to Improved Mental Health",
            text: "Researchers from leading universities have published a study...",
            result: "real",
            confidence: 89.4,
            model: "baseline",
            timestamp: new Date(now - 3 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: 6,
            title: "Government Announces Tax Reform Package",
            text: "The government has unveiled a comprehensive tax reform...",
            result: "real",
            confidence: 91.2,
            model: "transformer",
            timestamp: new Date(now - 4 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: 7,
            title: "Miracle Diet Guarantees 50 Pounds Lost in One Week",
            text: "A revolutionary new diet claims you can lose 50 pounds...",
            result: "fake",
            confidence: 94.8,
            model: "baseline",
            timestamp: new Date(now - 5 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: 8,
            title: "Tech Company Releases Quarterly Earnings Report",
            text: "Major technology company released its quarterly earnings...",
            result: "real",
            confidence: 90.6,
            model: "transformer",
            timestamp: new Date(now - 7 * 24 * 60 * 60 * 1000).toISOString()
        }
    ];
}

function renderHistory() {
    const container = document.getElementById('historyContainer');
    
    if (filteredData.length === 0) {
        container.innerHTML = `
            <div class="card" style="text-align: center; padding: 3rem;">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin: 0 auto 1rem; color: var(--text-muted);">
                    <path d="M3 3H21C21.5523 3 22 3.44772 22 4V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M3 9H21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M9 21V9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <h3 style="margin: 0 0 0.5rem; color: var(--text-primary);">No results found</h3>
                <p style="margin: 0; color: var(--text-muted);">Try adjusting your filters or search query</p>
            </div>
        `;
        return;
    }
    
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageData = filteredData.slice(start, end);
    
    container.innerHTML = pageData.map(item => createHistoryCard(item)).join('');
    updatePagination();
}

function createHistoryCard(item) {
    const date = new Date(item.timestamp);
    const timeAgo = getTimeAgo(date);
    const isReal = item.result === 'real';
    
    return `
        <div class="card" style="cursor: pointer; transition: all 0.3s ease;" onclick="showDetail(${item.id})">
            <div style="display: flex; justify-content: space-between; align-items: start; gap: 1rem;">
                <div style="flex: 1; min-width: 0;">
                    <h4 style="margin: 0 0 0.5rem; font-size: 1.1rem; color: var(--text-primary);">${escapeHtml(item.title)}</h4>
                    <p style="margin: 0 0 1rem; color: var(--text-secondary); font-size: 0.95rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${escapeHtml(item.text)}</p>
                    
                    <div style="display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; font-size: 0.9rem; color: var(--text-muted);">
                        <span style="display: flex; align-items: center; gap: 0.25rem;">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M12 6V12L16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            ${timeAgo}
                        </span>
                        <span style="display: flex; align-items: center; gap: 0.25rem;">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            ${item.model === 'transformer' ? 'Transformer' : 'Baseline'}
                        </span>
                    </div>
                </div>
                
                <div style="display: flex; flex-direction: column; align-items: end; gap: 0.5rem;">
                    <span class="badge ${isReal ? 'badge-success' : 'badge-error'}">
                        ${isReal ? 'Real News' : 'Fake News'}
                    </span>
                    <div style="font-size: 0.9rem; color: var(--text-muted);">
                        <strong style="color: ${isReal ? '#00ff88' : '#ff6a00'};">${item.confidence.toFixed(1)}%</strong> confidence
                    </div>
                </div>
            </div>
        </div>
    `;
}

function setupFilters() {
    const searchInput = document.getElementById('searchInput');
    const filterResult = document.getElementById('filterResult');
    const filterModel = document.getElementById('filterModel');
    const filterDate = document.getElementById('filterDate');
    
    const applyFilters = () => {
        const searchTerm = searchInput.value.toLowerCase();
        const resultFilter = filterResult.value;
        const modelFilter = filterModel.value;
        const dateFilter = filterDate.value;
        
        filteredData = historyData.filter(item => {
            // Search filter
            const matchesSearch = !searchTerm || 
                item.title.toLowerCase().includes(searchTerm) || 
                item.text.toLowerCase().includes(searchTerm);
            
            // Result filter
            const matchesResult = resultFilter === 'all' || item.result === resultFilter;
            
            // Model filter
            const matchesModel = modelFilter === 'all' || item.model === modelFilter;
            
            // Date filter
            const itemDate = new Date(item.timestamp);
            const now = new Date();
            let matchesDate = true;
            
            if (dateFilter === 'today') {
                matchesDate = itemDate.toDateString() === now.toDateString();
            } else if (dateFilter === 'week') {
                const weekAgo = new Date(now - 7 * 24 * 60 * 60 * 1000);
                matchesDate = itemDate >= weekAgo;
            } else if (dateFilter === 'month') {
                const monthAgo = new Date(now - 30 * 24 * 60 * 60 * 1000);
                matchesDate = itemDate >= monthAgo;
            }
            
            return matchesSearch && matchesResult && matchesModel && matchesDate;
        });
        
        currentPage = 1;
        renderHistory();
    };
    
    searchInput.addEventListener('input', applyFilters);
    filterResult.addEventListener('change', applyFilters);
    filterModel.addEventListener('change', applyFilters);
    filterDate.addEventListener('change', applyFilters);
}

function updatePagination() {
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const pageInfo = document.getElementById('pageInfo');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    pageInfo.textContent = `Page ${currentPage} of ${totalPages || 1}`;
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages || totalPages === 0;
}

function changePage(delta) {
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const newPage = currentPage + delta;
    
    if (newPage >= 1 && newPage <= totalPages) {
        currentPage = newPage;
        renderHistory();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function showDetail(id) {
    const item = historyData.find(i => i.id === id);
    if (!item) return;
    
    const modal = document.getElementById('detailModal');
    const modalContent = document.getElementById('modalContent');
    const isReal = item.result === 'real';
    const date = new Date(item.timestamp);
    
    modalContent.innerHTML = `
        <div style="display: grid; gap: 1.5rem;">
            <div>
                <h4 style="margin: 0 0 0.5rem; color: var(--text-muted); font-size: 0.9rem; text-transform: uppercase;">Title</h4>
                <p style="margin: 0; font-size: 1.1rem; font-weight: 600;">${escapeHtml(item.title)}</p>
            </div>
            
            <div>
                <h4 style="margin: 0 0 0.5rem; color: var(--text-muted); font-size: 0.9rem; text-transform: uppercase;">Article Text</h4>
                <p style="margin: 0; line-height: 1.6; color: var(--text-secondary);">${escapeHtml(item.text)}</p>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                <div style="padding: 1rem; background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); border-radius: var(--radius-md);">
                    <h4 style="margin: 0 0 0.5rem; color: var(--text-muted); font-size: 0.9rem;">Result</h4>
                    <span class="badge ${isReal ? 'badge-success' : 'badge-error'}">${isReal ? 'Real News' : 'Fake News'}</span>
                </div>
                
                <div style="padding: 1rem; background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); border-radius: var(--radius-md);">
                    <h4 style="margin: 0 0 0.5rem; color: var(--text-muted); font-size: 0.9rem;">Confidence</h4>
                    <p style="margin: 0; font-size: 1.5rem; font-weight: 700; color: ${isReal ? '#00ff88' : '#ff6a00'};">${item.confidence.toFixed(1)}%</p>
                </div>
                
                <div style="padding: 1rem; background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); border-radius: var(--radius-md);">
                    <h4 style="margin: 0 0 0.5rem; color: var(--text-muted); font-size: 0.9rem;">Model</h4>
                    <p style="margin: 0; font-size: 1.1rem; font-weight: 600;">${item.model === 'transformer' ? 'Transformer' : 'Baseline'}</p>
                </div>
                
                <div style="padding: 1rem; background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); border-radius: var(--radius-md);">
                    <h4 style="margin: 0 0 0.5rem; color: var(--text-muted); font-size: 0.9rem;">Analyzed</h4>
                    <p style="margin: 0; font-size: 1.1rem; font-weight: 600;">${date.toLocaleString()}</p>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
}

function closeModal() {
    const modal = document.getElementById('detailModal');
    modal.style.display = 'none';
}

function exportHistory() {
    // Export filtered data as JSON
    const dataStr = JSON.stringify(filteredData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `informx-history-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
}

function getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    
    if (seconds < 60) return 'Just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;
    const weeks = Math.floor(days / 7);
    if (weeks < 4) return `${weeks}w ago`;
    const months = Math.floor(days / 30);
    if (months < 12) return `${months}mo ago`;
    const years = Math.floor(days / 365);
    return `${years}y ago`;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('detailModal');
    if (e.target === modal) {
        closeModal();
    }
});
