# Fake News Detection System

A comprehensive web application for detecting fake news using AI-powered analysis with a beautiful light pink themed UI.

## Features

### Authentication System
- **Login Page** - Secure user authentication
- **Register Page** - Registration with 10 details:
  1. First Name
  2. Last Name
  3. Email
  4. Phone Number
  5. Date of Birth
  6. Gender
  7. Address
  8. City
  9. Country
  10. Pincode
  11. Password & Confirm Password

### Dashboard Features
- **Profile Page** - Displays all 10 user details in a card-based layout
- **Analyze News** - Main fake news detection interface
- **History Panel** - View previously analyzed news
- **Statistics** - Real vs Fake distribution charts
- **Trending Topics** - Commonly detected fake news topics
- **Model Info** - ML model performance metrics
- **Settings** - User preferences and account management

### Analysis Features
- Text Input Box for headline/article
- File Upload (CSV, TXT, PDF)
- Prediction Result (FAKE/REAL)
- Confidence Score (%)
- Explanation Section
- Keyword Highlighting
- Sentiment Analysis (Positive/Negative/Neutral)
- Source Credibility Check (Star rating)
- User Feedback System
- Download Report (PDF/CSV)

### History Features
- Search & Filter by date, category, label
- View Details
- Delete Items
- Download Reports

## Installation

### Option 1: Frontend Only (No Backend)
The application works entirely in the browser using localStorage:

1. Simply open `login.html` in your web browser
2. Register a new account
3. Start analyzing news!

### Option 2: With Backend Server

1. Install Node.js dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. Open `http://localhost:3000` in your browser

## Usage

### Registration
1. Navigate to `register.html`
2. Fill in all 10 required details
3. Create a password (minimum 6 characters)
4. Click "Create Account"
5. You'll be redirected to login page

### Login
1. Navigate to `login.html`
2. Enter your registered email and password
3. Click "Sign In"
4. You'll be redirected to the dashboard

### Analyze News
1. From the dashboard, click "Analyze News" in the sidebar
2. Enter a news headline or paste the full article content
3. Optionally upload a file (TXT, CSV, or PDF)
4. Click "Analyze News"
5. View the prediction results including:
   - FAKE or REAL label
   - Confidence score
   - Detailed explanation
   - Highlighted keywords
   - Sentiment analysis
   - Source credibility rating

### Profile Management
1. Click "Profile" in the sidebar
2. View all your 10 registered details displayed in cards
3. See your activity statistics:
   - Total analyses performed
   - Fake news detected
   - Real news verified
   - Feedback given

### Logout
1. Click the "Logout" button at the bottom of the sidebar
2. You'll be redirected to the login page
3. All session data is cleared

## File Structure

```
fake ml/
├── login.html          # Login page
├── register.html       # Registration page (10 details)
├── dashboard.html      # Main dashboard with all features
├── styles.css          # Light pink themed CSS
├── package.json        # Node.js dependencies
├── server.js           # Backend API server
└── js/
    ├── auth.js         # Authentication logic
    ├── dashboard.js    # Dashboard navigation & user data
    ├── analysis.js     # Fake news detection algorithm
    └── charts.js       # Statistics visualization
```

## Technology Stack

### Frontend
- HTML5
- CSS3 (Light Pink Theme)
- JavaScript (Vanilla)
- Chart.js (for visualizations)
- Font Awesome (icons)

### Backend (Optional)
- Node.js
- Express.js
- Body-parser
- CORS

### Storage
- localStorage (client-side)
- SessionStorage (temporary sessions)

## Color Scheme

- Primary Pink: #FFB6C1
- Dark Pink: #FF69B4
- Light Pink: #FFE4E1
- Pale Pink: #FFF0F5
- Deep Pink: #FF1493

## Key Features Explained

### Fake News Detection Algorithm
The system analyzes multiple factors:
- Suspicious keyword density
- Credible source indicators
- Excessive punctuation usage
- Text length and depth
- Uppercase ratio
- Word complexity

### Sentiment Analysis
Detects emotional tone:
- Positive words tracking
- Negative words tracking
- Neutral classification

### Privacy & Security
- Client-side data storage
- Session management
- Secure logout (clears all data)
- No external database required

## Browser Compatibility

Works on all modern browsers:
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Demo Credentials

After registering, your account data persists in the browser's localStorage. To test with fresh data, clear your browser storage or use incognito mode.

## Future Enhancements

- Real ML model integration (TensorFlow.js)
- Database backend (MongoDB/PostgreSQL)
- JWT authentication
- Advanced NLP features
- Multi-language support
- Social media integration
- Browser extension

## License

MIT License - Free to use and modify

## Support

For issues or questions, please check the code comments or create an issue in the repository.

---

**Note:** This application uses client-side storage. For production use, implement proper backend services, database storage, and security measures.
