import { database } from './firebase-config.js';
import { ref, update, get } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js';

const studentId = sessionStorage.getItem('studentId');
let questions = [];
let currentQuestion = 0;
let answers = {};
let timeLeft = 900; // 15 minutes
let timerInterval;

console.log('Round 1 script loaded');
console.log('Student ID:', studentId);

// Load questions
async function loadQuestions() {
    console.log('Loading questions...');
    try {
        const response = await fetch('data/mcq-questions.json');
        if (!response.ok) {
            throw new Error('Failed to fetch questions');
        }
        questions = await response.json();
        console.log('Questions loaded:', questions.length);
        displayQuestion();
        updateAnsweredCount();
    } catch (error) {
        console.error('Error loading questions:', error);
        alert('ERROR: Failed to load questions. Please refresh the page.\n\n' + error.message);
    }
}

function displayQuestion() {
    console.log('Displaying question', currentQuestion + 1);
    const question = questions[currentQuestion];
    const container = document.getElementById('questionContainer');
    
    if (!container) {
        console.error('Question container not found!');
        return;
    }
    
    container.innerHTML = `
        <div class="question-text">${question.question}</div>
        <div class="options">
            ${question.options.map((option, index) => `
                <div class="option ${answers[currentQuestion] === index ? 'selected' : ''}" 
                     data-index="${index}"
                     onclick="window.selectOption(${index})">
                    <div class="option-letter">${String.fromCharCode(65 + index)}</div>
                    <div class="option-text">${option}</div>
                </div>
            `).join('')}
        </div>
    `;
    
    // Update UI
    const questionNumber = document.getElementById('questionNumber');
    const questionBadge = document.getElementById('questionBadge');
    
    if (questionNumber) questionNumber.textContent = `${currentQuestion + 1} / ${questions.length}`;
    if (questionBadge) questionBadge.textContent = `Q${currentQuestion + 1}`;
    
    updateProgress();
    updateNavigationButtons();
}

// Make selectOption global so onclick can access it
window.selectOption = function(optionIndex) {
    console.log('Option selected:', optionIndex);
    answers[currentQuestion] = optionIndex;
    displayQuestion();
    updateAnsweredCount();
};

function updateAnsweredCount() {
    const answeredCount = Object.keys(answers).length;
    const countElement = document.getElementById('answeredCount');
    if (countElement) {
        countElement.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${answeredCount}/${questions.length} Answered</span>
        `;
    }
}

function updateProgress() {
    const answeredCount = Object.keys(answers).length;
    const progress = (answeredCount / questions.length) * 100;
    const progressBar = document.getElementById('progress');
    if (progressBar) {
        progressBar.style.width = progress + '%';
    }
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (prevBtn) {
        if (currentQuestion === 0) {
            prevBtn.disabled = true;
            prevBtn.style.opacity = '0.5';
        } else {
            prevBtn.disabled = false;
            prevBtn.style.opacity = '1';
        }
    }
    
    if (nextBtn) {
        if (currentQuestion === questions.length - 1) {
            nextBtn.disabled = true;
            nextBtn.style.opacity = '0.5';
        } else {
            nextBtn.disabled = false;
            nextBtn.style.opacity = '1';
        }
    }
}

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
        
        if (timeLeft === 300) {
            alert('WARNING: Only 5 minutes remaining!');
        }
        
        if (timeLeft === 60) {
            alert('WARNING: Only 1 minute remaining!');
        }
        
        if (timeLeft <= 0) {
            alert('TIME UP: Time has expired. Submitting your answers...');
            submitRound();
        }
    }, 1000);
}

// Navigation buttons
const prevBtn = document.getElementById('prevBtn');
if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        console.log('Previous button clicked');
        if (currentQuestion > 0) {
            currentQuestion--;
            displayQuestion();
        }
    });
}

const nextBtn = document.getElementById('nextBtn');
if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        console.log('Next button clicked');
        if (currentQuestion < questions.length - 1) {
            currentQuestion++;
            displayQuestion();
        }
    });
}

// Submit button
const submitBtn = document.getElementById('submitBtn');
if (submitBtn) {
    submitBtn.addEventListener('click', () => {
        console.log('Submit button clicked');
        const answeredCount = Object.keys(answers).length;
        const unanswered = questions.length - answeredCount;
        
        let confirmMessage = `You have answered ${answeredCount} out of ${questions.length} questions.\n\n`;
        
        if (unanswered > 0) {
            confirmMessage += `${unanswered} question(s) are unanswered and will be marked as incorrect.\n\n`;
        }
        
        confirmMessage += 'Are you sure you want to submit?';
        
        if (confirm(confirmMessage)) {
            submitRound();
        }
    });
}

async function submitRound() {
    console.log('Submitting round...');
    clearInterval(timerInterval);
    
    // Calculate score
    let correctAnswers = 0;
    const totalMarks = 20;
    const marksPerQuestion = totalMarks / questions.length;
    
    questions.forEach((question, index) => {
        if (answers[index] !== undefined && answers[index] === question.correctAnswer) {
            correctAnswers++;
        }
    });
    
    const score = Math.round(correctAnswers * marksPerQuestion * 100) / 100;
    
    console.log('Correct answers:', correctAnswers);
    console.log('Score:', score);
    
    try {
        // Update database
        const studentRef = ref(database, `students/${studentId}`);
        const snapshot = await get(studentRef);
        const studentData = snapshot.val();
        
        await update(studentRef, {
            round1Score: score,
            round1Completed: true,
            round1CorrectAnswers: correctAnswers,
            totalScore: score + (studentData.round2Score || 0) + (studentData.round3Score || 0)
        });
        
        let resultMessage = `Round 1 Completed!\n\n`;
        resultMessage += `Correct Answers: ${correctAnswers}/${questions.length}\n`;
        resultMessage += `Your Score: ${score}/20\n\n`;
        
        if (score >= 10) {
            resultMessage += `SUCCESS: Round 2 Unlocked!\nGreat job!`;
        } else {
            resultMessage += `INFO: You need 10+ points to unlock Round 2.\nYou scored ${score} points.`;
        }
        
        alert(resultMessage);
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
        
        // Hide prompt
        const prompt = document.getElementById('fullscreenPrompt');
        if (prompt) {
            prompt.style.display = 'none';
            console.log('Prompt hidden');
        }
        
        // Show content
        const content = document.getElementById('roundContent');
        if (content) {
            content.style.display = 'block';
            console.log('Content shown');
        }
        
        // Try fullscreen (optional)
        try {
            await document.documentElement.requestFullscreen();
            console.log('Fullscreen activated');
        } catch (error) {
            console.log('Fullscreen not available:', error.message);
        }
        
        // Load questions and start
        await loadQuestions();
        startTimer();
        
        console.log('Round 1 started successfully!');
    });
} else {
    console.error('Start button not found!');
}

console.log('Round 1 script initialization complete');
