# Student Manual - Debugging Event Website

## Welcome to the National Level Debugging Event!

This manual will guide you through the competition process.

## Table of Contents
1. [Getting Started](#getting-started)
2. [Login Process](#login-process)
3. [Dashboard](#dashboard)
4. [Round 1: MCQ](#round-1-mcq)
5. [Round 2: Error Spotting](#round-2-error-spotting)
6. [Round 3: Live Debugging](#round-3-live-debugging)
7. [Rules and Guidelines](#rules-and-guidelines)
8. [Anti-Cheat System](#anti-cheat-system)
9. [Troubleshooting](#troubleshooting)

## Getting Started

### System Requirements
- **Browser**: Google Chrome or Microsoft Edge (latest version)
- **Internet**: Stable connection required
- **Screen**: Minimum 1024x768 resolution
- **Mode**: Normal browsing (NOT incognito/private mode)

### Before You Start
1. Close all unnecessary tabs and applications
2. Ensure stable internet connection
3. Have a quiet environment
4. Be ready to enter fullscreen mode
5. Do NOT use incognito/private browsing

## Login Process

### Step 1: Access the Website
1. Open Chrome or Edge browser
2. Go to the event website URL
3. Click "Student Login"

### Step 2: Register
1. Enter your full name
2. Click "Generate ID & Login"
3. You will receive a unique Student ID (1-2000)
4. **IMPORTANT**: Remember your Student ID!

### Step 3: Access Dashboard
- You will be automatically redirected to your dashboard
- Your session is saved - you can close and reopen browser
- You can only login ONCE with your ID

## Dashboard

Your dashboard shows:

### Profile Section
- Your Student ID
- Your Name
- Current Status
- Total Score

### Rounds Section
Three cards for each round:
- **Round 1**: MCQ Challenge
- **Round 2**: Error Spotting
- **Round 3**: Live Debugging

Each card shows:
- Round description
- Time limit
- Current status (Not Started/Completed/Locked)
- Start button

### Round Progression
- Start with Round 1
- Round 2 unlocks after completing Round 1 (score ≥ 10)
- Round 3 unlocks after completing Round 2 (score ≥ 5)

## Round 1: MCQ

### Overview
- **Questions**: 20 multiple choice questions
- **Topics**: Python, Java, JavaScript
- **Time**: 15 minutes
- **Scoring**: Equal marks per question

### Instructions

1. **Starting the Round**:
   - Click "Start Round 1"
   - Click "Enter Fullscreen & Start"
   - Round begins immediately

2. **Answering Questions**:
   - Read each question carefully
   - Click on your chosen option
   - Selected option will be highlighted
   - You can change your answer anytime

3. **Navigation**:
   - Use "Previous" and "Next" buttons
   - Question counter shows current position (e.g., "5/20")
   - Progress bar shows completion percentage

4. **Submitting**:
   - Click "Submit Round 1" when done
   - Confirm submission in popup
   - **WARNING**: Cannot change answers after submission!

5. **Auto-Submit**:
   - Round auto-submits when timer reaches 0:00
   - Ensure you've answered all questions before time runs out

### Tips
- Read all options before selecting
- Manage your time (45 seconds per question)
- Don't spend too long on one question
- Review answers if time permits

## Round 2: Error Spotting

### Overview
- **Task**: Find errors in Java and Python code
- **Time**: 10 minutes
- **Scoring**: 
  - Correct error found: +2 points
  - Wrong selection: -1 point

### Instructions

1. **Starting the Round**:
   - Click "Start Round 2"
   - Click "Enter Fullscreen & Start"
   - Two code sections appear: Java and Python

2. **Finding Errors**:
   - Read through both code sections
   - Each line has a checkbox
   - Check the box for lines containing errors
   - You can select multiple lines

3. **Scoring Logic**:
   - Each correct error line: +2 points
   - Each wrong line selected: -1 point
   - Minimum score: 0 (no negative total)

4. **Submitting**:
   - Click "Submit Round 2"
   - Confirm submission
   - Cannot change selections after submission

### Tips
- Look for common errors:
  - Missing semicolons
  - Division by zero
  - Array index out of bounds
  - Null pointer issues
  - Syntax errors
- Be selective - wrong selections reduce score
- Check both Java and Python code

## Round 3: Live Debugging

### Overview
- **Task**: Fix bugs in Java code
- **Time**: 20 minutes
- **Scoring**: 
  - Successful compilation: 20 points
  - Partial credit for effort: up to 10 points

### Instructions

1. **Starting the Round**:
   - Click "Start Round 3"
   - Click "Enter Fullscreen & Start"
   - Bugged Java code appears in editor

2. **Editing Code**:
   - Code editor is fully editable
   - Fix the bugs you find
   - You can type, delete, and modify freely

3. **Testing Code**:
   - Click "Run Code" to compile and test
   - Output appears below editor
   - Green text = Success
   - Red text = Errors
   - You can run code multiple times

4. **Understanding Output**:
   - Compilation errors show line numbers
   - Runtime errors show error type
   - Successful execution shows "Code executed successfully!"

5. **Submitting**:
   - Click "Submit Round 3"
   - Confirm submission
   - Your final code is saved

### Tips
- Read the code completely first
- Look for common bugs:
  - Missing semicolons
  - Unbalanced braces
  - Wrong method names
  - Logic errors
- Test frequently with "Run Code"
- Fix one error at a time
- Read error messages carefully

## Rules and Guidelines

### General Rules
1. **One Login Only**: Each student can login only once
2. **No Collaboration**: Work independently
3. **No External Help**: Don't use external resources
4. **Stay Fullscreen**: Must remain in fullscreen mode
5. **No Tab Switching**: Stay on the round page
6. **Time Limits**: Strictly enforced, auto-submit on timeout

### Prohibited Actions
❌ Switching tabs or windows
❌ Minimizing browser
❌ Opening other applications
❌ Using copy/paste (blocked)
❌ Right-clicking (blocked)
❌ Opening DevTools (F12, Ctrl+Shift+I)
❌ Using incognito mode
❌ Using browsers other than Chrome/Edge

### Allowed Actions
✅ Reading questions carefully
✅ Changing answers before submission
✅ Using navigation buttons
✅ Running code multiple times (Round 3)
✅ Taking your time within limit

## Anti-Cheat System

### Fullscreen Requirement
- Must enter fullscreen before starting each round
- Exiting fullscreen = **Immediate Disqualification**
- Press F11 or use browser fullscreen if needed

### Tab Switching Detection
- System detects if you switch tabs
- System detects if you minimize browser
- System detects if window loses focus
- **1st Violation**: Warning message
- **2nd Violation**: Automatic disqualification

### Keyboard Restrictions
Blocked keys:
- Ctrl+C, Ctrl+V, Ctrl+X (Copy/Paste)
- F12 (DevTools)
- Ctrl+Shift+I (Inspect)
- Ctrl+U (View Source)
- Ctrl+S (Save)
- Right-click menu

### Browser Detection
- Only Chrome and Edge allowed
- Incognito mode blocked
- Other browsers redirected

### Consequences of Violations
1. **First Violation**:
   - Warning popup appears
   - Violation logged
   - Can continue round

2. **Second Violation**:
   - Immediate disqualification
   - Round auto-submitted
   - Cannot participate further
   - Status changed to "disqualified"

### What Triggers Violations
- Switching to another tab
- Minimizing browser
- Clicking outside browser window
- Alt+Tab to another application
- Exiting fullscreen
- Opening DevTools

## Troubleshooting

### Can't Login
- **Issue**: Login button not working
- **Solution**: 
  - Check internet connection
  - Use Chrome or Edge browser
  - Disable incognito mode
  - Clear browser cache

### Round Won't Start
- **Issue**: Start button disabled
- **Solution**:
  - Check if previous round is completed
  - Verify you met qualification score
  - Refresh the page
  - Check your status (not disqualified)

### Fullscreen Won't Enter
- **Issue**: Fullscreen button not working
- **Solution**:
  - Press F11 key
  - Allow fullscreen permission in browser
  - Close other fullscreen applications
  - Try different browser (Chrome/Edge)

### Timer Not Starting
- **Issue**: Timer shows but doesn't count down
- **Solution**:
  - Refresh the page
  - Re-enter fullscreen
  - Check internet connection

### Code Won't Run (Round 3)
- **Issue**: "Run Code" button not working
- **Solution**:
  - Check internet connection
  - Wait a few seconds and try again
  - Verify code has no syntax errors
  - Check compiler API status

### Accidentally Disqualified
- **Issue**: Got disqualified by mistake
- **Solution**:
  - Contact event administrator immediately
  - Explain the situation
  - Admin can review logs and restore access

### Lost Connection
- **Issue**: Internet disconnected during round
- **Solution**:
  - Reconnect quickly
  - Refresh the page
  - Your progress is saved
  - Timer continues running

## Qualification Criteria

### For Round 2
- Must complete Round 1
- Must score at least **10 points** in Round 1
- If score < 10, Round 2 remains locked

### For Round 3
- Must complete Round 2
- Must score at least **5 points** in Round 2
- If score < 5, Round 3 remains locked

## Scoring Summary

### Round 1 (MCQ)
- Total: 20 points
- Equal marks per question
- No negative marking

### Round 2 (Error Spotting)
- Correct error: +2 points
- Wrong selection: -1 point
- Minimum: 0 points

### Round 3 (Debugging)
- Successful compilation: 20 points
- Partial credit: up to 10 points
- Based on effort and code changes

### Total Score
- Sum of all three rounds
- Maximum: 60 points (20+20+20)
- Rankings based on total score

## Important Reminders

✅ **DO**:
- Read instructions carefully
- Stay focused on your screen
- Manage your time wisely
- Test your code (Round 3)
- Submit before time runs out

❌ **DON'T**:
- Switch tabs or windows
- Exit fullscreen
- Use external resources
- Copy/paste from outside
- Try to bypass anti-cheat

## Good Luck!

- Stay calm and focused
- Read questions carefully
- Manage your time
- Follow all rules
- Do your best!

**Remember**: This is a test of your debugging skills and knowledge. Be honest, work hard, and showcase your abilities!

## Support

If you face technical issues:
1. Try troubleshooting steps above
2. Contact event administrator
3. Provide your Student ID
4. Describe the issue clearly

---

**Event Contact**: [Contact information will be provided by organizers]
