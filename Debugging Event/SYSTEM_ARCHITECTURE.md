# System Architecture

## Overview

The Debugging Event Website is a client-side web application with Firebase backend services.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         USERS                                │
│                                                              │
│  ┌──────────────┐              ┌──────────────┐            │
│  │   Admins     │              │   Students   │            │
│  │   (2 max)    │              │  (2000 max)  │            │
│  └──────┬───────┘              └──────┬───────┘            │
└─────────┼──────────────────────────────┼───────────────────┘
          │                              │
          │         HTTPS/TLS            │
          │                              │
┌─────────▼──────────────────────────────▼───────────────────┐
│              FIREBASE HOSTING (CDN)                         │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │           Static Web Application                      │  │
│  │                                                        │  │
│  │  HTML Pages:                                          │  │
│  │  • index.html (Home)                                  │  │
│  │  • admin-login.html                                   │  │
│  │  • student-login.html                                 │  │
│  │  • admin-dashboard.html                               │  │
│  │  • student-dashboard.html                             │  │
│  │  • round1.html (MCQ)                                  │  │
│  │  • round2.html (Error Spotting)                       │  │
│  │  • round3.html (Debugging)                            │  │
│  │                                                        │  │
│  │  CSS: styles.css                                      │  │
│  │                                                        │  │
│  │  JavaScript Modules:                                  │  │
│  │  • firebase-config.js                                 │  │
│  │  • auth.js                                            │  │
│  │  • admin.js                                           │  │
│  │  • student.js                                         │  │
│  │  • round1.js, round2.js, round3.js                   │  │
│  │  • anti-cheat.js                                      │  │
│  │  • compiler.js                                        │  │
│  │                                                        │  │
│  │  Data Files:                                          │  │
│  │  • mcq-questions.json                                 │  │
│  │  • error-spotting.json                                │  │
│  │  • debugging-code.json                                │  │
│  └────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
          │                              │
          │                              │
          ▼                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    FIREBASE SERVICES                         │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         Firebase Authentication                       │  │
│  │  • Email/Password authentication                      │  │
│  │  • Admin accounts (hardcoded credentials)            │  │
│  │  • Session management                                 │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         Firebase Realtime Database                    │  │
│  │                                                        │  │
│  │  Data Structure:                                      │  │
│  │  /students/{studentId}                                │  │
│  │    ├─ studentId                                       │  │
│  │    ├─ username                                        │  │
│  │    ├─ round1Score                                     │  │
│  │    ├─ round2Score                                     │  │
│  │    ├─ round3Score                                     │  │
│  │    ├─ totalScore                                      │  │
│  │    ├─ status                                          │  │
│  │    ├─ round1Completed                                 │  │
│  │    ├─ round2Completed                                 │  │
│  │    ├─ round3Completed                                 │  │
│  │    └─ violations                                      │  │
│  │                                                        │  │
│  │  /logs/{studentId}/{timestamp}                        │  │
│  │    ├─ timestamp                                       │  │
│  │    ├─ violationType                                   │  │
│  │    └─ roundNumber                                     │  │
│  │                                                        │  │
│  │  Features:                                            │  │
│  │  • Real-time synchronization                          │  │
│  │  • Automatic scaling                                  │  │
│  │  • Offline support                                    │  │
│  └──────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
                              │
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                  EXTERNAL SERVICES                           │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         JDoodle Compiler API                          │  │
│  │  • Java code compilation                              │  │
│  │  • Code execution                                     │  │
│  │  • Error reporting                                    │  │
│  │  • Output generation                                  │  │
│  └──────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
```

## Component Details

### 1. Frontend Layer

#### HTML Pages
- **index.html**: Landing page with login options
- **admin-login.html**: Admin authentication page
- **student-login.html**: Student registration page
- **admin-dashboard.html**: Admin control panel
- **student-dashboard.html**: Student portal
- **round1.html**: MCQ challenge interface
- **round2.html**: Error spotting interface
- **round3.html**: Live debugging interface

#### CSS
- **styles.css**: Responsive design, animations, themes

#### JavaScript Modules
- **firebase-config.js**: Firebase initialization
- **auth.js**: Authentication logic
- **admin.js**: Admin dashboard functionality
- **student.js**: Student dashboard functionality
- **round1.js**: MCQ round logic
- **round2.js**: Error spotting logic
- **round3.js**: Debugging round logic
- **anti-cheat.js**: Security and monitoring
- **compiler.js**: Code compilation interface

### 2. Backend Layer (Firebase)

#### Firebase Authentication
- Manages user sessions
- Validates credentials
- Provides security tokens

#### Firebase Realtime Database
- Stores student data
- Tracks scores and progress
- Logs violations
- Provides real-time updates

#### Firebase Hosting
- Serves static files
- Provides CDN distribution
- Handles HTTPS/SSL
- Manages caching

### 3. External Services

#### JDoodle API
- Compiles Java code
- Executes code safely
- Returns output/errors
- Rate-limited (200-2000 requests/day)

## Data Flow

### Student Registration Flow
```
Student → student-login.html → auth.js
                                   ↓
                          Generate unique ID
                                   ↓
                          Firebase Database
                                   ↓
                          student-dashboard.html
```

### Admin Login Flow
```
Admin → admin-login.html → auth.js
                              ↓
                    Validate credentials
                              ↓
                    Firebase Authentication
                              ↓
                    admin-dashboard.html
```

### Round Completion Flow
```
Student → Start Round → Fullscreen Check
                              ↓
                        Anti-Cheat Active
                              ↓
                        Complete Round
                              ↓
                        Calculate Score
                              ↓
                        Update Database
                              ↓
                        Update Rankings
                              ↓
                        Unlock Next Round
```

### Real-Time Update Flow
```
Student Submits → Firebase Database Update
                              ↓
                    Real-time Sync
                              ↓
                    Admin Dashboard
                              ↓
                    Rankings Update
                              ↓
                    Statistics Update
```

## Security Architecture

### Anti-Cheat System
```
┌─────────────────────────────────────┐
│      Anti-Cheat Module              │
│                                     │
│  ┌───────────────────────────────┐ │
│  │  Fullscreen Enforcement       │ │
│  │  • Mandatory fullscreen       │ │
│  │  • Exit detection             │ │
│  └───────────────────────────────┘ │
│                                     │
│  ┌───────────────────────────────┐ │
│  │  Tab Switch Detection         │ │
│  │  • visibilitychange API       │ │
│  │  • blur/focus events          │ │
│  └───────────────────────────────┘ │
│                                     │
│  ┌───────────────────────────────┐ │
│  │  Keyboard Blocking            │ │
│  │  • Copy/Paste prevention      │ │
│  │  • DevTools blocking          │ │
│  └───────────────────────────────┘ │
│                                     │
│  ┌───────────────────────────────┐ │
│  │  Browser Validation           │ │
│  │  • Chrome/Edge only           │ │
│  │  • Incognito detection        │ │
│  └───────────────────────────────┘ │
│                                     │
│  ┌───────────────────────────────┐ │
│  │  Violation Logging            │ │
│  │  • Track violations           │ │
│  │  • Auto-disqualification      │ │
│  └───────────────────────────────┘ │
└─────────────────────────────────────┘
```

### Database Security
```
Firebase Rules
    ↓
Role-Based Access
    ↓
Data Validation
    ↓
Secure Storage
```

## Scalability

### Horizontal Scaling
- Firebase automatically scales
- CDN handles traffic spikes
- No server management needed

### Performance Optimization
- Asset caching
- CDN distribution
- Optimized queries
- Lazy loading

### Capacity
- **Students**: 2000 concurrent
- **Database**: 100k+ concurrent connections
- **Hosting**: Unlimited bandwidth (Blaze plan)
- **API**: 2000 requests/day (JDoodle paid)

## Technology Stack

### Frontend
- HTML5
- CSS3 (Flexbox, Grid)
- JavaScript ES6+ (Modules)
- Firebase SDK 10.7.1

### Backend
- Firebase Realtime Database
- Firebase Authentication
- Firebase Hosting

### APIs
- JDoodle Compiler API
- Firebase REST API

### Tools
- Firebase CLI
- Git (version control)
- VS Code (development)

## Deployment Architecture

```
Development → Testing → Staging → Production
     ↓           ↓         ↓          ↓
Local Serve  Firebase  Firebase   Firebase
             Emulator   Hosting    Hosting
                                  (Custom Domain)
```

## Monitoring & Analytics

### Firebase Console
- Real-time database monitoring
- Authentication logs
- Hosting analytics
- Error tracking

### Admin Dashboard
- Live student count
- Round completion stats
- Top rankings
- Violation logs

## Backup & Recovery

### Automated Backups
- Firebase automatic backups
- Admin manual exports (Excel)
- Periodic data snapshots

### Recovery Plan
- Database restore from backup
- Re-deploy from Git
- Manual data import

## Network Architecture

```
Internet
    ↓
Firebase CDN (Global)
    ↓
Edge Locations (Worldwide)
    ↓
User's Browser
```

## Session Management

```
Login → Generate Session Token
           ↓
    Store in sessionStorage
           ↓
    Validate on each page
           ↓
    Expire on logout/close
```

## Error Handling

```
Error Occurs
    ↓
Catch in try-catch
    ↓
Log to console
    ↓
Show user-friendly message
    ↓
Log to Firebase (optional)
```

## Performance Metrics

### Target Metrics
- Page Load: < 2 seconds
- Database Query: < 500ms
- Real-time Update: < 1 second
- Compiler Response: < 3 seconds

### Optimization Techniques
- Code minification
- Image optimization
- Lazy loading
- Caching strategies
- CDN usage

## Conclusion

This architecture provides:
- ✅ Scalability for 2000 users
- ✅ Real-time synchronization
- ✅ Robust security
- ✅ High availability
- ✅ Easy maintenance
- ✅ Cost-effective operation
