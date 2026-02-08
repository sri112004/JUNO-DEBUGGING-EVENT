import { database } from './firebase-config.js';
import { ref, update, get } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js';
import antiCheat from './anti-cheat.js';
import { JavaCompiler, SimpleJavaValidator } from './compiler.js';

const studentId = sessionStorage.getItem('studentId');
let buggyCode = '';
let selectedProblem = null;
let timeLeft = 1200; // 20 minutes
let timerInterval;
let compilationSuccessful = false;
const compiler = new JavaCompiler();
const validator = new SimpleJavaValidator();

// Load random bugged code for this student
async function loadBuggyCode() {
    const response = await fetch('data/debugging-code.json');
    const data = await response.json();
    
    // Check if student already has an assigned problem
    const studentRef = ref(database, `students/${studentId}`);
    const snapshot = await get(studentRef);
    const studentData = snapshot.val();
    
    if (studentData.round3ProblemId) {
        // Load the previously assigned problem
        selectedProblem = data.problems.find(p => p.id === studentData.round3ProblemId);
    } else {
        // Assign a random problem
        const randomIndex = Math.floor(Math.random() * data.problems.length);
        selectedProblem = data.problems[randomIndex];
        
        // Save the assigned problem ID to database
        await update(studentRef, {
            round3ProblemId: selectedProblem.id
        });
    }
    
    buggyCode = selectedProblem.code;
    document.getElementById('codeEditor').value = buggyCode;
    document.getElementById('problemTitle').textContent = selectedProblem.title;
    document.getElementById('bugCount').textContent = `Bugs to fix: ${selectedProblem.bugs}`;
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        document.getElementById('timer').textContent = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if (timeLeft <= 0) {
            submitRound();
        }
    }, 1000);
}

document.getElementById('runBtn').addEventListener('click', async () => {
    const code = document.getElementById('codeEditor').value;
    const outputElement = document.getElementById('output');
    
    outputElement.textContent = 'Compiling...';
    
    // First, do client-side validation
    const validation = validator.validate(code);
    
    if (!validation.isValid) {
        outputElement.textContent = 'Validation Errors:\n' + validation.errors.join('\n');
        compilationSuccessful = false;
        return;
    }
    
    // Then try online compilation
    try {
        const result = await compiler.compile(code);
        outputElement.textContent = compiler.formatOutput(result);
        compilationSuccessful = compiler.isSuccessful(result);
        
        if (compilationSuccessful) {
            outputElement.style.color = '#10b981';
        } else {
            outputElement.style.color = '#ef4444';
        }
    } catch (error) {
        outputElement.textContent = 'Error: ' + error.message;
        outputElement.style.color = '#ef4444';
        compilationSuccessful = false;
    }
});

document.getElementById('clearOutputBtn').addEventListener('click', () => {
    document.getElementById('output').textContent = '';
});

document.getElementById('submitBtn').addEventListener('click', () => {
    if (confirm('Are you sure you want to submit? You cannot change your code after submission.')) {
        submitRound();
    }
});

async function submitRound() {
    clearInterval(timerInterval);
    antiCheat.setRoundActive(false);
    
    // Calculate score based on compilation success and bugs fixed
    let score = 0;
    
    if (compilationSuccessful) {
        // Full marks for successful compilation and execution
        score = 50;
    } else {
        // Partial marks based on code changes and effort
        const codeChanges = calculateCodeChanges();
        const timeSpent = 1200 - timeLeft; // Time spent in seconds
        
        // Award points for effort: up to 25 points
        const effortScore = Math.min(25, Math.floor(codeChanges * 3));
        
        // Bonus for time spent (up to 5 points)
        const timeBonus = Math.min(5, Math.floor(timeSpent / 120)); // 1 point per 2 minutes
        
        score = effortScore + timeBonus;
    }
    
    // Update database
    const studentRef = ref(database, `students/${studentId}`);
    const snapshot = await get(studentRef);
    const studentData = snapshot.val();
    
    await update(studentRef, {
        round3Score: score,
        round3Completed: true,
        totalScore: studentData.round1Score + studentData.round2Score + score,
        round3Code: document.getElementById('codeEditor').value,
        round3CompilationSuccess: compilationSuccessful
    });
    
    let message = `Round 3 Completed!\n\n`;
    message += `Your Score: ${score}/50\n\n`;
    
    if (compilationSuccessful) {
        message += `[CONGRATULATIONS] Excellent! Your code compiled and ran successfully!`;
    } else {
        message += `[INFO] Your code didn't compile successfully.\nYou received partial credit for your effort.`;
    }
    
    alert(message);
    window.location.href = 'student-dashboard.html';
}

function calculateCodeChanges() {
    const originalCode = buggyCode;
    const currentCode = document.getElementById('codeEditor').value;
    
    const originalLines = originalCode.split('\n');
    const currentLines = currentCode.split('\n');
    
    let changes = 0;
    const maxLines = Math.max(originalLines.length, currentLines.length);
    
    for (let i = 0; i < maxLines; i++) {
        if (originalLines[i] !== currentLines[i]) {
            changes++;
        }
    }
    
    return Math.min(changes, 10); // Max 10 meaningful changes counted
}

// Fullscreen handling - SIMPLIFIED (No fullscreen required)
document.getElementById('enterFullscreenBtn').addEventListener('click', async () => {
    console.log('Start button clicked');
    
    // Hide prompt and show content immediately
    document.getElementById('fullscreenPrompt').style.display = 'none';
    document.getElementById('roundContent').style.display = 'block';
    
    // Try fullscreen but don't block if it fails
    try {
        await document.documentElement.requestFullscreen();
        console.log('Fullscreen activated');
    } catch (error) {
        console.log('Fullscreen not available, continuing anyway');
    }
    
    // Load buggy code and start timer
    await loadBuggyCode();
    startTimer();
    
    console.log('Round 3 started');
});
