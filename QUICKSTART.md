# Quick Start Guide - Fake News Detection System

## Getting Started in 3 Steps

### Step 1: Open the Application
Simply double-click on `index.html` or `login.html` to open in your web browser.

OR

If you want to use the backend server:
```bash
npm install
npm start
```
Then open http://localhost:3000

### Step 2: Register Your Account
1. Click "Register here" link on the login page
2. Fill in all 10 required details:
   - First Name & Last Name
   - Email
   - Phone Number
   - Date of Birth
   - Gender
   - Address
   - City
   - Country
   - Pincode
   - Password (min 6 characters)
3. Click "Create Account"

### Step 3: Login and Start Using
1. Enter your registered email and password
2. Click "Sign In"
3. You're in! Start analyzing news articles

## Key Features at a Glance

### 🏠 Home/Dashboard
- View quick statistics
- Access all features from sidebar/toolbar
- See trending fake news topics

### 👤 Profile
- View all your 10 registered details
- See your activity statistics
- Track your usage

### 🔍 Analyze News
Three ways to analyze:
1. **Text Input** - Type or paste headline/article
2. **File Upload** - Upload TXT, CSV, or PDF files
3. **Get Results** showing:
   - FAKE or REAL prediction
   - Confidence percentage
   - Detailed explanation
   - Keyword highlighting
   - Sentiment analysis
   - Source credibility rating

### 📊 Statistics
- Pie chart of Real vs Fake distribution
- Bar chart of analyses over time
- Summary metrics

### 📜 History
- View all past analyses
- Search by keyword
- Filter by date or label (FAKE/REAL)
- Download reports as CSV or TXT
- Delete old entries

### 🧠 Model Info
- View model accuracy (95.2%)
- See precision, recall, F1 scores
- Learn about the AI algorithm

### ⚙️ Settings
- Toggle notifications
- Privacy preferences
- Account management options

## Navigation

### Sidebar Items (Left Panel)
1. **Home** - Dashboard overview
2. **Profile** - Your account details
3. **Analyze News** - Main detection tool
4. **History** - Past analyses
5. **Statistics** - Charts and graphs
6. **Trending Topics** - Popular fake news categories
7. **Model Info** - Technical details
8. **Settings** - Preferences

### Toolbar Actions (Top)
- **Menu Toggle** - Collapse/expand sidebar
- **Search Bar** - Global search
- **Notifications** - Alerts and updates
- **User Avatar** - Your profile preview

### Logout
Click the "Logout" button at the bottom of the sidebar to return to the login page.

## Tips for Best Results

1. **Provide Complete Text**: Paste full articles for better analysis
2. **Check Keywords**: Red highlighted words are suspicious
3. **Review Explanation**: Read the AI's reasoning
4. **Compare Sources**: Use credibility ratings
5. **Track Patterns**: Check history for trends

## Sample Test Data

Try analyzing these examples:

**Example 1 (Likely REAL):**
```
Headline: Scientists Discover New Species in Amazon Rainforest
Content: According to researchers at the University, a new species of tree frog has been identified in the Amazon. The study, published in Nature Journal, describes the amphibian's unique characteristics...
```

**Example 2 (Likely FAKE):**
```
Headline: SHOCKING!!! Doctors Hate This One Weird Trick for Instant Weight Loss!
Content: You won't believe this secret they don't want you to know! Guaranteed results overnight with this one simple trick! Scientists are stunned!!!
```

## Troubleshooting

**Can't login?**
- Make sure you registered first
- Check email spelling
- Password is case-sensitive

**No analysis results?**
- Enter at least a headline
- Wait 2 seconds for processing
- Check browser console for errors

**Charts not showing?**
- Wait for page to fully load
- Make sure you have analysis history
- Try refreshing the page

**Data not saving?**
- Browser localStorage must be enabled
- Don't use incognito mode (data clears on close)
- Check browser settings

## Keyboard Shortcuts

- `Ctrl + K` - Focus search bar (if implemented)
- `Esc` - Close modals/dialogs

## Mobile Usage

The application is responsive and works on mobile devices:
- Sidebar collapses to hamburger menu
- Touch-friendly buttons
- Optimized layouts for small screens

## Data Privacy

All your data is stored locally in your browser:
- No external servers (unless using backend option)
- Complete privacy
- Clear browser data to delete everything

## Next Steps

1. ✅ Register your account
2. ✅ Complete your profile with 10 details
3. ✅ Analyze your first news article
4. ✅ Check your statistics
5. ✅ Explore all dashboard features
6. ✅ Give feedback on predictions
7. ✅ Download reports for reference

---

**Need Help?** Check the README.md for detailed documentation or inspect the browser console for technical details.

**Enjoy using Fake News Detection System!** 🎉
