import { database, auth } from './firebase-config.js';
import { ref, set, get, update } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';

// Hardcoded admin credentials
const ADMIN_CREDENTIALS = {
    'Srikrishnan': { password: 'Krish2004', email: 'srikrishnan@admin.com' },
    'Guruvignesh': { password: 'Guru1033', email: 'guruvignesh@admin.com' }
};

// Admin Login
const adminLoginForm = document.getElementById('adminLoginForm');
if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('adminUsername').value;
        const password = document.getElementById('adminPassword').value;
        const errorMsg = document.getElementById('errorMessage');

        if (ADMIN_CREDENTIALS[username] && ADMIN_CREDENTIALS[username].password === password) {
            try {
                errorMsg.textContent = 'Logging in...';
                errorMsg.style.color = 'blue';
                
                // Wait a moment for Firebase to be ready
                await new Promise(resolve => setTimeout(resolve, 500));
                
                const email = ADMIN_CREDENTIALS[username].email;
                
                // Try to sign in, if fails, create account
                try {
                    await signInWithEmailAndPassword(auth, email, password);
                } catch (signInError) {
                    console.log('Sign in error:', signInError.code);
                    if (signInError.code === 'auth/user-not-found' || signInError.code === 'auth/invalid-credential') {
                        // Create new admin account
                        await createUserWithEmailAndPassword(auth, email, password);
                    } else if (signInError.code === 'auth/configuration-not-found') {
                        errorMsg.style.color = 'red';
                        errorMsg.textContent = 'Firebase Authentication not enabled. Please enable Email/Password in Firebase Console.';
                        return;
                    } else {
                        throw signInError;
                    }
                }
                
                sessionStorage.setItem('adminUser', username);
                sessionStorage.setItem('userRole', 'admin');
                window.location.href = 'admin-dashboard.html';
            } catch (error) {
                errorMsg.style.color = 'red';
                errorMsg.textContent = 'Login failed: ' + error.message;
                console.error('Full error:', error);
            }
        } else {
            errorMsg.textContent = 'Invalid credentials';
        }
    });
}

// Student Login
const studentLoginForm = document.getElementById('studentLoginForm');
if (studentLoginForm) {
    studentLoginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('studentUsername').value.trim();
        const errorMsg = document.getElementById('errorMessage');
        const infoMsg = document.getElementById('infoMessage');

        if (!username) {
            errorMsg.textContent = 'Please enter your name';
            return;
        }

        try {
            // Get next available student ID
            const studentsRef = ref(database, 'students');
            const snapshot = await get(studentsRef);
            
            let studentId = 1;
            if (snapshot.exists()) {
                const students = snapshot.val();
                const existingIds = Object.keys(students).map(id => parseInt(id));
                studentId = Math.max(...existingIds) + 1;
                
                if (studentId > 2000) {
                    errorMsg.textContent = 'Maximum student limit reached (2000)';
                    return;
                }
            }

            // Create student record
            const studentData = {
                studentId: studentId,
                username: username,
                round1Score: 0,
                round2Score: 0,
                round3Score: 0,
                totalScore: 0,
                status: 'active',
                round1Completed: false,
                round2Completed: false,
                round3Completed: false,
                violations: 0,
                loginTime: new Date().toISOString()
            };

            await set(ref(database, `students/${studentId}`), studentData);
            
            sessionStorage.setItem('studentId', studentId);
            sessionStorage.setItem('studentName', username);
            sessionStorage.setItem('userRole', 'student');
            
            infoMsg.textContent = `Your ID: ${studentId}. Redirecting...`;
            setTimeout(() => {
                window.location.href = 'student-dashboard.html';
            }, 2000);
        } catch (error) {
            errorMsg.textContent = 'Login failed: ' + error.message;
        }
    });
}

// Check authentication on protected pages
function checkAuth() {
    const currentPage = window.location.pathname.split('/').pop();
    const userRole = sessionStorage.getItem('userRole');
    
    if (currentPage === 'admin-dashboard.html' && userRole !== 'admin') {
        window.location.href = 'admin-login.html';
    }
    
    if ((currentPage === 'student-dashboard.html' || currentPage.includes('round')) && userRole !== 'student') {
        window.location.href = 'student-login.html';
    }
}

checkAuth();
