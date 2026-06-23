// Analysis JavaScript - Fake News Detection Logic

document.addEventListener('DOMContentLoaded', function() {
    // File upload handler
    const fileUpload = document.getElementById('fileUpload');
    if (fileUpload) {
        fileUpload.addEventListener('change', handleFileUpload);
    }
    
    // Analyze button handler
    const analyzeBtn = document.getElementById('analyzeBtn');
    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', performAnalysis);
    }
    
    // Download buttons
    document.getElementById('downloadPDF')?.addEventListener('click', downloadAsPDF);
    document.getElementById('downloadCSV')?.addEventListener('click', downloadAsCSV);
    
    // Feedback buttons
    document.querySelectorAll('.btn-feedback').forEach(btn => {
        btn.addEventListener('click', handleFeedback);
    });
});

let currentAnalysis = null;

function handleFileUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    const fileName = document.getElementById('fileName');
    fileName.textContent = file.name;
    
    const reader = new FileReader();
    
    reader.onload = function(e) {
        const content = e.target.result;
        
        // Parse based on file type
        if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
            document.getElementById('newsContent').value = content;
        } else if (file.type === 'application/pdf') {
            // For PDF, we'll just show a message (in real app, use PDF.js)
            alert('PDF parsing requires additional library. Please copy-paste text content for now.');
        } else if (file.type === 'text/csv' || file.name.endsWith('.csv')) {
            // Parse CSV and extract first column as content
            const lines = content.split('\n');
            if (lines.length > 1) {
                const firstLine = lines[1].split(',')[0];
                document.getElementById('newsHeadline').value = firstLine;
            }
        }
    };
    
    reader.readAsText(file);
}

function performAnalysis() {
    const headline = document.getElementById('newsHeadline').value.trim();
    const content = document.getElementById('newsContent').value.trim();
    
    if (!headline && !content) {
        showNotification('Please enter a headline or article content', 'error');
        return;
    }
    
    // Show loading state
    const analyzeBtn = document.getElementById('analyzeBtn');
    const originalText = analyzeBtn.innerHTML;
    analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
    analyzeBtn.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
        // Perform fake news detection using heuristics
        const result = detectFakeNews(headline, content);
        
        // Display results
        displayResults(result, headline);
        
        // Save to history
        saveToHistory(result, headline);
        
        // Update user stats
        updateUserStats(result);
        
        // Reset button
        analyzeBtn.innerHTML = originalText;
        analyzeBtn.disabled = false;
        
        // Scroll to results
        document.getElementById('predictionResult').scrollIntoView({ behavior: 'smooth' });
        
    }, 2000);
}

function detectFakeNews(headline, content) {
    const fullText = `${headline} ${content}`.toLowerCase();
    
    // Keywords that might indicate fake news
    const suspiciousKeywords = [
        'shocking', 'miracle', 'secret', 'they don\'t want you to know',
        'doctors hate', 'one weird trick', 'guaranteed', 'scientific proof',
        'conspiracy', 'cover-up', 'hoax', 'scandal', 'bombshell'
    ];
    
    // Positive indicators of real news
    const credibleIndicators = [
        'according to', 'study shows', 'research indicates', 'experts say',
        'data suggests', 'published in', 'peer-reviewed', 'official statement'
    ];
    
    // Count suspicious keywords
    let suspiciousCount = 0;
    suspiciousKeywords.forEach(keyword => {
        if (fullText.includes(keyword)) suspiciousCount++;
    });
    
    // Count credible indicators
    let credibleCount = 0;
    credibleIndicators.forEach(indicator => {
        if (fullText.includes(indicator)) credibleCount++;
    });
    
    // Check for excessive punctuation (!!!, ???)
    const exclamationMarks = (fullText.match(/!+/g) || []).length;
    const questionMarks = (fullText.match(/\?+/g) || []).length;
    const excessivePunctuation = exclamationMarks + questionMarks;
    
    // Check text length (very short articles might be suspicious)
    const textLength = fullText.length;
    
    // Calculate fake probability
    let fakeScore = 0;
    fakeScore += suspiciousCount * 15;
    fakeScore -= credibleCount * 10;
    fakeScore += Math.min(excessivePunctuation * 5, 20);
    
    if (textLength < 200) {
        fakeScore += 15;
    }
    
    // Add some randomness to simulate ML model
    fakeScore += (Math.random() * 20 - 10);
    
    // Normalize score
    fakeScore = Math.max(0, Math.min(100, fakeScore));
    
    // Determine label
    const isFake = fakeScore > 45;
    const confidence = isFake ? fakeScore : 100 - fakeScore;
    
    // Determine sentiment
    const positiveWords = ['good', 'great', 'excellent', 'positive', 'success', 'win', 'progress'];
    const negativeWords = ['bad', 'terrible', 'awful', 'negative', 'failure', 'lose', 'disaster'];
    
    let positiveCount = 0, negativeCount = 0;
    positiveWords.forEach(word => { if (fullText.includes(word)) positiveCount++; });
    negativeWords.forEach(word => { if (fullText.includes(word)) negativeCount++; });
    
    let sentiment = 'Neutral';
    if (positiveCount > negativeCount) sentiment = 'Positive';
    else if (negativeCount > positiveCount) sentiment = 'Negative';
    
    // Generate explanation
    let explanation = '';
    if (isFake) {
        explanation = 'This article shows several indicators of potentially fake news: ';
        if (suspiciousCount > 0) explanation += `uses ${suspiciousCount} suspicious keyword(s), `;
        if (credibleCount === 0) explanation += 'lacks credible sources, ';
        if (excessivePunctuation > 2) explanation += 'uses excessive punctuation, ';
        if (textLength < 200) explanation += 'is unusually short. ';
    } else {
        explanation = 'This article appears credible based on: ';
        if (credibleCount > 0) explanation += `contains ${credibleCount} credible indicator(s), `;
        if (suspiciousCount === 0) explanation += 'no suspicious keywords detected, ';
        if (textLength >= 200) explanation += 'adequate length and detail. ';
    }
    
    // Extract keywords
    const words = fullText.split(/\s+/).filter(word => word.length > 4);
    const wordFrequency = {};
    words.forEach(word => {
        wordFrequency[word] = (wordFrequency[word] || 0) + 1;
    });
    
    const topKeywords = Object.entries(wordFrequency)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(entry => entry[0]);
    
    // Source credibility (simulated)
    const sourceCredibility = isFake ? Math.floor(Math.random() * 3) + 1 : Math.floor(Math.random() * 2) + 3;
    
    return {
        label: isFake ? 'FAKE' : 'REAL',
        confidence: Math.round(confidence * 10) / 10,
        explanation: explanation.slice(0, -1),
        keywords: topKeywords,
        suspiciousKeywords: suspiciousKeywords.filter(kw => fullText.includes(kw)),
        sentiment: sentiment,
        sourceCredibility: sourceCredibility,
        date: new Date().toISOString()
    };
}

function displayResults(result, headline) {
    currentAnalysis = result;
    
    // Show result container
    document.getElementById('predictionResult').style.display = 'block';
    
    // Set badge
    const badge = document.getElementById('resultBadge');
    const label = document.getElementById('resultLabel');
    const icon = badge.querySelector('i');
    
    badge.className = `result-badge ${result.label.toLowerCase()}`;
    label.textContent = result.label;
    
    if (result.label === 'REAL') {
        icon.className = 'fas fa-check-circle';
    } else {
        icon.className = 'fas fa-exclamation-triangle';
    }
    
    // Set confidence
    const confidenceBar = document.getElementById('confidenceBar');
    const confidenceValue = document.getElementById('confidenceValue');
    confidenceBar.style.width = `${result.confidence}%`;
    confidenceValue.textContent = `${result.confidence}%`;
    
    // Set explanation
    document.getElementById('explanationText').textContent = result.explanation;
    
    // Display keywords
    const keywordsContainer = document.getElementById('keywordsContainer');
    keywordsContainer.innerHTML = '';
    
    result.keywords.forEach(keyword => {
        const isSuspicious = result.suspiciousKeywords.includes(keyword);
        const tag = document.createElement('span');
        tag.className = `keyword-tag ${isSuspicious ? 'suspicious' : ''}`;
        tag.textContent = keyword;
        keywordsContainer.appendChild(tag);
    });
    
    // Set sentiment
    const sentimentIndicator = document.getElementById('sentimentIndicator');
    let sentimentIcon = 'fa-meh';
    let sentimentColor = '#f39c12';
    
    if (result.sentiment === 'Positive') {
        sentimentIcon = 'fa-smile';
        sentimentColor = '#27ae60';
    } else if (result.sentiment === 'Negative') {
        sentimentIcon = 'fa-frown';
        sentimentColor = '#e74c3c';
    }
    
    sentimentIndicator.innerHTML = `
        <i class="fas ${sentimentIcon}" style="color: ${sentimentColor}; font-size: 24px;"></i>
        <span style="color: ${sentimentColor};">${result.sentiment}</span>
    `;
    
    // Set source credibility
    const credibilityRating = document.getElementById('credibilityRating');
    let starsHTML = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= result.sourceCredibility) {
            starsHTML += '<i class="fas fa-star"></i>';
        } else {
            starsHTML += '<i class="far fa-star"></i>';
        }
    }
    
    let credibilityText = '';
    if (result.sourceCredibility >= 4) credibilityText = 'High Reliability';
    else if (result.sourceCredibility >= 3) credibilityText = 'Medium Reliability';
    else credibilityText = 'Low Reliability';
    
    credibilityRating.innerHTML = `
        <div class="stars">${starsHTML}</div>
        <span>${result.sourceCredibility}/5 - ${credibilityText}</span>
    `;
}

function saveToHistory(result, headline) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return;
    
    const historyItem = {
        date: result.date,
        headline: headline || 'No headline',
        label: result.label,
        confidence: result.confidence,
        sentiment: result.sentiment,
        explanation: result.explanation
    };
    
    // Get existing history
    const history = JSON.parse(localStorage.getItem(`analysisHistory_${currentUser.id}`) || '[]');
    history.push(historyItem);
    
    // Save back
    localStorage.setItem(`analysisHistory_${currentUser.id}`, JSON.stringify(history));
}

function updateUserStats(result) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return;
    
    // Update counters
    currentUser.totalAnalyses = (currentUser.totalAnalyses || 0) + 1;
    
    if (result.label === 'FAKE') {
        currentUser.fakeDetected = (currentUser.fakeDetected || 0) + 1;
    } else {
        currentUser.realVerified = (currentUser.realVerified || 0) + 1;
    }
    
    // Update in users array
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    
    if (userIndex !== -1) {
        users[userIndex] = currentUser;
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    // Update current user storage
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // Dispatch event to update dashboard
    window.dispatchEvent(new Event('statsUpdated'));
}

function handleFeedback(e) {
    const feedbackType = e.target.getAttribute('data-feedback');
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return;
    
    currentUser.feedbackGiven = (currentUser.feedbackGiven || 0) + 1;
    
    // Update in users array
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    
    if (userIndex !== -1) {
        users[userIndex] = currentUser;
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    const message = feedbackType === 'correct' ? 'Thank you for the positive feedback!' : 'Thank you for your feedback. We\'ll improve!';
    showNotification(message, 'success');
}

function downloadAsPDF() {
    // In a real app, use jsPDF or similar library
    // For now, we'll create a simple text download
    downloadAsText();
}

function downloadAsCSV() {
    if (!currentAnalysis) return;
    
    const csvContent = `Date,Headline,Label,Confidence,Sentiment,Explanation\n"${new Date(currentAnalysis.date).toLocaleString()}","${document.getElementById('newsHeadline').value}",${currentAnalysis.label},${currentAnalysis.confidence},${currentAnalysis.sentiment},"${currentAnalysis.explanation}"`;
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analysis_${new Date().getTime()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    
    showNotification('CSV downloaded!', 'success');
}

function downloadAsText() {
    if (!currentAnalysis) return;
    
    const content = `Fake News Detection Report
========================

Date: ${new Date(currentAnalysis.date).toLocaleString()}
Headline: ${document.getElementById('newsHeadline').value}

PREDICTION RESULT
-----------------
Label: ${currentAnalysis.label}
Confidence: ${currentAnalysis.confidence}%
Sentiment: ${currentAnalysis.sentiment}
Source Credibility: ${currentAnalysis.sourceCredibility}/5

EXPLANATION
-----------
${currentAnalysis.explanation}

KEYWORDS
--------
${currentAnalysis.keywords.join(', ')}

SUSPICIOUS KEYWORDS
-------------------
${currentAnalysis.suspiciousKeywords.join(', ') || 'None detected'}

---
Generated by Fake News Detection System
`;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `report_${new Date().getTime()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    
    showNotification('Report downloaded!', 'success');
}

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
