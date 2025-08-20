// Game state variables
let currentUser = null;
let currentLevel = 'basic';
let currentQuestion = 0;
let questions = [];
let userAnswers = [];
let gameMode = null; // 'level' or 'timeattack'
let timeLeft = 60;
let timerInterval = null;
let questionsAnswered = 0;

// User data storage (in-memory for this demo)
let users = {};

// Sample questions database
const questionDatabase = {
    basic: [
        {
            question: "What is the plural form of 'child'?",
            options: ["childs", "children", "childes", "child"],
            correct: 1
        },
        {
            question: "Which word means 'very big'?",
            options: ["small", "tiny", "huge", "little"],
            correct: 2
        },
        {
            question: "What is the past tense of 'go'?",
            options: ["goed", "went", "gone", "going"],
            correct: 1
        },
        {
            question: "Which article goes before 'apple'?",
            options: ["a", "an", "the", "no article"],
            correct: 1
        },
        {
            question: "What does 'hello' mean?",
            options: ["goodbye", "greeting", "thank you", "please"],
            correct: 1
        }
    ],
    intermediate: [
        {
            question: "Which sentence is correct?",
            options: [
                "I have been working here since 2020",
                "I am working here since 2020", 
                "I work here since 2020",
                "I worked here since 2020"
            ],
            correct: 0
        },
        {
            question: "What is the meaning of 'break a leg'?",
            options: ["hurt yourself", "good luck", "run fast", "sit down"],
            correct: 1
        },
        {
            question: "Which preposition is correct: 'I'm interested ___ music'?",
            options: ["on", "at", "in", "for"],
            correct: 2
        },
        {
            question: "What's the comparative form of 'good'?",
            options: ["gooder", "more good", "better", "best"],
            correct: 2
        },
        {
            question: "Which modal verb expresses obligation?",
            options: ["can", "might", "must", "could"],
            correct: 2
        }
    ],
    advanced: [
        {
            question: "Which sentence uses subjunctive mood correctly?",
            options: [
                "If I was rich, I would travel",
                "If I were rich, I would travel",
                "If I am rich, I would travel",
                "If I will be rich, I would travel"
            ],
            correct: 1
        },
        {
            question: "What does 'ubiquitous' mean?",
            options: ["rare", "everywhere", "ancient", "mysterious"],
            correct: 1
        },
        {
            question: "Which is an example of metonymy?",
            options: [
                "The pen is mightier than the sword",
                "Time flies",
                "It's raining cats and dogs",
                "The White House announced"
            ],
            correct: 3
        },
        {
            question: "What's the difference between 'affect' and 'effect'?",
            options: [
                "No difference",
                "Affect is a noun, effect is a verb",
                "Affect is a verb, effect is a noun",
                "They mean opposite things"
            ],
            correct: 2
        },
        {
            question: "Which sentence shows correct parallel structure?",
            options: [
                "I like hiking, swimming, and to read",
                "I like hiking, swimming, and reading",
                "I like to hike, swim, and reading",
                "I like hike, swimming, and to read"
            ],
            correct: 1
        }
    ]
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    showMainMenu();
});

function initializeEventListeners() {
    // Menu buttons
    document.getElementById('play-btn').addEventListener('click', showGameModeSelection);
    document.getElementById('register-btn').addEventListener('click', showRegisterForm);
    document.getElementById('login-btn').addEventListener('click', showLoginForm);
    document.getElementById('logout-btn').addEventListener('click', logout);

    // Game mode buttons
    document.getElementById('level-mode-btn').addEventListener('click', () => selectGameMode('level'));
    document.getElementById('timeattack-mode-btn').addEventListener('click', () => selectGameMode('timeattack'));
    document.getElementById('back-to-main-menu').addEventListener('click', showMainMenu);

    // Category buttons
    document.getElementById('general-category-btn').addEventListener('click', () => startQuiz('general'));
    document.getElementById('sports-category-btn').addEventListener('click', () => startQuiz('sports'));
    document.getElementById('history-category-btn').addEventListener('click', () => startQuiz('history'));
    document.getElementById('science-category-btn').addEventListener('click', () => startQuiz('science'));
    document.getElementById('random-category-btn').addEventListener('click', () => startQuiz('random'));
    document.getElementById('back-to-gamemode').addEventListener('click', showGameModeSelection);

    // Auth form buttons
    document.getElementById('back-to-menu').addEventListener('click', showMainMenu);
    document.getElementById('back-to-menu-login').addEventListener('click', showMainMenu);

    // Quiz control buttons
    document.getElementById('prev-btn').addEventListener('click', previousQuestion);
    document.getElementById('next-btn').addEventListener('click', nextQuestion);
    document.getElementById('submit-btn').addEventListener('click', submitQuiz);

    // Results buttons
    document.getElementById('play-again-btn').addEventListener('click', showGameModeSelection);
    document.getElementById('menu-btn-results').addEventListener('click', showMainMenu);

    // Form submissions
    document.getElementById('register-form').addEventListener('submit', handleRegister);
    document.getElementById('login-form').addEventListener('submit', handleLogin);
}

function showMainMenu() {
    hideAllSections();
    document.getElementById('menu-section').classList.remove('hidden');
    
    if (currentUser) {
        document.getElementById('user-info').classList.remove('hidden');
        document.getElementById('current-user').textContent = currentUser;
        document.getElementById('logout-btn').classList.remove('hidden');
        document.getElementById('register-btn').classList.add('hidden');
        document.getElementById('login-btn').classList.add('hidden');
    } else {
        document.getElementById('user-info').classList.add('hidden');
        document.getElementById('logout-btn').classList.add('hidden');
        document.getElementById('register-btn').classList.remove('hidden');
        document.getElementById('login-btn').classList.remove('hidden');
    }
}

function showGameModeSelection() {
    hideAllSections();
    document.getElementById('gamemode-section').classList.remove('hidden');
}

function showRegisterForm() {
    hideAllSections();
    document.getElementById('register-section').classList.remove('hidden');
    document.getElementById('register-message').innerHTML = '';
}

function showLoginForm() {
    hideAllSections();
    document.getElementById('login-section').classList.remove('hidden');
    document.getElementById('login-message').innerHTML = '';
}

function selectGameMode(mode) {
    gameMode = mode;
    hideAllSections();
    document.getElementById('category-section').classList.remove('hidden');
}

function hideAllSections() {
    const sections = [
        'menu-section', 'gamemode-section', 'register-section', 
        'login-section', 'category-section', 'quiz-section', 'results-section'
    ];
    sections.forEach(section => {
        document.getElementById(section).classList.add('hidden');
    });
}

function handleRegister(e) {
    e.preventDefault();
    const username = document.getElementById('reg-username').value.trim();
    const password = document.getElementById('reg-password').value;
    const messageDiv = document.getElementById('register-message');

    if (users[username]) {
        messageDiv.innerHTML = '<div class="error-message">Username already exists!</div>';
        return;
    }

    if (username.length < 3) {
        messageDiv.innerHTML = '<div class="error-message">Username must be at least 3 characters!</div>';
        return;
    }

    if (password.length < 4) {
        messageDiv.innerHTML = '<div class="error-message">Password must be at least 4 characters!</div>';
        return;
    }

    users[username] = {
        password: password,
        level: 'basic',
        progress: 0,
        scores: []
    };

    messageDiv.innerHTML = '<div class="success-message">Account created successfully! You can now login.</div>';
    
    setTimeout(() => {
        showLoginForm();
    }, 1500);
}

function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;
    const messageDiv = document.getElementById('login-message');

    if (!users[username] || users[username].password !== password) {
        messageDiv.innerHTML = '<div class="error-message">Invalid username or password!</div>';
        return;
    }

    currentUser = username;
    messageDiv.innerHTML = '<div class="success-message">Login successful!</div>';
    
    setTimeout(() => {
        showMainMenu();
    }, 1000);
}

function logout() {
    currentUser = null;
    showMainMenu();
}

function startQuiz(category) {
    hideAllSections();
    document.getElementById('quiz-section').classList.remove('hidden');
    
    currentQuestion = 0;
    userAnswers = [];
    questionsAnswered = 0;
    
    if (gameMode === 'level') {
        setupLevelMode();
    } else {
        setupTimeAttackMode();
    }
    
    generateQuestions(category);
    displayQuestion();
}

function setupLevelMode() {
    document.getElementById('level-indicator').classList.remove('hidden');
    document.getElementById('timer-container').classList.add('hidden');
    updateLevelIndicator();
}

function setupTimeAttackMode() {
    document.getElementById('level-indicator').classList.add('hidden');
    document.getElementById('timer-container').classList.remove('hidden');
    timeLeft = 60;
    startTimer();
}

function generateQuestions(category) {
    questions = [];
    
    if (gameMode === 'level') {
        // Level mode: 10 basic, 20 intermediate, 20 advanced
        questions = [
            ...getRandomQuestions(questionDatabase.basic, 10),
            ...getRandomQuestions(questionDatabase.intermediate, 20),
            ...getRandomQuestions(questionDatabase.advanced, 20)
        ];
    } else {
        // Time attack: mix of all levels
        const allQuestions = [
            ...questionDatabase.basic,
            ...questionDatabase.intermediate,
            ...questionDatabase.advanced
        ];
        questions = shuffleArray([...allQuestions]);
    }
}

function getRandomQuestions(questionArray, count) {
    const shuffled = shuffleArray([...questionArray]);
    const repeated = [];
    
    for (let i = 0; i < count; i++) {
        repeated.push(shuffled[i % shuffled.length]);
    }
    
    return repeated;
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function displayQuestion() {
    if (currentQuestion >= questions.length && gameMode === 'level') {
        endQuiz();
        return;
    }
    
    if (gameMode === 'timeattack' && currentQuestion >= questions.length) {
        currentQuestion = 0; // Loop back to beginning
    }
    
    const question = questions[currentQuestion];
    document.getElementById('question-text').textContent = question.question;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.innerHTML = `<span>${option}</span>`;
        optionElement.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionElement);
    });
    
    updateQuestionCounter();
    updateProgressBar();
    updateNavigationButtons();
    
    // Clear previous selection
    const selectedOption = document.querySelector('.option.selected');
    if (selectedOption) {
        selectedOption.classList.remove('selected');
    }
    
    // Restore previous selection if exists
    if (userAnswers[currentQuestion] !== undefined) {
        const options = document.querySelectorAll('.option');
        options[userAnswers[currentQuestion]].classList.add('selected');
    }
}

function selectOption(index) {
    // Remove previous selection
    document.querySelectorAll('.option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Add selection to clicked option
    document.querySelectorAll('.option')[index].classList.add('selected');
    
    userAnswers[currentQuestion] = index;
    
    if (gameMode === 'timeattack') {
        questionsAnswered++;
        setTimeout(() => {
            nextQuestion();
        }, 500);
    } else {
        updateNavigationButtons();
    }
}

function updateQuestionCounter() {
    const counter = document.getElementById('question-counter');
    if (gameMode === 'level') {
        counter.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
    } else {
        counter.textContent = `Questions Answered: ${questionsAnswered}`;
    }
}

function updateProgressBar() {
    const progressFill = document.getElementById('progress-fill');
    if (gameMode === 'level') {
        const progress = ((currentQuestion + 1) / questions.length) * 100;
        progressFill.style.width = `${progress}%`;
    } else {
        const progress = ((60 - timeLeft) / 60) * 100;
        progressFill.style.width = `${progress}%`;
    }
}

function updateLevelIndicator() {
    const badges = document.querySelectorAll('.level-badge');
    badges.forEach(badge => badge.classList.remove('active'));
    
    if (currentQuestion < 10) {
        document.getElementById('basic-badge').classList.add('active');
        currentLevel = 'basic';
    } else if (currentQuestion < 30) {
        document.getElementById('intermediate-badge').classList.add('active');
        currentLevel = 'intermediate';
    } else {
        document.getElementById('advanced-badge').classList.add('active');
        currentLevel = 'advanced';
    }
    
    // Update progress within current level
    const levelProgress = document.getElementById('level-progress-fill');
    let progress = 0;
    
    if (currentQuestion < 10) {
        progress = (currentQuestion / 10) * 100;
    } else if (currentQuestion < 30) {
        progress = ((currentQuestion - 10) / 20) * 100;
    } else {
        progress = ((currentQuestion - 30) / 20) * 100;
    }
    
    levelProgress.style.width = `${progress}%`;
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    
    if (gameMode === 'level') {
        prevBtn.disabled = currentQuestion === 0;
        
        if (currentQuestion === questions.length - 1) {
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'inline-block';
        } else {
            nextBtn.style.display = 'inline-block';
            submitBtn.style.display = 'none';
            nextBtn.disabled = userAnswers[currentQuestion] === undefined;
        }
    } else {
        prevBtn.style.display = 'none';
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'none';
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
        if (gameMode === 'level') {
            updateLevelIndicator();
        }
    }
}

function nextQuestion() {
    if (gameMode === 'timeattack' || currentQuestion < questions.length - 1) {
        currentQuestion++;
        if (gameMode === 'timeattack' && currentQuestion >= questions.length) {
            currentQuestion = 0;
        }
        displayQuestion();
        if (gameMode === 'level') {
            updateLevelIndicator();
        }
    }
}

function startTimer() {
    const timerElement = document.getElementById('timer');
    timerInterval = setInterval(() => {
        timeLeft--;
        timerElement.textContent = timeLeft;
        
        if (timeLeft <= 10) {
            timerElement.classList.add('warning');
        }
        
        if (timeLeft <= 0) {
            endQuiz();
        }
        
        updateProgressBar();
    }, 1000);
}

function submitQuiz() {
    endQuiz();
}

function endQuiz() {
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    hideAllSections();
    document.getElementById('results-section').classList.remove('hidden');
    
    calculateAndDisplayResults();
}

function calculateAndDisplayResults() {
    let correctAnswers = 0;
    
    if (gameMode === 'level') {
        for (let i = 0; i < questions.length; i++) {
            if (userAnswers[i] === questions[i].correct) {
                correctAnswers++;
            }
        }
        
        document.getElementById('final-score').textContent = `${correctAnswers}/${questions.length}`;
        
        const percentage = (correctAnswers / questions.length) * 100;
        const messageElement = document.getElementById('results-message');
        const winnerLoserElement = document.getElementById('winner-loser-message');
        
        if (correctAnswers >= 40) {
            messageElement.textContent = `Excellent! You scored ${percentage.toFixed(1)}%`;
            winnerLoserElement.innerHTML = '<div class="winner-message">🎉 Congratulations! You are an English Master! 🏆</div>';
        } else {
            messageElement.textContent = `You scored ${percentage.toFixed(1)}%. Keep practicing!`;
            winnerLoserElement.innerHTML = '<div class="loser-message">📚 Don\'t give up! Practice makes perfect! 💪</div>';
        }
        
    } else {
        document.getElementById('final-score').textContent = questionsAnswered;
        document.getElementById('results-message').textContent = `You answered ${questionsAnswered} questions in 60 seconds!`;
        
        const winnerLoserElement = document.getElementById('winner-loser-message');
        if (questionsAnswered >= 20) {
            winnerLoserElement.innerHTML = '<div class="winner-message">🚀 Amazing speed! You\'re a quick thinker! ⚡</div>';
        } else {
            winnerLoserElement.innerHTML = '<div class="loser-message">⏱️ Practice your speed! You can do better next time! 🎯</div>';
        }
    }
    
    // Save score if user is logged in
    if (currentUser && users[currentUser]) {
        users[currentUser].scores.push({
            mode: gameMode,
            score: gameMode === 'level' ? correctAnswers : questionsAnswered,
            total: gameMode === 'level' ? questions.length : 'N/A',
            date: new Date().toLocaleDateString()
        });
    }
}