# Emoji to Font Awesome Icon Replacement Guide

## Icon Mapping

| Emoji | Font Awesome Icon | HTML Code |
|-------|------------------|-----------|
| ⚠️ | Warning | `<i class="fas fa-exclamation-triangle"></i>` |
| ✅ | Check Circle | `<i class="fas fa-check-circle"></i>` |
| ❌ | Times Circle | `<i class="fas fa-times-circle"></i>` |
| 🎉 | Trophy/Star | `<i class="fas fa-trophy"></i>` |
| 🔒 | Lock | `<i class="fas fa-lock"></i>` |
| 🔓 | Unlock | `<i class="fas fa-unlock"></i>` |
| 👑 | Crown | `<i class="fas fa-crown"></i>` |
| 🎯 | Bullseye | `<i class="fas fa-bullseye"></i>` |
| 🚀 | Rocket | `<i class="fas fa-rocket"></i>` |
| 👤 | User | `<i class="fas fa-user"></i>` |
| 🐛 | Bug | `<i class="fas fa-bug"></i>` |
| 🐞 | Spider | `<i class="fas fa-spider"></i>` |

## Files Updated

### HTML Files
✅ `public/index.html` - Replaced bug emojis and button icons
✅ `public/student-login.html` - Replaced user and rocket icons
✅ `public/admin-login.html` - Added crown and shield icons

### JavaScript Files (Need Updates)
⏳ `public/js/round2.js` - Alert messages
⏳ `public/js/round3.js` - Alert messages
⏳ `public/js/student.js` - Status indicators
⏳ `public/js/admin.js` - Reset confirmation
⏳ `public/js/compiler.js` - Output messages
⏳ `public/js/compiler-judge0.js` - Output messages
⏳ `public/js/anti-cheat.js` - Warning messages

## For JavaScript Alert Messages

Since alerts don't support HTML, we'll use Unicode symbols or plain text:
- ⚠️ → [WARNING]
- ✅ → [SUCCESS]
- ❌ → [ERROR]
- 🎉 → [CONGRATULATIONS]
- 🔒 → [LOCKED]
- 🔓 → [UNLOCKED]

## For HTML Status Text

Use Font Awesome icons in HTML:
```javascript
element.innerHTML = '<i class="fas fa-check-circle"></i> Completed';
```

## CDN Link (Already Added)

```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
```

This has been added to:
- index.html
- student-login.html
- admin-login.html

Need to add to:
- student-dashboard.html
- admin-dashboard.html
- round1.html
- round2.html
- round3.html
