// Simple Backend API for Fake News Detection
// This simulates a backend server with ML model integration

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.text());

// In-memory storage (use database in production)
let users = [];
let analysisHistory = [];

// Fake news detection keywords
const suspiciousKeywords = [
    'shocking', 'miracle', 'secret', 'they don\'t want you to know',
    'doctors hate', 'one weird trick', 'guaranteed', 'scientific proof',
    'conspiracy', 'cover-up', 'hoax', 'scandal', 'bombshell', 'clickbait'
];

const credibleIndicators = [
    'according to', 'study shows', 'research indicates', 'experts say',
    'data suggests', 'published in', 'peer-reviewed', 'official statement',
    'university researchers', 'government report', 'statistical analysis'
];

// ML Model Simulation
function detectFakeNews(text) {
    const fullText = text.toLowerCase();
    
    // Feature extraction
    let features = {
        suspiciousCount: 0,
        credibleCount: 0,
        excessivePunctuation: 0,
        textLength: fullText.length,
        avgWordLength: 0,
        uppercaseRatio: 0
    };
    
    // Count suspicious keywords
    suspiciousKeywords.forEach(keyword => {
        if (fullText.includes(keyword)) features.suspiciousCount++;
    });
    
    // Count credible indicators
    credibleIndicators.forEach(indicator => {
        if (fullText.includes(indicator)) features.credibleCount++;
    });
    
    // Check punctuation
    const exclamationMarks = (fullText.match(/!+/g) || []).length;
    const questionMarks = (fullText.match(/\?+/g) || []).length;
    features.excessivePunctuation = exclamationMarks + questionMarks;
    
    // Calculate average word length
    const words = fullText.split(/\s+/).filter(w => w.length > 0);
    features.avgWordLength = words.reduce((sum, word) => sum + word.length, 0) / words.length;
    
    // Check uppercase ratio
    const uppercaseChars = (text.match(/[A-Z]/g) || []).length;
    features.uppercaseRatio = uppercaseChars / text.length;
    
    // Prediction logic (simplified neural network simulation)
    let fakeScore = 0;
    fakeScore += features.suspiciousCount * 18;
    fakeScore -= features.credibleCount * 12;
    fakeScore += Math.min(features.excessivePunctuation * 6, 25);
    fakeScore += features.uppercaseRatio > 0.3 ? 15 : 0;
    fakeScore += features.avgWordLength < 4 ? 10 : 0;
    
    // Add small random noise
    fakeScore += (Math.random() * 10 - 5);
    
    // Normalize
    fakeScore = Math.max(0, Math.min(100, fakeScore));
    
    return {
        isFake: fakeScore > 45,
        confidence: fakeScore,
        features: features
    };
}

// Sentiment Analysis
function analyzeSentiment(text) {
    const positiveWords = ['good', 'great', 'excellent', 'positive', 'success', 'win', 'progress', 'benefit', 'improve', 'help'];
    const negativeWords = ['bad', 'terrible', 'awful', 'negative', 'failure', 'lose', 'disaster', 'harm', 'damage', 'hurt'];
    
    const lowerText = text.toLowerCase();
    let positiveScore = 0;
    let negativeScore = 0;
    
    positiveWords.forEach(word => {
        if (lowerText.includes(word)) positiveScore++;
    });
    
    negativeWords.forEach(word => {
        if (lowerText.includes(word)) negativeScore++;
    });
    
    if (positiveScore > negativeScore) return 'Positive';
    if (negativeScore > positiveScore) return 'Negative';
    return 'Neutral';
}

// API Routes

// User Registration
app.post('/api/register', (req, res) => {
    const { email, password, firstName, lastName, phone, dob, gender, address, city, country, pincode } = req.body;
    
    // Validate required fields
    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }
    
    // Check if user exists
    if (users.find(u => u.email === email)) {
        return res.status(409).json({ error: 'Email already registered' });
    }
    
    // Create user
    const newUser = {
        id: Date.now(),
        email,
        password, // Hash this in production!
        firstName,
        lastName,
        phone,
        dob,
        gender,
        address,
        city,
        country,
        pincode,
        registeredAt: new Date().toISOString(),
        lastLogin: null,
        totalAnalyses: 0,
        fakeDetected: 0,
        realVerified: 0,
        feedbackGiven: 0
    };
    
    users.push(newUser);
    
    res.status(201).json({ 
        message: 'User registered successfully',
        userId: newUser.id
    });
});

// User Login
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    user.lastLogin = new Date().toISOString();
    
    res.json({
        message: 'Login successful',
        user: {
            id: user.id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName
        },
        token: `token_${user.id}_${Date.now()}` // Use JWT in production
    });
});

// Analyze News
app.post('/api/analyze', (req, res) => {
    const { headline, content } = req.body;
    
    if (!headline && !content) {
        return res.status(400).json({ error: 'Headline or content is required' });
    }
    
    const fullText = `${headline} ${content}`;
    
    // Perform analysis
    const prediction = detectFakeNews(fullText);
    const sentiment = analyzeSentiment(fullText);
    
    // Extract top keywords
    const words = fullText.toLowerCase().split(/\s+/).filter(w => w.length > 4);
    const wordFrequency = {};
    words.forEach(word => {
        wordFrequency[word] = (wordFrequency[word] || 0) + 1;
    });
    
    const topKeywords = Object.entries(wordFrequency)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(entry => entry[0]);
    
    // Find suspicious keywords in text
    const foundSuspicious = suspiciousKeywords.filter(kw => fullText.toLowerCase().includes(kw));
    
    // Calculate source credibility
    const sourceCredibility = prediction.isFake ? 
        Math.floor(Math.random() * 3) + 1 : 
        Math.floor(Math.random() * 2) + 3;
    
    // Generate explanation
    let explanation = '';
    if (prediction.isFake) {
        explanation = 'This article shows several indicators of potentially fake news: ';
        if (prediction.features.suspiciousCount > 0) {
            explanation += `uses ${prediction.features.suspiciousCount} suspicious keyword(s), `;
        }
        if (prediction.features.credibleCount === 0) {
            explanation += 'lacks credible sources, ';
        }
        if (prediction.features.excessivePunctuation > 2) {
            explanation += 'uses excessive punctuation, ';
        }
    } else {
        explanation = 'This article appears credible based on: ';
        if (prediction.features.credibleCount > 0) {
            explanation += `contains ${prediction.features.credibleCount} credible indicator(s), `;
        }
        if (prediction.features.suspiciousCount === 0) {
            explanation += 'no suspicious keywords detected, ';
        }
    }
    
    const result = {
        label: prediction.isFake ? 'FAKE' : 'REAL',
        confidence: Math.round(prediction.confidence * 10) / 10,
        explanation: explanation.slice(0, -1),
        keywords: topKeywords,
        suspiciousKeywords: foundSuspicious,
        sentiment: sentiment,
        sourceCredibility: sourceCredibility,
        timestamp: new Date().toISOString()
    };
    
    // Save to history
    analysisHistory.push({
        ...result,
        headline: headline || 'No headline',
        content: content || ''
    });
    
    res.json(result);
});

// Get Analysis History
app.get('/api/history/:userId', (req, res) => {
    const { userId } = req.params;
    const userHistory = analysisHistory.filter(h => h.userId === userId);
    res.json(userHistory);
});

// Save Feedback
app.post('/api/feedback', (req, res) => {
    const { userId, analysisId, feedback } = req.body;
    
    // Update user feedback count
    const user = users.find(u => u.id === userId);
    if (user) {
        user.feedbackGiven++;
    }
    
    res.json({ message: 'Feedback recorded' });
});

// Get Statistics
app.get('/api/stats/:userId', (req, res) => {
    const { userId } = req.params;
    const user = users.find(u => u.id === userId);
    
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    
    const userHistory = analysisHistory.filter(h => h.userId === userId);
    
    res.json({
        totalAnalyzed: user.totalAnalyses,
        realNews: user.realVerified,
        fakeNews: user.fakeDetected,
        accuracyRate: 95.2 // Simulated
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Fake News Detection API server running on port ${PORT}`);
    console.log(`Available endpoints:`);
    console.log(`  POST /api/register - Register new user`);
    console.log(`  POST /api/login - User login`);
    console.log(`  POST /api/analyze - Analyze news article`);
    console.log(`  GET /api/history/:userId - Get analysis history`);
    console.log(`  POST /api/feedback - Submit feedback`);
    console.log(`  GET /api/stats/:userId - Get user statistics`);
});

module.exports = app;
