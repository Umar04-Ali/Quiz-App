const questions = [
    {
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        correct: 1 // Index of correct option (0-based)
    },
    {
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        correct: 2
    },
    {
        question: "What is H2O?",
        options: ["Oxygen", "Water", "Carbon Dioxide", "Helium"],
        correct: 1
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        options: ["Shakespeare", "Dickens", "Tolkien", "Austen"],
        correct: 0
    },
    {
        question: "What is the square root of 16?",
        options: ["2", "3", "4", "5"],
        correct: 2
    }
];

let currentQuestionIndex = 0;
let score = 0;
let timerInterval;
let remainingTime = 60; // Total time in seconds
let answers = []; // To store user's answers for review

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const timerEl = document.getElementById('timer');
const progressEl = document.getElementById('progress');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const scoreEl = document.getElementById('score');
const reviewEl = document.getElementById('review');
const playerNameInput = document.getElementById('player-name');
const saveScoreBtn = document.getElementById('save-score-btn');
const highScoresEl = document.getElementById('high-scores');
const restartBtn = document.getElementById('restart-btn');

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', loadNextQuestion);
saveScoreBtn.addEventListener('click', saveHighScore);
restartBtn.addEventListener('click', resetQuiz);

function startQuiz() {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    currentQuestionIndex = 0;
    score = 0;
    answers = [];
    loadQuestion();
    startTimer();
}

function loadQuestion() {
    const q = questions[currentQuestionIndex];
    questionEl.textContent = q.question;
    optionsEl.innerHTML = '';
    q.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.textContent = option;
        btn.onclick = () => handleAnswer(index);
        optionsEl.appendChild(btn);
    });
    progressEl.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    nextBtn.classList.add('hidden');
}

function handleAnswer(selectedIndex) {
    const q = questions[currentQuestionIndex];
    const isCorrect = selectedIndex === q.correct;
    if (isCorrect) score++;
    answers.push({ question: q.question, selected: selectedIndex, correct: q.correct });

    // Highlight immediately
    const buttons = optionsEl.querySelectorAll('.option-btn');
    buttons.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === q.correct) {
            btn.classList.add('correct');
        } else if (idx === selectedIndex) {
            btn.classList.add('wrong');
        }
    });

    if (currentQuestionIndex < questions.length - 1) {
        nextBtn.classList.remove('hidden');
    } else {
        endQuiz();
    }
}

function loadNextQuestion() {
    currentQuestionIndex++;
    loadQuestion();
}

function startTimer() {
    timerEl.textContent = `Time left: ${remainingTime}s`;
    timerInterval = setInterval(() => {
        remainingTime--;
        timerEl.textContent = `Time left: ${remainingTime}s`;
        if (remainingTime <= 0) {
            endQuiz();
        }
    }, 1000);
}

function endQuiz() {
    clearInterval(timerInterval);
    quizScreen.classList.add('hidden');
    resultsScreen.classList.remove('hidden');
    scoreEl.textContent = `${score} out of ${questions.length}`;
    
    // Show review with highlights
    reviewEl.innerHTML = '<h3>Answer Review</h3>';
    answers.forEach(a => {
        const div = document.createElement('div');
        div.innerHTML = `<p>${a.question}</p><p>Your answer: ${questions.find(q => q.question === a.question).options[a.selected]} (${a.selected === a.correct ? 'Correct' : 'Wrong'})</p>`;
        div.classList.add(a.selected === a.correct ? 'correct' : 'wrong');
        reviewEl.appendChild(div);
    });

    loadHighScores();
}

function saveHighScore() {
    const name = playerNameInput.value.trim();
    if (!name) return alert('Enter your name!');
    
    let highScores = JSON.parse(localStorage.getItem('highScores')) || [];
    highScores.push({ name, score });
    highScores.sort((a, b) => b.score - a.score);
    highScores = highScores.slice(0, 5); // Top 5
    localStorage.setItem('highScores', JSON.stringify(highScores));
    
    loadHighScores();
    playerNameInput.value = '';
}

function loadHighScores() {
    const highScores = JSON.parse(localStorage.getItem('highScores')) || [];
    highScoresEl.innerHTML = '';
    highScores.forEach(hs => {
        const li = document.createElement('li');
        li.textContent = `${hs.name}: ${hs.score}`;
        highScoresEl.appendChild(li);
    });
}

function resetQuiz() {
    resultsScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
    remainingTime = 60;
}