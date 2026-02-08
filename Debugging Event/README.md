# National Level Debugging Event Website

A complete web-based platform for conducting a national-level debugging competition supporting up to 2000 students simultaneously.

## Features

### Core Functionality
- **Admin Dashboard**: Real-time monitoring, rankings, statistics, and data management
- **Student Portal**: Secure login, round progression, and score tracking
- **Three Competition Rounds**:
  - Round 1: MCQ (20 questions, 15 minutes)
  - Round 2: Error Spotting (10 minutes)
  - Round 3: Live Debugging with compiler (20 minutes)

### Security Features
- Anti-cheat system with tab switching detection
- Fullscreen enforcement
- Keyboard shortcut blocking
- DevTools detection
- Browser restrictions (Chrome/Edge only)
- Violation tracking and auto-disqualification

### Admin Features
- Top 6 rankings display
- Round completion statistics
- Excel export/import
- Real-time data updates
- Complete student data view

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Firebase Realtime Database
- **Authentication**: Firebase Authentication
- **Hosting**: Firebase Hosting
- **Compiler**: JDoodle API (for Round 3)

## Project Structure

```
debugging-event/
├── public/
│   ├── index.html
│   ├── admin-login.html
│   ├── student-login.html
│   ├── admin-dashboard.html
│   ├── student-dashboard.html
│   ├── round1.html
│   ├── round2.html
│   ├── round3.html
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── firebase-config.js
│   │   ├── auth.js
│   │   ├── admin.js
│   │   ├── student.js
│   │   ├── round1.js
│   │   ├── round2.js
│   │   ├── round3.js
│   │   ├── anti-cheat.js
│   │   └── compiler.js
│   └── data/
│       ├── mcq-questions.json
│       ├── error-spotting.json
│       └── debugging-code.json
├── firebase.json
├── .firebaserc
├── database.rules.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- Firebase CLI
- Firebase account
- JDoodle API account (for compiler)

### Step 1: Firebase Project Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Realtime Database**:
   - Go to Realtime Database
   - Click "Create Database"
   - Start in test mode (we'll update rules later)
4. Enable **Authentication**:
   - Go to Authentication
   - Enable Email/Password sign-in method
5. Get your Firebase configuration:
   - Go to Project Settings
   - Scroll to "Your apps"
   - Click "Web" icon
   - Copy the configuration object

### Step 2: Configure Firebase

1. Open `public/js/firebase-config.js`
2. Replace the configuration with your Firebase credentials:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

3. Update `.firebaserc` with your project ID:

```json
{
  "projects": {
    "default": "YOUR_PROJECT_ID"
  }
}
```

### Step 3: Configure JDoodle API (for Round 3 Compiler)

1. Go to [JDoodle](https://www.jdoodle.com/compiler-api)
2. Sign up for a free account
3. Get your Client ID and Client Secret
4. Open `public/js/compiler.js`
5. Replace the credentials:

```javascript
const JDOODLE_CLIENT_ID = 'YOUR_CLIENT_ID';
const JDOODLE_CLIENT_SECRET = 'YOUR_CLIENT_SECRET';
```

### Step 4: Install Firebase CLI

```bash
npm install -g firebase-tools
```

### Step 5: Login to Firebase

```bash
firebase login
```

### Step 6: Initialize Firebase (if needed)

```bash
firebase init
```

Select:
- Hosting
- Realtime Database
- Use existing project
- Select your project
- Public directory: `public`
- Configure as single-page app: No
- Database rules file: `database.rules.json`

### Step 7: Deploy Database Rules

```bash
firebase deploy --only database
```

### Step 8: Test Locally

```bash
firebase serve
```

Open `http://localhost:5000` in your browser.

### Step 9: Deploy to Production

```bash
firebase deploy
```

Your site will be live at: `https://YOUR_PROJECT_ID.firebaseapp.com`

## Admin Credentials

**Admin 1:**
- Username: `Srikrishnan`
- Password: `Krish2004`

**Admin 2:**
- Username: `Guruvignesh`
- Password: `Guru1033`

## Student Login

Students enter their name and receive an auto-generated ID (1-2000).
Each student can login only once.

## Database Structure

```
{
  "students": {
    "1": {
      "studentId": 1,
      "username": "John Doe",
      "round1Score": 15,
      "round2Score": 8,
      "round3Score": 18,
      "totalScore": 41,
      "status": "active",
      "round1Completed": true,
      "round2Completed": true,
      "round3Completed": true,
      "violations": 0
    }
  },
  "logs": {
    "1": {
      "timestamp": "2024-01-01T10:00:00Z",
      "violationType": "tab_switch",
      "roundNumber": 1
    }
  }
}
```

## Round Details

### Round 1: MCQ
- 20 questions on Python, Java, JavaScript
- 15 minutes
- Equal marks per question
- Auto-submit on timeout

### Round 2: Error Spotting
- Java and Python code with errors
- 10 minutes
- Correct selection: +2 points
- Wrong selection: -1 point
- Checkbox-based selection

### Round 3: Live Debugging
- Bugged Java code
- 20 minutes
- Real-time compiler
- Full marks for successful compilation
- Partial marks for effort

## Anti-Cheat Features

1. **Fullscreen Enforcement**: Must enter fullscreen before starting
2. **Tab Switch Detection**: Disqualification on tab switch
3. **Keyboard Blocking**: Blocks Ctrl+C, Ctrl+V, F12, etc.
4. **DevTools Detection**: Detects if DevTools is opened
5. **Browser Check**: Only Chrome and Edge allowed
6. **Violation System**: 1st warning, 2nd disqualification

## Customization

### Adding More Questions

Edit `public/data/mcq-questions.json`:

```json
{
  "question": "Your question here?",
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "correctAnswer": 0
}
```

### Changing Error Spotting Code

Edit `public/data/error-spotting.json`

### Changing Debugging Challenge

Edit `public/data/debugging-code.json`

### Modifying Scoring

Edit the respective round JavaScript files:
- `public/js/round1.js` - MCQ scoring
- `public/js/round2.js` - Error spotting scoring
- `public/js/round3.js` - Debugging scoring

### Changing Time Limits

In each round file, modify:
```javascript
let timeLeft = 900; // seconds (15 minutes)
```

## Troubleshooting

### Firebase Connection Issues
- Check if Firebase config is correct
- Verify database rules are deployed
- Check browser console for errors

### Compiler Not Working
- Verify JDoodle API credentials
- Check API quota (free tier has limits)
- Test with simple code first

### Students Can't Login
- Check if database rules allow writes
- Verify Firebase Authentication is enabled
- Check browser console for errors

### Anti-Cheat Too Strict
- Adjust violation thresholds in `anti-cheat.js`
- Modify detection sensitivity

## Performance Optimization

For 2000 concurrent users:
1. Use Firebase Blaze plan (pay-as-you-go)
2. Enable database indexing
3. Implement pagination for admin dashboard
4. Use CDN for static assets
5. Enable Firebase caching

## Security Best Practices

1. Update database rules for production:

```json
{
  "rules": {
    "students": {
      ".read": "auth != null",
      ".write": "auth != null"
    }
  }
}
```

2. Enable Firebase App Check
3. Set up rate limiting
4. Monitor for suspicious activity

## Support

For issues or questions:
1. Check Firebase Console logs
2. Review browser console errors
3. Check database rules
4. Verify API credentials

## License

This project is created for educational purposes.

## Credits

Developed for National Level Debugging Event
