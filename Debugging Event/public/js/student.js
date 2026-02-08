import { database, auth } from './firebase-config.js';
import { ref, get, onValue } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js';
import { signOut } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';

const studentId = sessionStorage.getItem('studentId');
const studentName = sessionStorage.getItem('studentName');

if (!studentId) {
    window.location.href = 'student-login.html';
}

// Logout functionality
document.getElementById('logoutBtn').addEventListener('click', async () => {
    try {
        await signOut(auth);
        sessionStorage.clear();
        window.location.href = 'index.html';
    } catch (error) {
        console.error('Logout error:', error);
        // Force logout even if signOut fails
        sessionStorage.clear();
        window.location.href = 'index.html';
    }
});

// Load student profile
async function loadProfile() {
    const studentRef = ref(database, `students/${studentId}`);
    const snapshot = await get(studentRef);
    
    if (snapshot.exists()) {
        const data = snapshot.val();
        
        if (data.status === 'disqualified') {
            alert('You have been disqualified from the event.');
            sessionStorage.clear();
            window.location.href = 'index.html';
            return;
        }
        
        document.getElementById('profileInfo').innerHTML = `
            <div class="profile-item">
                <div class="profile-label"><i class="fas fa-id-card"></i> Student ID</div>
                <div class="profile-value">${data.studentId}</div>
            </div>
            <div class="profile-item">
                <div class="profile-label"><i class="fas fa-user"></i> Name</div>
                <div class="profile-value">${data.username}</div>
            </div>
            <div class="profile-item">
                <div class="profile-label"><i class="fas fa-signal"></i> Status</div>
                <div class="profile-value">${data.status}</div>
            </div>
            <div class="profile-item">
                <div class="profile-label"><i class="fas fa-list-check"></i> Round 1</div>
                <div class="profile-value">${data.round1Score || 0}/20</div>
            </div>
            <div class="profile-item">
                <div class="profile-label"><i class="fas fa-bug"></i> Round 2</div>
                <div class="profile-value">${data.round2Score || 0}/30</div>
            </div>
            <div class="profile-item">
                <div class="profile-label"><i class="fas fa-laptop-code"></i> Round 3</div>
                <div class="profile-value">${data.round3Score || 0}/50</div>
            </div>
            <div class="profile-item">
                <div class="profile-label"><i class="fas fa-trophy"></i> Total Score</div>
                <div class="profile-value">${data.totalScore || 0}/100</div>
            </div>
        `;
        
        updateRoundStatus(data);
    }
}

function updateRoundStatus(data) {
    // Round 1
    const round1Status = document.getElementById('round1Status');
    const round1Btn = document.getElementById('round1Btn');
    
    if (data.round1Completed) {
        round1Status.innerHTML = '<i class="fas fa-check-circle"></i> Completed - Score: ' + (data.round1Score || 0) + '/20';
        round1Status.className = 'round-status status-completed';
        round1Btn.disabled = true;
        round1Btn.innerHTML = '<i class="fas fa-check"></i> Completed';
    } else {
        round1Status.innerHTML = '<i class="fas fa-play-circle"></i> Ready to Start';
        round1Status.className = 'round-status status-unlocked';
        round1Btn.disabled = false;
        round1Btn.innerHTML = '<i class="fas fa-play"></i> Start Round 1';
    }
    
    // Round 2
    const round2Status = document.getElementById('round2Status');
    const round2Btn = document.getElementById('round2Btn');
    
    if (data.round2Completed) {
        round2Status.innerHTML = '<i class="fas fa-check-circle"></i> Completed - Score: ' + (data.round2Score || 0) + '/30';
        round2Status.className = 'round-status status-completed';
        round2Btn.disabled = true;
        round2Btn.innerHTML = '<i class="fas fa-check"></i> Completed';
    } else if (data.round1Completed && data.round1Score >= 10) {
        round2Status.innerHTML = '<i class="fas fa-unlock"></i> Unlocked - Ready to Start';
        round2Status.className = 'round-status status-unlocked';
        round2Btn.disabled = false;
        round2Btn.innerHTML = '<i class="fas fa-play"></i> Start Round 2';
    } else if (data.round1Completed) {
        round2Status.innerHTML = '<i class="fas fa-lock"></i> Locked - Need score ≥10 (You got ' + data.round1Score + ')';
        round2Status.className = 'round-status status-locked';
        round2Btn.disabled = true;
        round2Btn.innerHTML = '<i class="fas fa-lock"></i> Locked';
    } else {
        round2Status.innerHTML = '<i class="fas fa-lock"></i> Locked - Complete Round 1 first';
        round2Status.className = 'round-status status-locked';
        round2Btn.disabled = true;
        round2Btn.innerHTML = '<i class="fas fa-lock"></i> Locked';
    }
    
    // Round 3
    const round3Status = document.getElementById('round3Status');
    const round3Btn = document.getElementById('round3Btn');
    
    if (data.round3Completed) {
        round3Status.innerHTML = '<i class="fas fa-check-circle"></i> Completed - Score: ' + (data.round3Score || 0) + '/50';
        round3Status.className = 'round-status status-completed';
        round3Btn.disabled = true;
        round3Btn.innerHTML = '<i class="fas fa-check"></i> Completed';
    } else if (data.round2Completed && (data.round2CorrectErrors >= 3)) {
        round3Status.innerHTML = '<i class="fas fa-unlock"></i> Unlocked - Ready to Start';
        round3Status.className = 'round-status status-unlocked';
        round3Btn.disabled = false;
        round3Btn.innerHTML = '<i class="fas fa-play"></i> Start Round 3';
    } else if (data.round2Completed) {
        const correctErrors = data.round2CorrectErrors || 0;
        round3Status.innerHTML = '<i class="fas fa-lock"></i> Locked - Need 3+ correct errors (You found ' + correctErrors + ')';
        round3Status.className = 'round-status status-locked';
        round3Btn.disabled = true;
        round3Btn.innerHTML = '<i class="fas fa-lock"></i> Locked';
    } else {
        round3Status.innerHTML = '<i class="fas fa-lock"></i> Locked - Complete Round 2 first';
        round3Status.className = 'round-status status-locked';
        round3Btn.disabled = true;
        round3Btn.innerHTML = '<i class="fas fa-lock"></i> Locked';
    }
}

// Round navigation
document.getElementById('round1Btn').addEventListener('click', () => {
    window.location.href = 'round1.html';
});

document.getElementById('round2Btn').addEventListener('click', () => {
    window.location.href = 'round2.html';
});

document.getElementById('round3Btn').addEventListener('click', () => {
    window.location.href = 'round3.html';
});

// Real-time updates
const studentRef = ref(database, `students/${studentId}`);
onValue(studentRef, (snapshot) => {
    if (snapshot.exists()) {
        const data = snapshot.val();
        updateRoundStatus(data);
    }
});

loadProfile();
