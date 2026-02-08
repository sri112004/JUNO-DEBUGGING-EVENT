import { database } from './firebase-config.js';
import { ref, update, get } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js';

const studentId = sessionStorage.getItem('studentId');
let errorData = {};
let timeLeft = 600; // 10 minutes
let timerInterval;

console.log('Round 2 script loaded');
console.log('Student ID:', studentId);

// Load error spotting data
async function loadErrorData() {
    console.log('Loading error data...');
    try {
        const response = await fetch('data/error-spotting.json');
        if (!response.ok) {
            throw new Error('Failed to fetch error data');
        }
        errorData = await response.json();
        console.log('Error data loaded');
        displayCode();
    } catch (error) {
        console.error('Error loading data:', error);
        alert('ERROR: Failed to load error data. Please refresh the page.\n\n' + error.message);
    }
}

function displayCode() {
    console.log('Displaying code');
    displayLanguageCode('java', errorData.java);
    displayLanguageCode('python', errorData.python);
    updateSelectedCount();
}

function displayLanguageCode(lang, codeData) {
    const container = document.getElementById(`${lang}Code`);
    if (!container) {
        console.error(`Container for ${lang} not found!`);
        return;
    }
    
    container.innerHTML = codeData.lines.map((line, index) => `
        <div class="code-line" data-lang="${lang}" data-index="${index}" onclick="window.toggleLine(this)">
            <input type="checkbox" class="error-checkbox" id="${lang}-${index}" onclick="event.stopPropagation(); window.updateSelectedCount();">
            <span class="line-number">${index + 1}</span>
            <label for="${lang}-${index}">${line}</label>
        </div>
    `).join('');
}

// Make functions global
window.toggleLine = function(lineDiv) {
    const checkbox = lineDiv.querySelector('input[type="checkbox"]');
    checkbox.checked = !checkbox.checked;
    updateLineSelection(lineDiv, checkbox.checked);
    updateSelectedCount();
};

function updateLineSelection(lineDiv, isSelected) {
    if (isSelected) {
        lineDiv.classList.add('selected');
    } else {
        lineDiv.classList.remove('selected');
    }
}

window.updateSelectedCount = function() {
    const selectedCount = document.querySelectorAll('.error-checkbox:checked').length;
    const countElement = document.getElementById('selectedCount');
    if (countElement) {
        countElement.textContent = selectedCount;
    }
};

function startTimer() {
    console.log('Timer started');
    timerInterval = setInterval(() => {
        timeLeft--;
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        const timerElement = document.getElementById('timer');
        if (timerElement) {
            timerElement.textContent = 
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
        
        if (timeLeft <= 0) {
            submitRound();
        }
    }, 1000);
}

// Submit button
const submitBtn = document.getElementById('submitBtn');
if (submitBtn) {
    submitBtn.addEventListener('click', () => {
        console.log('Submit button clicked');
        const allCheckboxes = document.querySelectorAll('.error-checkbox:checked');
        const totalSelected = allCheckboxes.length;
        
        if (totalSelected === 0) {
            alert('WARNING: You haven\'t selected any error lines!\n\nPlease check the boxes next to lines you think have errors.');
            return;
        }
        
        if (confirm(`You selected ${totalSelected} line(s).\n\nAre you sure you want to submit?`)) {
            submitRound();
        }
    });
}

async function submitRound() {
    console.log('Submitting round...');
    clearInterval(timerInterval);
    
    const allCheckboxes = document.querySelectorAll('.error-checkbox');
    const totalErrorsInQuiz = errorData.java.errorLines.length + errorData.python.errorLines.length;
    const pointsPerError = 30 / totalErrorsInQuiz;
    
    let score = 0;
    let correctJava = 0;
    let wrongJava = 0;
    let correctPython = 0;
    let wrongPython = 0;
    
    console.log('Total errors:', totalErrorsInQuiz);
    console.log('Points per error:', pointsPerError);
    
    allCheckboxes.forEach(checkbox => {
        if (checkbox.checked) {
            const lineDiv = checkbox.closest('.code-line');
            const lang = lineDiv.getAttribute('data-lang');
            const index = parseInt(lineDiv.getAttribute('data-index'));
            
            if (lang === 'java') {
                if (errorData.java.errorLines.includes(index)) {
                    score += pointsPerError;
                    correctJava++;
                } else {
                    wrongJava++;
                }
            } else if (lang === 'python') {
                if (errorData.python.errorLines.includes(index)) {
                    score += pointsPerError;
                    correctPython++;
                } else {
                    wrongPython++;
                }
            }
        }
    });
    
    score = Math.round(score * 100) / 100;
    const totalCorrect = correctJava + correctPython;
    const totalWrong = wrongJava + wrongPython;
    
    console.log('Correct:', totalCorrect);
    console.log('Wrong:', totalWrong);
    console.log('Score:', score);
    
    try {
        const studentRef = ref(database, `students/${studentId}`);
        const snapshot = await get(studentRef);
        const studentData = snapshot.val();
        
        await update(studentRef, {
            round2Score: score,
            round2Completed: true,
            round2CorrectErrors: totalCorrect,
            totalScore: (studentData.round1Score || 0) + score + (studentData.round3Score || 0)
        });
        
        let message = `Round 2 Completed!\n\n`;
        message += `SUCCESS: Correct Errors Found: ${totalCorrect}/${totalErrorsInQuiz}\n`;
        message += `INFO: Wrong Selections: ${totalWrong}\n\n`;
        message += `Your Score: ${score}/30 points\n\n`;
        
        if (totalCorrect >= 3) {
            message += `CONGRATULATIONS: Round 3 Unlocked!\nYou found ${totalCorrect} errors correctly!`;
        } else {
            message += `WARNING: Need to find at least 3 errors correctly to unlock Round 3\n(You found ${totalCorrect}/3)`;
        }
        
        alert(message);
        window.location.href = 'student-dashboard.html';
    } catch (error) {
        console.error('Error submitting round:', error);
        alert('ERROR: Failed to submit. Please try again.\n\n' + error.message);
    }
}

// Start button
const enterFullscreenBtn = document.getElementById('enterFullscreenBtn');
if (enterFullscreenBtn) {
    console.log('Start button found, adding listener');
    enterFullscreenBtn.addEventListener('click', async () => {
        console.log('Start button clicked!');
        
        const prompt = document.getElementById('fullscreenPrompt');
        if (prompt) {
            prompt.style.display = 'none';
            console.log('Prompt hidden');
        }
        
        const content = document.getElementById('roundContent');
        if (content) {
            content.style.display = 'block';
            console.log('Content shown');
        }
        
        try {
            await document.documentElement.requestFullscreen();
            console.log('Fullscreen activated');
        } catch (error) {
            console.log('Fullscreen not available:', error.message);
        }
        
        await loadErrorData();
        startTimer();
        
        console.log('Round 2 started successfully!');
    });
} else {
    console.error('Start button not found!');
}

console.log('Round 2 script initialization complete');
