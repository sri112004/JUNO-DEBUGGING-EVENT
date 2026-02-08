# Troubleshooting Guide

Common issues and their solutions for the Debugging Event Website.

## Table of Contents
1. [Deployment Issues](#deployment-issues)
2. [Firebase Issues](#firebase-issues)
3. [Authentication Issues](#authentication-issues)
4. [Database Issues](#database-issues)
5. [Compiler Issues](#compiler-issues)
6. [Anti-Cheat Issues](#anti-cheat-issues)
7. [Performance Issues](#performance-issues)
8. [Student Issues](#student-issues)
9. [Admin Issues](#admin-issues)

---

## Deployment Issues

### Issue: Firebase CLI not found
**Error**: `firebase: command not found`

**Solution**:
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Verify installation
firebase --version
```

### Issue: Permission denied during installation
**Error**: `EACCES: permission denied`

**Solution** (Mac/Linux):
```bash
sudo npm install -g firebase-tools
```

**Solution** (Windows):
- Run Command Prompt as Administrator
- Then run: `npm install -g firebase-tools`

### Issue: Firebase login fails
**Error**: `Error: Authentication failed`

**Solution**:
```bash
# Clear existing auth
firebase logout

# Login again
firebase login --reauth

# If browser doesn't open
firebase login --no-localhost
```

### Issue: Deploy fails with "Project not found"
**Error**: `HTTP Error: 404, Project not found`

**Solution**:
```bash
# Check current project
firebase use

# List available projects
firebase projects:list

# Set correct project
firebase use YOUR_PROJECT_ID
```

### Issue: Deploy fails with permission error
**Error**: `HTTP Error: 403, Permission denied`

**Solution**:
- Verify you're logged in with correct account
- Check project permissions in Firebase Console
- Ensure you're an owner/editor of the project

---

## Firebase Issues

### Issue: Firebase config not working
**Error**: `Firebase: Error (auth/invalid-api-key)`

**Solution**:
1. Go to Firebase Console > Project Settings
2. Copy the correct config
3. Replace in `public/js/firebase-config.js`
4. Ensure all fields are filled
5. Redeploy

### Issue: Database URL missing
**Error**: `Cannot read property 'database' of undefined`

**Solution**:
1. Go to Firebase Console > Realtime Database
2. Copy database URL (e.g., `https://project-id-default-rtdb.firebaseio.com`)
3. Add to firebase config:
```javascript
databaseURL: "https://YOUR-PROJECT-default-rtdb.firebaseio.com"
```

### Issue: Firebase SDK version mismatch
**Error**: `Firebase: Error (app/invalid-app-argument)`

**Solution**:
- Ensure all Firebase imports use same version (10.7.1)
- Check all import statements
- Clear browser cache

---

## Authentication Issues

### Issue: Admin can't login
**Error**: `Invalid credentials`

**Checklist**:
- [ ] Username is exactly: `Srikrishnan` or `Guruvignesh`
- [ ] Password is exactly: `Krish2004` or `Guru1033`
- [ ] No extra spaces
- [ ] Correct capitalization
- [ ] Email/Password auth enabled in Firebase

**Solution**:
1. Check Firebase Console > Authentication
2. Verify Email/Password is enabled
3. Try creating admin account manually:
   - Email: `srikrishnan@admin.com`
   - Password: `Krish2004`

### Issue: Student can't register
**Error**: `Login failed`

**Solution**:
1. Check browser console for errors
2. Verify database rules allow writes
3. Check Firebase quota (free tier limits)
4. Ensure student count < 2000

### Issue: Session expires immediately
**Error**: User logged out after refresh

**Solution**:
- Check sessionStorage is enabled in browser
- Verify browser allows cookies
- Check if incognito mode (not supported)

---

## Database Issues

### Issue: Data not saving
**Error**: `Permission denied`

**Solution**:
1. Check database rules in Firebase Console
2. Ensure rules allow writes:
```json
{
  "rules": {
    "students": {
      ".write": true
    }
  }
}
```
3. Deploy rules: `firebase deploy --only database`

### Issue: Real-time updates not working
**Error**: Data doesn't update automatically

**Solution**:
1. Check internet connection
2. Verify database URL is correct
3. Check browser console for WebSocket errors
4. Refresh the page
5. Check Firebase status: https://status.firebase.google.com

### Issue: Database quota exceeded
**Error**: `Quota exceeded`

**Solution**:
- Upgrade to Blaze plan
- Check Firebase Console > Usage
- Optimize queries
- Remove unnecessary data

### Issue: Can't read data
**Error**: `Permission denied` when reading

**Solution**:
1. Update database rules to allow reads:
```json
{
  "rules": {
    "students": {
      ".read": true
    }
  }
}
```
2. Deploy rules

---

## Compiler Issues

### Issue: Compiler not responding
**Error**: `Compilation failed`

**Solution**:
1. Check JDoodle credentials in `compiler.js`
2. Verify API quota (free tier: 200/day)
3. Check JDoodle status: https://www.jdoodle.com
4. Test with simple code first

### Issue: Invalid API credentials
**Error**: `401 Unauthorized`

**Solution**:
1. Go to https://www.jdoodle.com/compiler-api
2. Login and get new credentials
3. Update `public/js/compiler.js`:
```javascript
const JDOODLE_CLIENT_ID = 'your_new_client_id';
const JDOODLE_CLIENT_SECRET = 'your_new_client_secret';
```
4. Redeploy

### Issue: API quota exceeded
**Error**: `429 Too Many Requests`

**Solution**:
- Upgrade to paid JDoodle plan
- Wait for quota reset (daily)
- Implement request caching
- Limit compilation attempts

### Issue: Compilation timeout
**Error**: `Request timeout`

**Solution**:
- Check internet connection
- Simplify code
- Increase timeout in `compiler.js`
- Try again after a few seconds

---

## Anti-Cheat Issues

### Issue: Fullscreen won't activate
**Error**: Fullscreen button doesn't work

**Solution**:
1. Check browser permissions
2. Try F11 key
3. Close other fullscreen apps
4. Use Chrome or Edge
5. Disable browser extensions

### Issue: False positive violations
**Error**: Student disqualified incorrectly

**Solution**:
1. Check logs in Firebase: `/logs/{studentId}`
2. Review violation type
3. Adjust sensitivity in `anti-cheat.js`
4. Manually restore student status:
   - Set `status: "active"`
   - Reset `violations: 0`

### Issue: Anti-cheat too strict
**Error**: Students getting warnings frequently

**Solution**:
Modify `anti-cheat.js`:
```javascript
// Increase violation threshold
if (this.violations >= 3) { // Changed from 2
    this.disqualifyStudent();
}
```

### Issue: Tab switch not detected
**Error**: Students can switch tabs

**Solution**:
- Verify `anti-cheat.js` is loaded
- Check browser console for errors
- Ensure `roundActive` is set to true
- Test in Chrome/Edge only

---

## Performance Issues

### Issue: Slow page loading
**Error**: Pages take > 5 seconds to load

**Solution**:
1. Check internet connection
2. Clear browser cache
3. Optimize images
4. Enable caching in `firebase.json`
5. Use CDN for libraries

### Issue: Database queries slow
**Error**: Data takes long to load

**Solution**:
1. Add database indexes
2. Limit query results
3. Use pagination
4. Cache frequently accessed data
5. Optimize data structure

### Issue: High Firebase costs
**Error**: Unexpected charges

**Solution**:
1. Check Firebase Console > Usage
2. Identify high-usage areas
3. Optimize queries
4. Implement caching
5. Set budget alerts

---

## Student Issues

### Issue: Can't start round
**Error**: Start button disabled

**Possible Causes & Solutions**:

**Cause 1**: Previous round not completed
- Complete previous round first

**Cause 2**: Didn't qualify
- Round 2 requires Round 1 score ≥ 10
- Round 3 requires Round 2 score ≥ 5

**Cause 3**: Already completed
- Round can only be completed once

**Cause 4**: Disqualified
- Check status in database
- Contact admin for review

### Issue: Timer not starting
**Error**: Timer shows but doesn't count down

**Solution**:
1. Refresh the page
2. Re-enter fullscreen
3. Check browser console
4. Ensure JavaScript is enabled
5. Try different browser

### Issue: Answers not saving
**Error**: Selected answers disappear

**Solution**:
1. Check internet connection
2. Don't refresh during round
3. Stay in fullscreen
4. Check browser console
5. Submit before time expires

### Issue: Can't submit round
**Error**: Submit button doesn't work

**Solution**:
1. Check if all required questions answered
2. Verify internet connection
3. Check browser console for errors
4. Try clicking again
5. Wait for auto-submit

### Issue: Lost progress after disconnect
**Error**: Round resets after reconnection

**Solution**:
- Unfortunately, progress is not saved during round
- Ensure stable connection before starting
- Complete round without interruption
- Contact admin if issue persists

---

## Admin Issues

### Issue: Dashboard not loading
**Error**: Blank admin dashboard

**Solution**:
1. Check if logged in as admin
2. Verify Firebase connection
3. Check browser console
4. Refresh the page
5. Clear browser cache

### Issue: No students showing
**Error**: Empty student table

**Possible Causes**:
- No students have registered yet
- Database rules blocking reads
- Firebase connection issue

**Solution**:
1. Check Firebase Console > Realtime Database
2. Verify students exist in database
3. Check database rules
4. Refresh dashboard

### Issue: Export not working
**Error**: Excel file not downloading

**Solution**:
1. Check if XLSX library loaded
2. Verify browser allows downloads
3. Check browser console
4. Try different browser
5. Ensure data exists to export

### Issue: Import fails
**Error**: Excel import doesn't work

**Solution**:
1. Verify Excel file format:
   - Columns: Student ID, Name, Round 1, Round 2, Round 3, Total, Status
   - Student IDs must be numbers
   - Scores must be numbers
2. Check file size (< 5MB)
3. Use .xlsx format (not .xls)
4. Check browser console for errors

### Issue: Rankings not updating
**Error**: Top 6 rankings stale

**Solution**:
1. Refresh the page
2. Check Firebase connection
3. Verify real-time listeners active
4. Check browser console
5. Manually trigger update

---

## Browser-Specific Issues

### Chrome Issues

**Issue**: Extensions interfering
**Solution**: Disable extensions or use incognito (but note: incognito is blocked for students)

**Issue**: Cache problems
**Solution**: Hard refresh (Ctrl+Shift+R)

### Edge Issues

**Issue**: Compatibility mode
**Solution**: Ensure Edge is in modern mode, not IE mode

### Firefox/Safari Issues

**Issue**: Not supported
**Solution**: Use Chrome or Edge only

---

## Network Issues

### Issue: Intermittent connection
**Error**: Random disconnections

**Solution**:
1. Check internet stability
2. Use wired connection if possible
3. Close bandwidth-heavy apps
4. Check router settings
5. Contact ISP if persistent

### Issue: Firewall blocking
**Error**: Can't connect to Firebase

**Solution**:
1. Check firewall settings
2. Allow Firebase domains:
   - `*.firebaseapp.com`
   - `*.firebaseio.com`
   - `*.googleapis.com`
3. Check corporate proxy settings

---

## Emergency Procedures

### Complete System Failure

**Immediate Actions**:
1. Check Firebase status: https://status.firebase.google.com
2. Verify hosting is up
3. Check database connectivity
4. Review recent changes

**Recovery Steps**:
1. Rollback to last working version
2. Restore database from backup
3. Redeploy application
4. Communicate with participants

### Data Loss

**Recovery**:
1. Check Firebase automatic backups
2. Restore from admin Excel exports
3. Use Firebase Console to view history
4. Import backup data

### Mass Disqualifications

**If many students disqualified incorrectly**:
1. Identify issue in anti-cheat system
2. Disable problematic check temporarily
3. Restore student statuses in bulk:
```javascript
// In Firebase Console
students.forEach(student => {
  if (student.status === 'disqualified') {
    student.status = 'active';
    student.violations = 0;
  }
});
```

---

## Getting Help

### Self-Help Resources
1. Check browser console (F12)
2. Review Firebase Console logs
3. Check this troubleshooting guide
4. Review documentation files

### Contact Support
- Firebase Support: https://firebase.google.com/support
- JDoodle Support: https://www.jdoodle.com/contact
- Project Issues: [Your contact info]

### Reporting Bugs
When reporting issues, include:
- Browser and version
- Error message (exact text)
- Steps to reproduce
- Screenshots
- Browser console logs
- Firebase Console errors

---

## Prevention Tips

### Before Event
- [ ] Test thoroughly
- [ ] Have backup admin
- [ ] Document all credentials
- [ ] Export data regularly
- [ ] Monitor Firebase quota

### During Event
- [ ] Keep admin dashboard open
- [ ] Monitor Firebase Console
- [ ] Export data every 30 minutes
- [ ] Have support team ready
- [ ] Keep this guide handy

### After Event
- [ ] Export final data immediately
- [ ] Backup database
- [ ] Review logs for issues
- [ ] Document problems
- [ ] Plan improvements

---

## Quick Reference

### Common Commands
```bash
# Deploy everything
firebase deploy

# Deploy hosting only
firebase deploy --only hosting

# Deploy database rules only
firebase deploy --only database

# Test locally
firebase serve

# Check Firebase status
firebase projects:list

# View logs
firebase functions:log
```

### Common Fixes
```bash
# Clear cache and redeploy
firebase deploy --force

# Reset Firebase CLI
firebase logout
firebase login

# Reinstall Firebase CLI
npm uninstall -g firebase-tools
npm install -g firebase-tools
```

---

**Remember**: Most issues can be resolved by checking browser console and Firebase Console logs!
