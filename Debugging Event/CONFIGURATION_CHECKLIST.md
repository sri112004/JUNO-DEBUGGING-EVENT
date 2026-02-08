# Configuration Checklist

Use this checklist to ensure everything is configured correctly before deployment.

## ☐ Firebase Setup

### Project Creation
- [ ] Firebase project created
- [ ] Project name noted: ___________________
- [ ] Project ID noted: ___________________

### Realtime Database
- [ ] Realtime Database enabled
- [ ] Database URL noted: ___________________
- [ ] Database rules deployed
- [ ] Test mode enabled initially

### Authentication
- [ ] Email/Password authentication enabled
- [ ] Admin accounts can be created

### Web App Registration
- [ ] Web app registered in Firebase
- [ ] Firebase config copied
- [ ] All config values present:
  - [ ] apiKey
  - [ ] authDomain
  - [ ] databaseURL
  - [ ] projectId
  - [ ] storageBucket
  - [ ] messagingSenderId
  - [ ] appId

## ☐ JDoodle API Setup

- [ ] JDoodle account created
- [ ] Email verified
- [ ] Client ID obtained: ___________________
- [ ] Client Secret obtained: ___________________
- [ ] API plan selected (Free/Paid): ___________________
- [ ] Daily quota noted: ___________________

## ☐ Project Configuration

### Firebase Config
- [ ] Opened `public/js/firebase-config.js`
- [ ] Replaced `YOUR_API_KEY` with actual key
- [ ] Replaced `YOUR_PROJECT_ID` with actual ID
- [ ] Replaced all placeholder values
- [ ] File saved

### JDoodle Config
- [ ] Opened `public/js/compiler.js`
- [ ] Replaced `YOUR_CLIENT_ID` with actual ID
- [ ] Replaced `YOUR_CLIENT_SECRET` with actual secret
- [ ] File saved

### Firebase Project ID
- [ ] Opened `.firebaserc`
- [ ] Replaced `YOUR_PROJECT_ID` with actual ID
- [ ] File saved

## ☐ Content Customization (Optional)

### Questions
- [ ] Reviewed `public/data/mcq-questions.json`
- [ ] Questions are appropriate
- [ ] Correct answers verified
- [ ] Total: 20 questions

### Error Spotting
- [ ] Reviewed `public/data/error-spotting.json`
- [ ] Java code checked
- [ ] Python code checked
- [ ] Error lines verified

### Debugging Challenge
- [ ] Reviewed `public/data/debugging-code.json`
- [ ] Bugged code tested
- [ ] Solution verified
- [ ] Appropriate difficulty

## ☐ Firebase CLI

- [ ] Node.js installed (version: _______)
- [ ] Firebase CLI installed
- [ ] Firebase CLI version checked: `firebase --version`
- [ ] Logged in: `firebase login`
- [ ] Correct account selected

## ☐ Deployment

### Database Rules
- [ ] Rules file reviewed: `database.rules.json`
- [ ] Rules deployed: `firebase deploy --only database`
- [ ] Deployment successful
- [ ] Rules verified in Firebase Console

### Hosting
- [ ] Hosting deployed: `firebase deploy --only hosting`
- [ ] Deployment successful
- [ ] Hosting URL noted: ___________________
- [ ] Website accessible

## ☐ Testing

### Homepage
- [ ] Homepage loads
- [ ] Title displays correctly
- [ ] Admin Login button works
- [ ] Student Login button works
- [ ] Design looks good
- [ ] Mobile responsive

### Admin Login
- [ ] Admin login page loads
- [ ] Username: `Srikrishnan` works
- [ ] Password: `Krish2004` works
- [ ] Username: `Guruvignesh` works
- [ ] Password: `Guru1033` works
- [ ] Redirects to dashboard
- [ ] Invalid credentials rejected

### Admin Dashboard
- [ ] Dashboard loads
- [ ] Top Rankings section visible
- [ ] Statistics section visible
- [ ] Data Management buttons visible
- [ ] Students table visible
- [ ] Logout button works

### Student Login
- [ ] Student login page loads
- [ ] Name input works
- [ ] ID generation works
- [ ] ID displayed to student
- [ ] Redirects to dashboard
- [ ] Student data saved in Firebase

### Student Dashboard
- [ ] Dashboard loads
- [ ] Profile info displays
- [ ] Round 1 card visible
- [ ] Round 2 card locked
- [ ] Round 3 card locked
- [ ] Logout button works

### Round 1 - MCQ
- [ ] Round 1 page loads
- [ ] Fullscreen prompt appears
- [ ] Fullscreen mode works
- [ ] Questions load
- [ ] Options selectable
- [ ] Navigation works (Previous/Next)
- [ ] Timer counts down
- [ ] Submit button works
- [ ] Score calculated
- [ ] Redirects to dashboard
- [ ] Score displayed

### Round 2 - Error Spotting
- [ ] Round 2 unlocks after Round 1
- [ ] Round 2 page loads
- [ ] Fullscreen prompt appears
- [ ] Java code displays
- [ ] Python code displays
- [ ] Checkboxes work
- [ ] Timer counts down
- [ ] Submit button works
- [ ] Score calculated
- [ ] Redirects to dashboard

### Round 3 - Debugging
- [ ] Round 3 unlocks after Round 2
- [ ] Round 3 page loads
- [ ] Fullscreen prompt appears
- [ ] Code editor displays
- [ ] Code is editable
- [ ] Run button works
- [ ] Compiler responds
- [ ] Output displays
- [ ] Timer counts down
- [ ] Submit button works
- [ ] Score calculated

### Anti-Cheat System
- [ ] F12 blocked
- [ ] Ctrl+Shift+I blocked
- [ ] Right-click blocked
- [ ] Copy (Ctrl+C) blocked
- [ ] Paste (Ctrl+V) blocked
- [ ] Tab switch detected
- [ ] Warning shown on first violation
- [ ] Disqualification on second violation
- [ ] Fullscreen exit detected
- [ ] Browser check works (Chrome/Edge only)

### Data Management
- [ ] Export to Excel works
- [ ] Excel file downloads
- [ ] Excel file opens correctly
- [ ] Data is accurate
- [ ] Import from Excel works
- [ ] Imported data appears in dashboard

### Real-Time Updates
- [ ] Admin dashboard updates automatically
- [ ] Student scores update in real-time
- [ ] Rankings update automatically
- [ ] Statistics update automatically

## ☐ Security

### Database Rules
- [ ] Rules prevent unauthorized access
- [ ] Students can only write their own data
- [ ] Admins have appropriate access
- [ ] Test mode disabled for production

### Authentication
- [ ] Admin credentials secure
- [ ] Student IDs unique
- [ ] Session management works
- [ ] Logout clears session

### Anti-Cheat
- [ ] All keyboard shortcuts blocked
- [ ] Tab switching detected
- [ ] Fullscreen enforced
- [ ] Violations logged
- [ ] Disqualification works

## ☐ Performance

### Load Times
- [ ] Homepage loads < 2 seconds
- [ ] Dashboard loads < 3 seconds
- [ ] Round pages load < 2 seconds
- [ ] Images optimized
- [ ] CSS/JS minified (optional)

### Database
- [ ] Queries optimized
- [ ] Indexes added (if needed)
- [ ] Connection stable
- [ ] Real-time sync works

### Hosting
- [ ] CDN enabled
- [ ] Caching configured
- [ ] HTTPS enabled
- [ ] Compression enabled

## ☐ Documentation

- [ ] README.md reviewed
- [ ] ADMIN_MANUAL.md reviewed
- [ ] STUDENT_MANUAL.md reviewed
- [ ] DEPLOYMENT_GUIDE.md reviewed
- [ ] All documentation accurate

## ☐ Pre-Event Preparation

### Data
- [ ] Test data cleared from database
- [ ] Student counter reset to 0
- [ ] Logs cleared
- [ ] Fresh start confirmed

### Monitoring
- [ ] Firebase Console open
- [ ] Admin dashboard open
- [ ] Backup admin ready
- [ ] Support team briefed

### Communication
- [ ] Website URL shared with students
- [ ] Admin credentials secured
- [ ] Instructions distributed
- [ ] Support contact provided

### Backup
- [ ] Database backup taken
- [ ] Code backup saved
- [ ] Configuration documented
- [ ] Recovery plan ready

## ☐ Event Day

### Before Event
- [ ] Website accessible
- [ ] All systems operational
- [ ] Admin logged in
- [ ] Monitoring active
- [ ] Support ready

### During Event
- [ ] Monitoring continuously
- [ ] Exporting data every 30 min
- [ ] Responding to issues
- [ ] Logging problems
- [ ] Backup admin available

### After Event
- [ ] Final data exported
- [ ] Database backed up
- [ ] Results verified
- [ ] Winners announced
- [ ] Data archived

## ☐ Optional Enhancements

### Custom Domain
- [ ] Domain purchased
- [ ] DNS configured
- [ ] Domain connected to Firebase
- [ ] SSL certificate active

### Analytics
- [ ] Firebase Analytics enabled
- [ ] Tracking configured
- [ ] Reports accessible

### Monitoring
- [ ] Alerts configured
- [ ] Error tracking enabled
- [ ] Performance monitoring active

### Branding
- [ ] Logo added
- [ ] Colors customized
- [ ] Fonts updated
- [ ] Favicon added

## Notes Section

Use this space for any additional notes or custom configurations:

_______________________________________________
_______________________________________________
_______________________________________________
_______________________________________________
_______________________________________________

## Sign-Off

Configuration completed by: ___________________

Date: ___________________

Verified by: ___________________

Date: ___________________

Ready for deployment: [ ] YES  [ ] NO

---

**Keep this checklist for reference during the event!**
