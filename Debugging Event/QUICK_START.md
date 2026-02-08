# Quick Start Guide

Get the Debugging Event Website running in 15 minutes!

## Prerequisites

- Node.js installed
- Firebase account
- Text editor

## 5-Step Quick Setup

### Step 1: Firebase Project (5 min)

1. Go to https://console.firebase.google.com/
2. Create new project
3. Enable Realtime Database (test mode)
4. Enable Email/Password Authentication
5. Get your config from Project Settings > Web App

### Step 2: Configure Project (3 min)

1. Open `public/js/firebase-config.js`
2. Paste your Firebase config
3. Open `public/js/compiler.js`
4. Add JDoodle credentials (get from https://www.jdoodle.com/compiler-api)

### Step 3: Install Firebase CLI (2 min)

```bash
npm install -g firebase-tools
firebase login
```

### Step 4: Deploy (3 min)

```bash
firebase deploy
```

### Step 5: Test (2 min)

1. Open your hosting URL
2. Test admin login: `Srikrishnan` / `Krish2004`
3. Test student registration
4. Done! 🎉

## Admin Credentials

- **Admin 1**: Srikrishnan / Krish2004
- **Admin 2**: Guruvignesh / Guru1033

## File Structure

```
debugging-event/
├── public/              # All website files
│   ├── *.html          # Pages
│   ├── css/            # Styles
│   ├── js/             # JavaScript
│   └── data/           # Questions & code
├── firebase.json       # Firebase config
├── database.rules.json # Database rules
└── README.md          # Full documentation
```

## Key Features

✅ Admin dashboard with rankings
✅ 3 rounds: MCQ, Error Spotting, Debugging
✅ Anti-cheat system
✅ Excel export/import
✅ Real-time updates
✅ Supports 2000 students

## Customization

### Change Questions

Edit `public/data/mcq-questions.json`

### Change Time Limits

In `public/js/round1.js`:
```javascript
let timeLeft = 900; // 15 minutes in seconds
```

### Change Scoring

Edit scoring logic in respective round files

## Testing Locally

```bash
firebase serve
```

Open http://localhost:5000

## Need Help?

- Full docs: `README.md`
- Admin guide: `ADMIN_MANUAL.md`
- Student guide: `STUDENT_MANUAL.md`
- Deployment: `DEPLOYMENT_GUIDE.md`

## Common Issues

**Can't deploy?**
```bash
firebase login --reauth
firebase use --add
```

**Database not working?**
- Check Firebase config
- Deploy rules: `firebase deploy --only database`

**Compiler not working?**
- Verify JDoodle credentials
- Check API quota

## Production Checklist

Before going live:
- [ ] Test all rounds
- [ ] Update database rules
- [ ] Clear test data
- [ ] Verify admin access
- [ ] Test anti-cheat
- [ ] Export backup

## Support

Check browser console (F12) for errors
Review Firebase Console logs
Contact: [Your support email]

---

**Ready to launch!** 🚀
