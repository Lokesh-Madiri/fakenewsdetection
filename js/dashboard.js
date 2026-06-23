// Dashboard JavaScript

let currentUser = null;
let analysisHistory = [];

document.addEventListener('DOMContentLoaded', function() {
    // Get current user
    currentUser = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser'));
    
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }
    
    // Load user data
    loadUserData();
    
    // Load analysis history
    loadAnalysisHistory();
    
    // Setup navigation
    setupNavigation();
    
    // Setup logout
    document.getElementById('logoutBtn').addEventListener('click', function(e) {
        e.preventDefault();
        logout();
    });
    
    // Setup menu toggle
    document.getElementById('menuToggle').addEventListener('click', function() {
        document.getElementById('sidebar').classList.toggle('collapsed');
    });
    
    // Initialize charts if on statistics page
    if (window.location.hash === '#statistics' || window.location.hash === '') {
        setTimeout(() => {
            initCharts();
        }, 500);
    }
});

function loadUserData() {
    // Update toolbar user info
    const userName = document.getElementById('userName');
    const userAvatar = document.getElementById('userAvatar');
    const fullName = `${currentUser.firstName} ${currentUser.lastName}`;
    
    userName.textContent = currentUser.firstName;
    userAvatar.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=FFB6C1&color=fff`;
    
    // Update profile page
    document.getElementById('profileName').textContent = fullName;
    document.getElementById('profileEmail').textContent = currentUser.email;
    document.getElementById('profileFullName').textContent = fullName;
    document.getElementById('profileEmailDetail').textContent = currentUser.email;
    document.getElementById('profilePhone').textContent = currentUser.phone;
    document.getElementById('profileDob').textContent = currentUser.dob;
    document.getElementById('profileGender').textContent = currentUser.gender;
    document.getElementById('profileAddress').textContent = currentUser.address;
    document.getElementById('profileCity').textContent = currentUser.city;
    document.getElementById('profileCountry').textContent = currentUser.country;
    document.getElementById('profilePincode').textContent = currentUser.pincode;
    
    // Format member since date
    const memberSinceDate = new Date(currentUser.registeredAt);
    document.getElementById('memberSince').textContent = memberSinceDate.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    // Update profile stats
    document.getElementById('profileTotalAnalyses').textContent = currentUser.totalAnalyses || 0;
    document.getElementById('profileFakeDetected').textContent = currentUser.fakeDetected || 0;
    document.getElementById('profileRealVerified').textContent = currentUser.realVerified || 0;
    document.getElementById('profileFeedback').textContent = currentUser.feedbackGiven || 0;
    
    // Update dashboard stats
    updateDashboardStats();
}

function loadAnalysisHistory() {
    analysisHistory = JSON.parse(localStorage.getItem(`analysisHistory_${currentUser.id}`) || '[]');
    updateHistoryTable();
}

function updateDashboardStats() {
    const totalAnalyzed = currentUser.totalAnalyses || 0;
    const realCount = currentUser.realVerified || 0;
    const fakeCount = currentUser.fakeDetected || 0;
    
    document.getElementById('totalAnalyzed').textContent = totalAnalyzed;
    document.getElementById('realCount').textContent = realCount;
    document.getElementById('fakeCount').textContent = fakeCount;
    
    // Update summary stats
    document.getElementById('summaryTotal').textContent = totalAnalyzed;
    document.getElementById('summaryReal').textContent = realCount;
    document.getElementById('summaryFake').textContent = fakeCount;
    
    if (totalAnalyzed > 0) {
        const fakePercent = Math.round((fakeCount / totalAnalyzed) * 100);
        document.getElementById('summaryFakePercent').textContent = `${fakePercent}%`;
    } else {
        document.getElementById('summaryFakePercent').textContent = '0%';
    }
}

function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item[data-section]');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all items
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Get section name
            const section = this.getAttribute('data-section');
            
            // Show corresponding section
            showSection(section);
        });
    });
}

function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.dashboard-section').forEach(sec => {
        sec.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(`${sectionName}Section`);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Initialize charts if statistics section
        if (sectionName === 'statistics') {
            setTimeout(() => {
                initCharts();
            }, 300);
        }
    }
    
    // Update nav items
    document.querySelectorAll('.nav-item[data-section]').forEach(nav => {
        if (nav.getAttribute('data-section') === sectionName) {
            nav.classList.add('active');
        } else {
            nav.classList.remove('active');
        }
    });
}

function updateHistoryTable() {
    const tbody = document.getElementById('historyTableBody');
    tbody.innerHTML = '';
    
    if (analysisHistory.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 40px;">No analysis history yet</td></tr>';
        return;
    }
    
    // Sort by date (newest first)
    const sortedHistory = [...analysisHistory].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    sortedHistory.forEach((item, index) => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${new Date(item.date).toLocaleString()}</td>
            <td style="max-width: 300px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${item.headline}</td>
            <td><span class="label-badge ${item.label.toLowerCase()}">${item.label}</span></td>
            <td class="confidence-cell">${item.confidence}%</td>
            <td class="sentiment-cell">${getSentimentIcon(item.sentiment)} ${item.sentiment}</td>
            <td>
                <button class="action-btn" onclick="viewDetails(${index})" title="View Details"><i class="fas fa-eye"></i></button>
                <button class="action-btn" onclick="deleteHistoryItem(${index})" title="Delete"><i class="fas fa-trash"></i></button>
                <button class="action-btn" onclick="downloadReport(${index})" title="Download"><i class="fas fa-download"></i></button>
            </td>
        `;
    });
}

function getSentimentIcon(sentiment) {
    if (sentiment === 'Positive') return '<i class="fas fa-smile" style="color: #27ae60;"></i>';
    if (sentiment === 'Negative') return '<i class="fas fa-frown" style="color: #e74c3c;"></i>';
    return '<i class="fas fa-meh" style="color: #f39c12;"></i>';
}

function viewDetails(index) {
    const item = analysisHistory[index];
    alert(`Headline: ${item.headline}

Label: ${item.label}
Confidence: ${item.confidence}%
Sentiment: ${item.sentiment}

Explanation: ${item.explanation}`);
}

function deleteHistoryItem(index) {
    if (confirm('Are you sure you want to delete this item?')) {
        analysisHistory.splice(index, 1);
        localStorage.setItem(`analysisHistory_${currentUser.id}`, JSON.stringify(analysisHistory));
        updateHistoryTable();
        updateDashboardStats();
        showNotification('Item deleted successfully', 'success');
    }
}

function downloadReport(index) {
    const item = analysisHistory[index];
    const content = `Fake News Detection Report
========================

Date: ${new Date(item.date).toLocaleString()}
Headline: ${item.headline}
Label: ${item.label}
Confidence: ${item.confidence}%
Sentiment: ${item.sentiment}
Explanation: ${item.explanation}
`;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `report_${new Date(item.date).getTime()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    
    showNotification('Report downloaded!', 'success');
}

// Filter functionality
document.getElementById('filterLabel')?.addEventListener('change', filterHistory);
document.getElementById('filterDate')?.addEventListener('change', filterHistory);
document.getElementById('historySearch')?.addEventListener('input', filterHistory);

function filterHistory() {
    const searchTerm = document.getElementById('historySearch').value.toLowerCase();
    const labelFilter = document.getElementById('filterLabel').value;
    const dateFilter = document.getElementById('filterDate').value;
    
    let filtered = analysisHistory;
    
    if (searchTerm) {
        filtered = filtered.filter(item => item.headline.toLowerCase().includes(searchTerm));
    }
    
    if (labelFilter !== 'all') {
        filtered = filtered.filter(item => item.label.toLowerCase() === labelFilter);
    }
    
    if (dateFilter) {
        filtered = filtered.filter(item => new Date(item.date).toISOString().startsWith(dateFilter));
    }
    
    // Display filtered results
    displayFilteredHistory(filtered);
}

function displayFilteredHistory(filteredData) {
    const tbody = document.getElementById('historyTableBody');
    tbody.innerHTML = '';
    
    if (filteredData.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 40px;">No matching records found</td></tr>';
        return;
    }
    
    filteredData.forEach((item, index) => {
        const originalIndex = analysisHistory.indexOf(item);
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${new Date(item.date).toLocaleString()}</td>
            <td style="max-width: 300px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${item.headline}</td>
            <td><span class="label-badge ${item.label.toLowerCase()}">${item.label}</span></td>
            <td class="confidence-cell">${item.confidence}%</td>
            <td class="sentiment-cell">${getSentimentIcon(item.sentiment)} ${item.sentiment}</td>
            <td>
                <button class="action-btn" onclick="viewDetails(${originalIndex})" title="View Details"><i class="fas fa-eye"></i></button>
                <button class="action-btn" onclick="deleteHistoryItem(${originalIndex})" title="Delete"><i class="fas fa-trash"></i></button>
                <button class="action-btn" onclick="downloadReport(${originalIndex})" title="Download"><i class="fas fa-download"></i></button>
            </td>
        `;
    });
}

document.getElementById('clearHistory')?.addEventListener('click', function() {
    if (confirm('Are you sure you want to clear all history?')) {
        analysisHistory = [];
        localStorage.setItem(`analysisHistory_${currentUser.id}`, JSON.stringify(analysisHistory));
        updateHistoryTable();
        updateDashboardStats();
        showNotification('History cleared', 'success');
    }
});

// Global search
document.getElementById('globalSearch')?.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const searchTerm = this.value.toLowerCase();
        if (searchTerm) {
            // Search in history
            const matches = analysisHistory.filter(item => item.headline.toLowerCase().includes(searchTerm));
            if (matches.length > 0) {
                showSection('history');
                document.getElementById('historySearch').value = searchTerm;
                filterHistory();
            } else {
                showNotification('No results found', 'info');
            }
        }
    }
});

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}
