# Deployment Guide - Debugging Event Website

Complete step-by-step guide to deploy the Debugging Event Website to production.

## Prerequisites Checklist

Before starting, ensure you have:
- [ ] Google/Gmail account
- [ ] Node.js installed (v14 or higher)
- [ ] Text editor (VS Code recommended)
- [ ] Terminal/Command Prompt access
- [ ] Stable internet connection

## Part 1: Firebase Setup (30 minutes)

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: `debugging-event` (or your choice)
4. Click "Continue"
5. Disable Google Analytics (optional)
6. Click "Create project"
7. Wait for project creation
8. Click "Continue"

### Step 2: Enable Realtime Database

1. In Firebase Console, click "Realtime Database" in left menu
2. Click "Create Database"
3. Select location: Choose closest to your region
4. Start in **Test mode** (we'll secure it later)
5. Click "Enable"
6. Database is now created with URL: `https://YOUR-PROJECT-ID-default-rtdb.firebaseio.com`

### Step 3: Enable Authentication

1. Click "Authentication" in left menu
2. Click "Get started"
3. Click "Email/Password" under Sign-in method
4. Toggle "Enable" switch
5. Click "Save"

### Step 4: Get Firebase Configuration

1. Click gear icon ⚙️ next to "Project Overview"
2. Click "Project settings"
3. Scroll down to "Your apps"
4. Click web icon `</>`
5. Enter app nickname: "Debugging Event Web"
6. Don't check "Firebase Hosting" yet
7. Click "Register app"
8. Copy the `firebaseConfig` object (looks like this):

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project.firebaseapp.com",
  databaseURL: "https://your-project-default-rtdb.firebaseio.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

9. Click "Continue to console"

### Step 5: Configure Database Rules

1. Go to "Realtime Database"
2. Click "Rules" tab
3. Replace with these rules:

```json
{
  "rules": {
    "students": {
      ".read": true,
      ".write": true,
      "$studentId": {
        ".validate": "newData.hasChildren(['studentId', 'username', 'status'])"
      }
    },
    "admins": {
      ".read": true,
      ".write": true
    },
    "logs": {
      ".read": true,
      ".write": true
    }
  }
}
```

4. Click "Publish"

## Part 2: JDoodle API Setup (10 minutes)

### Step 1: Create JDoodle Account

1. Go to [JDoodle](https://www.jdoodle.com/)
2. Click "Sign Up" (top right)
3. Create account with email
4. Verify email

### Step 2: Get API Credentials

1. Login to JDoodle
2. Go to [Compiler API](https://www.jdoodle.com/compiler-api)
3. Scroll to "Your Credentials"
4. Copy:
   - Client ID
   - Client Secret

**Note**: Free tier allows 200 requests/day. For 2000 students, consider paid plan.

## Part 3: Project Configuration (15 minutes)

### Step 1: Download Project Files

1. Download all project files to a folder
2. Open folder in VS Code or text editor

### Step 2: Configure Firebase

1. Open `public/js/firebase-config.js`
2. Replace the `firebaseConfig` object with your Firebase config from Part 1, Step 4
3. Save file

Example:
```javascript
const firebaseConfig = {
    apiKey: "YOUR_ACTUAL_API_KEY",
    authDomain: "debugging-event-12345.firebaseapp.com",
    databaseURL: "https://debugging-event-12345-default-rtdb.firebaseio.com",
    projectId: "debugging-event-12345",
    storageBucket: "debugging-event-12345.appspot.com",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abc123def456"
};
```

### Step 3: Configure JDoodle

1. Open `public/js/compiler.js`
2. Replace credentials:

```javascript
const JDOODLE_CLIENT_ID = 'your_actual_client_id';
const JDOODLE_CLIENT_SECRET = 'your_actual_client_secret';
```

3. Save file

### Step 4: Update Firebase Project ID

1. Open `.firebaserc`
2. Replace `YOUR_PROJECT_ID` with your actual project ID:

```json
{
  "projects": {
    "default": "debugging-event-12345"
  }
}
```

3. Save file

## Part 4: Install Firebase CLI (10 minutes)

### For Windows:

1. Open Command Prompt as Administrator
2. Run:
```bash
npm install -g firebase-tools
```

### For Mac/Linux:

1. Open Terminal
2. Run:
```bash
sudo npm install -g firebase-tools
```

### Verify Installation:

```bash
firebase --version
```

Should show version number (e.g., 12.0.0)

## Part 5: Deploy to Firebase (15 minutes)

### Step 1: Login to Firebase

1. Open terminal in project folder
2. Run:
```bash
firebase login
```

3. Browser opens
4. Select your Google account
5. Click "Allow"
6. Return to terminal

### Step 2: Initialize Firebase (if needed)

If you haven't initialized:

```bash
firebase init
```

Select:
- Use arrow keys to select "Hosting" and "Database"
- Press Space to select, Enter to confirm
- "Use an existing project"
- Select your project from list
- Database rules file: `database.rules.json`
- Public directory: `public`
- Configure as single-page app: `No`
- Set up automatic builds: `No`
- Overwrite files: `No`

### Step 3: Deploy Database Rules

```bash
firebase deploy --only database
```

Wait for completion. Should see:
```
✔  Deploy complete!
```

### Step 4: Deploy Website

```bash
firebase deploy --only hosting
```

Wait for deployment (may take 2-3 minutes).

### Step 5: Get Your Website URL

After deployment, you'll see:
```
Hosting URL: https://your-project-id.web.app
```

Copy this URL - this is your live website!

## Part 6: Testing (20 minutes)

### Test 1: Homepage

1. Open your Hosting URL
2. Should see "National Level Debugging Event"
3. Two buttons: Admin Login, Student Login

### Test 2: Admin Login

1. Click "Admin Login"
2. Username: `Srikrishnan`
3. Password: `Krish2004`
4. Should redirect to Admin Dashboard
5. Should see empty tables (no students yet)

### Test 3: Student Login

1. Logout from admin
2. Go to homepage
3. Click "Student Login"
4. Enter name: "Test Student"
5. Click "Generate ID & Login"
6. Should get Student ID: 1
7. Should redirect to Student Dashboard

### Test 4: Round 1

1. Click "Start Round 1"
2. Click "Enter Fullscreen & Start"
3. Should see MCQ questions
4. Answer a few questions
5. Click "Submit Round 1"
6. Should return to dashboard with score

### Test 5: Admin Dashboard

1. Login as admin again
2. Should see "Test Student" in table
3. Should see Round 1 completion count: 1
4. Test "Export to Excel" button

### Test 6: Anti-Cheat

1. Login as new student
2. Start Round 1
3. Try pressing F12 (should be blocked)
4. Try right-clicking (should be blocked)
5. Try switching tabs (should show warning)

## Part 7: Production Preparation

### Security Hardening

1. **Update Database Rules** (for production):

Go to Firebase Console > Realtime Database > Rules:

```json
{
  "rules": {
    "students": {
      ".read": "auth != null || root.child('students').child(auth.uid).exists()",
      ".write": "auth != null",
      "$studentId": {
        ".write": "!data.exists() || data.child('studentId').val() == $studentId"
      }
    },
    "logs": {
      ".read": "auth != null",
      ".write": "auth != null"
    }
  }
}
```

2. **Enable Firebase App Check** (optional but recommended):
   - Go to Firebase Console > App Check
   - Register your web app
   - Enable reCAPTCHA v3

### Performance Optimization

1. **Upgrade Firebase Plan**:
   - For 2000 concurrent users, upgrade to Blaze (pay-as-you-go)
   - Go to Firebase Console > Upgrade

2. **Enable Caching**:
   - Already configured in `firebase.json`

3. **Add Database Indexes**:
   - Go to Realtime Database > Rules
   - Add indexes for common queries

### Monitoring Setup

1. **Enable Firebase Analytics**:
   - Go to Firebase Console > Analytics
   - Enable Analytics

2. **Set Up Alerts**:
   - Go to Firebase Console > Alerts
   - Set up alerts for:
     - High database usage
     - Authentication failures
     - Hosting errors

## Part 8: Custom Domain (Optional)

### Step 1: Purchase Domain

1. Buy domain from provider (GoDaddy, Namecheap, etc.)

### Step 2: Connect to Firebase

1. Go to Firebase Console > Hosting
2. Click "Add custom domain"
3. Enter your domain
4. Follow DNS configuration instructions
5. Wait for SSL certificate (up to 24 hours)

## Part 9: Pre-Event Checklist

One day before event:

- [ ] Test all three rounds completely
- [ ] Verify admin login works
- [ ] Test with 10-20 test students
- [ ] Export test data to verify Excel export
- [ ] Clear all test data from database
- [ ] Verify anti-cheat system works
- [ ] Check JDoodle API quota
- [ ] Test on different browsers (Chrome, Edge)
- [ ] Test on mobile devices
- [ ] Prepare backup admin credentials
- [ ] Document website URL for students
- [ ] Set up monitoring dashboard

## Part 10: Event Day Checklist

### Before Event Starts:

- [ ] Clear database of test data
- [ ] Verify website is accessible
- [ ] Admin dashboard is open and monitoring
- [ ] Backup admin is ready
- [ ] Support team is briefed

### During Event:

- [ ] Monitor admin dashboard continuously
- [ ] Export data every 30 minutes
- [ ] Watch for unusual activity
- [ ] Respond to student issues quickly
- [ ] Keep Firebase Console open

### After Event:

- [ ] Export final data immediately
- [ ] Backup database
- [ ] Announce results
- [ ] Archive all data
- [ ] Review logs for issues

## Troubleshooting Deployment

### Issue: Firebase CLI not found

**Solution**:
```bash
npm install -g firebase-tools
```

### Issue: Permission denied

**Solution** (Mac/Linux):
```bash
sudo npm install -g firebase-tools
```

### Issue: Firebase login fails

**Solution**:
- Check internet connection
- Try: `firebase login --reauth`
- Clear browser cache

### Issue: Deploy fails

**Solution**:
- Check `firebase.json` syntax
- Verify project ID in `.firebaserc`
- Run: `firebase use --add`

### Issue: Website shows 404

**Solution**:
- Verify `public` folder exists
- Check `firebase.json` public directory
- Redeploy: `firebase deploy --only hosting`

### Issue: Database rules error

**Solution**:
- Check JSON syntax in `database.rules.json`
- Deploy rules: `firebase deploy --only database`

### Issue: Students can't login

**Solution**:
- Check Firebase Authentication is enabled
- Verify database rules allow writes
- Check browser console for errors

## Cost Estimation

### Firebase (Blaze Plan)

For 2000 students:
- **Realtime Database**: ~$5-10/month
- **Hosting**: ~$1-2/month
- **Authentication**: Free (under 10k users)
- **Total**: ~$6-12 for event

### JDoodle API

- **Free**: 200 requests/day
- **Paid**: $7/month for 2000 requests/day
- **Recommendation**: Get paid plan for event

### Domain (Optional)

- **Cost**: $10-15/year

## Support Resources

- **Firebase Documentation**: https://firebase.google.com/docs
- **Firebase Console**: https://console.firebase.google.com
- **JDoodle API Docs**: https://docs.jdoodle.com
- **Firebase Support**: https://firebase.google.com/support

## Backup Plan

If website goes down:

1. Check Firebase status: https://status.firebase.google.com
2. Have backup hosting ready (Netlify, Vercel)
3. Keep local copy of all data
4. Have offline version ready
5. Communicate with students immediately

## Success Criteria

Your deployment is successful when:
- ✅ Website loads at hosting URL
- ✅ Admin can login and see dashboard
- ✅ Students can register and get IDs
- ✅ All three rounds work correctly
- ✅ Scores are calculated properly
- ✅ Anti-cheat system functions
- ✅ Data exports to Excel
- ✅ Real-time updates work

## Final Notes

- **Test thoroughly** before event day
- **Have backup admin** ready
- **Monitor continuously** during event
- **Export data regularly**
- **Keep calm** and handle issues professionally

Good luck with your event! 🚀
