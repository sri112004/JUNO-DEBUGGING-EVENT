import { database, auth } from './firebase-config.js';
import { ref, get, set, onValue } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js';
import { signOut } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';

const adminUser = sessionStorage.getItem('adminUser');

if (!adminUser) {
    window.location.href = 'admin-login.html';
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

// Load all data
async function loadDashboard() {
    const studentsRef = ref(database, 'students');
    const snapshot = await get(studentsRef);
    
    if (snapshot.exists()) {
        const students = snapshot.val();
        const studentsArray = Object.values(students);
        
        // Sort by total score
        studentsArray.sort((a, b) => b.totalScore - a.totalScore);
        
        // Add ranks
        studentsArray.forEach((student, index) => {
            student.rank = index + 1;
        });
        
        displayTopRankings(studentsArray.slice(0, 6));
        displayStatistics(studentsArray);
        displayAllStudents(studentsArray);
    }
}

function displayTopRankings(topStudents) {
    const container = document.getElementById('topRankings');
    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Rank</th>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Total Score</th>
                </tr>
            </thead>
            <tbody>
                ${topStudents.map(student => `
                    <tr>
                        <td>${student.rank}</td>
                        <td>${student.studentId}</td>
                        <td>${student.username}</td>
                        <td>${student.totalScore}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function displayStatistics(students) {
    const round1Count = students.filter(s => s.round1Completed).length;
    const round2Count = students.filter(s => s.round2Completed).length;
    const round3Count = students.filter(s => s.round3Completed).length;
    
    document.getElementById('round1Count').textContent = round1Count;
    document.getElementById('round2Count').textContent = round2Count;
    document.getElementById('round3Count').textContent = round3Count;
}

function displayAllStudents(students) {
    const tbody = document.getElementById('studentsTableBody');
    tbody.innerHTML = students.map(student => `
        <tr>
            <td>${student.rank}</td>
            <td>${student.studentId}</td>
            <td>${student.username}</td>
            <td>${student.round1Score}</td>
            <td>${student.round2Score}</td>
            <td>${student.round3Score}</td>
            <td>${student.totalScore}</td>
            <td>${student.status}</td>
        </tr>
    `).join('');
}

// Export to Excel
document.getElementById('exportBtn').addEventListener('click', async () => {
    const studentsRef = ref(database, 'students');
    const snapshot = await get(studentsRef);
    
    if (snapshot.exists()) {
        const students = Object.values(snapshot.val());
        students.sort((a, b) => b.totalScore - a.totalScore);
        
        const data = students.map((student, index) => ({
            Rank: index + 1,
            'Student ID': student.studentId,
            Name: student.username,
            'Round 1': student.round1Score,
            'Round 2': student.round2Score,
            'Round 3': student.round3Score,
            Total: student.totalScore,
            Status: student.status
        }));
        
        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Students');
        XLSX.writeFile(wb, 'debugging_event_data.xlsx');
    }
});

// Import from Excel
document.getElementById('importFile').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = async (event) => {
        const data = new Uint8Array(event.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(sheet);
        
        for (const row of jsonData) {
            const studentRef = ref(database, `students/${row['Student ID']}`);
            await set(studentRef, {
                studentId: row['Student ID'],
                username: row.Name,
                round1Score: row['Round 1'] || 0,
                round2Score: row['Round 2'] || 0,
                round3Score: row['Round 3'] || 0,
                totalScore: row.Total || 0,
                status: row.Status || 'active',
                round1Completed: (row['Round 1'] || 0) > 0,
                round2Completed: (row['Round 2'] || 0) > 0,
                round3Completed: (row['Round 3'] || 0) > 0
            });
        }
        
        alert('Data imported successfully!');
        loadDashboard();
    };
    reader.readAsArrayBuffer(file);
});

// Reset Website
document.getElementById('resetBtn').addEventListener('click', async () => {
    const confirmation = confirm(
        '[WARNING] This will DELETE ALL student data!\n\n' +
        'This action will:\n' +
        '• Remove all student accounts\n' +
        '• Delete all scores and progress\n' +
        '• Clear all round completions\n\n' +
        'This CANNOT be undone!\n\n' +
        'Are you absolutely sure you want to reset the website?'
    );
    
    if (!confirmation) return;
    
    // Double confirmation
    const doubleCheck = prompt(
        'Type "RESET" (in capital letters) to confirm deletion:'
    );
    
    if (doubleCheck !== 'RESET') {
        alert('Reset cancelled. The text did not match.');
        return;
    }
    
    try {
        // Delete all students data
        const studentsRef = ref(database, 'students');
        await set(studentsRef, null);
        
        alert('[SUCCESS] Website has been reset successfully!\n\nAll student data has been deleted.');
        loadDashboard();
    } catch (error) {
        console.error('Reset error:', error);
        alert('[ERROR] Error resetting website: ' + error.message);
    }
});

// Real-time updates
const studentsRef = ref(database, 'students');
onValue(studentsRef, () => {
    loadDashboard();
});

loadDashboard();
