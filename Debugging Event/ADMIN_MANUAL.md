# Admin Manual - Debugging Event Website

## Table of Contents
1. [Login](#login)
2. [Dashboard Overview](#dashboard-overview)
3. [Monitoring Students](#monitoring-students)
4. [Data Management](#data-management)
5. [Troubleshooting](#troubleshooting)

## Login

### Admin Credentials

**Admin 1:**
- Username: `Srikrishnan`
- Password: `Krish2004`

**Admin 2:**
- Username: `Guruvignesh`
- Password: `Guru1033`

### Login Steps
1. Go to the website homepage
2. Click "Admin Login"
3. Enter your username and password
4. Click "Login"

## Dashboard Overview

After logging in, you'll see the Admin Dashboard with four main sections:

### 1. Top 6 Rankings Panel
- Displays the top 6 students based on total score
- Updates in real-time as students complete rounds
- Shows: Rank, Student ID, Name, Total Score

### 2. Round Completion Statistics
Three cards showing:
- **Round 1**: Number of students who completed MCQ round
- **Round 2**: Number of students who completed Error Spotting
- **Round 3**: Number of students who completed Debugging round

### 3. Data Management
Two buttons for data operations:
- **Export to Excel**: Download all student data
- **Import from Excel**: Upload student data

### 4. All Students Data Table
Complete table showing:
- Rank
- Student ID
- Name
- Round 1 Score
- Round 2 Score
- Round 3 Score
- Total Score
- Status (active/disqualified)

## Monitoring Students

### Real-Time Updates
The dashboard automatically updates when:
- A student completes a round
- Scores change
- A student is disqualified
- New students login

### Student Status
- **active**: Student is participating normally
- **disqualified**: Student violated anti-cheat rules

### Checking Violations
To check if a student has violations:
1. Look at the Firebase Realtime Database
2. Navigate to `logs/[studentId]`
3. Review violation entries with timestamps

## Data Management

### Exporting Data

**Purpose**: Backup student data or analyze results offline

**Steps**:
1. Click "Export to Excel" button
2. File `debugging_event_data.xlsx` will download
3. Open in Excel, Google Sheets, or similar

**Exported Data Includes**:
- Rank
- Student ID
- Name
- Round 1 Score
- Round 2 Score
- Round 3 Score
- Total Score
- Status

### Importing Data

**Purpose**: Restore data or bulk update scores

**Steps**:
1. Prepare Excel file with columns:
   - Student ID
   - Name
   - Round 1
   - Round 2
   - Round 3
   - Total
   - Status
2. Click "Import from Excel"
3. Select your Excel file
4. Wait for confirmation message
5. Dashboard will refresh with new data

**Important Notes**:
- Import will overwrite existing data for matching Student IDs
- Ensure Student IDs are unique
- Status should be "active" or "disqualified"
- Scores should be numbers

## Managing the Event

### Before the Event

1. **Test the System**:
   - Create test student accounts
   - Complete all three rounds
   - Verify scoring works correctly
   - Test export/import functionality

2. **Prepare Questions**:
   - Review MCQ questions in `public/data/mcq-questions.json`
   - Verify error spotting code in `public/data/error-spotting.json`
   - Test debugging challenge in `public/data/debugging-code.json`

3. **Check Firebase**:
   - Verify database is empty or reset
   - Check database rules are deployed
   - Ensure sufficient quota for 2000 students

### During the Event

1. **Monitor Dashboard**:
   - Keep dashboard open
   - Watch for unusual patterns
   - Check completion statistics

2. **Handle Issues**:
   - If student reports problem, check their ID in database
   - Review logs for violations
   - Can manually update scores if needed

3. **Export Backups**:
   - Export data periodically during event
   - Keep backups in case of issues

### After the Event

1. **Final Export**:
   - Export complete data
   - Save multiple copies

2. **Announce Results**:
   - Use Top 6 Rankings for winners
   - Verify scores are correct
   - Check for any disqualifications

3. **Archive Data**:
   - Download Firebase data
   - Keep logs for reference

## Troubleshooting

### Dashboard Not Loading
- Check internet connection
- Verify Firebase credentials in `firebase-config.js`
- Check browser console for errors
- Try refreshing the page

### No Students Showing
- Verify students have logged in
- Check Firebase Realtime Database directly
- Ensure database rules allow reading

### Export Not Working
- Check if XLSX library is loaded (check browser console)
- Verify there is data to export
- Try different browser

### Import Fails
- Verify Excel file format is correct
- Check column names match exactly
- Ensure Student IDs are numbers
- Look for error message in alert

### Scores Not Updating
- Check Firebase connection
- Verify database rules
- Refresh the page
- Check browser console for errors

### Student Can't Access Round
- Check if previous round is completed
- Verify qualification criteria:
  - Round 2: Requires Round 1 score ≥ 10
  - Round 3: Requires Round 2 score ≥ 5
- Check student status (not disqualified)

## Manual Database Operations

### Accessing Firebase Console
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Click "Realtime Database"

### Viewing Student Data
Navigate to: `students/[studentId]`

### Manually Updating Score
1. Find student by ID
2. Click on score field
3. Enter new value
4. Changes reflect immediately on dashboard

### Removing Disqualification
1. Find student by ID
2. Change `status` from "disqualified" to "active"
3. Student can continue

### Resetting a Round
1. Find student by ID
2. Set `round[X]Completed` to `false`
3. Set `round[X]Score` to `0`
4. Update `totalScore`

## Best Practices

1. **Keep Dashboard Open**: Monitor throughout event
2. **Regular Backups**: Export data every 30 minutes
3. **Check Logs**: Review violation logs periodically
4. **Test First**: Always test changes on test account
5. **Document Issues**: Keep notes of any problems
6. **Have Backup Admin**: Ensure both admins can access

## Security Tips

1. **Don't Share Credentials**: Keep admin passwords secure
2. **Logout When Done**: Always logout after session
3. **Monitor Violations**: Check for cheating attempts
4. **Verify Results**: Double-check top rankings before announcing

## Contact Information

For technical issues during the event:
- Check Firebase Console logs
- Review browser console errors
- Contact technical support team

## Quick Reference

### Qualification Criteria
- **Round 2**: Round 1 score ≥ 10 points
- **Round 3**: Round 2 score ≥ 5 points

### Scoring System
- **Round 1**: 20 points total (MCQ)
- **Round 2**: Variable (Error spotting: +2 correct, -1 wrong)
- **Round 3**: 20 points (Successful compilation)

### Time Limits
- **Round 1**: 15 minutes
- **Round 2**: 10 minutes
- **Round 3**: 20 minutes

### Violation Policy
- **1st Violation**: Warning
- **2nd Violation**: Automatic disqualification
