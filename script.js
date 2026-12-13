
"use strict";

/* ==========================================
   QUIZ APP — CONFIGURATION
========================================== */

const QUESTIONS_PER_QUIZ = 10;
const QUESTION_TIME = 15;

const USED_QUESTIONS_KEY = "quizUsedQuestionIds";
const BEST_SCORE_KEY = "quizBestScore";


/* ==========================================
   DOM ELEMENTS
========================================== */

// Screens
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

// Buttons
const startButton = document.getElementById("start-btn");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");

// Category selector
const categorySelect = document.getElementById("category-select");

// Question information
const currentQuestionElement =
    document.getElementById("current-question");

const totalQuestionsElement =
    document.getElementById("total-questions");

const questionCategory =
    document.getElementById("question-category");

const questionText =
    document.getElementById("question-text");

const optionsContainer =
    document.getElementById("options-container");

// Timer and progress
const timerElement = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");

// Feedback
const feedbackMessage =
    document.getElementById("feedback-message");

// Live score
const currentScoreElement =
    document.getElementById("current-score");

const liveCorrectElement =
    document.getElementById("live-correct");

const liveIncorrectElement =
    document.getElementById("live-incorrect");

// Result elements
const finalScoreElement =
    document.getElementById("final-score");

const finalTotalElement =
    document.getElementById("final-total");

const percentageElement =
    document.getElementById("percentage");

const correctCountElement =
    document.getElementById("correct-count");

const incorrectCountElement =
    document.getElementById("incorrect-count");

// Best score elements
const bestScoreElement =
    document.getElementById("best-score");

const resultBestScoreElement =
    document.getElementById("best-score-result");


/* ==========================================
   QUIZ STATE VARIABLES
========================================== */

let quizQuestions = [];

let currentQuestionIndex = 0;

let score = 0;
let correctAnswers = 0;
let incorrectAnswers = 0;

let timeLeft = QUESTION_TIME;

let timerInterval = null;

let answerLocked = false;


/* ==========================================
   LOCAL STORAGE FUNCTIONS
========================================== */

// Read saved data safely
function readStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);

        return value === null
            ? fallback
            : JSON.parse(value);

    } catch (error) {
        console.warn(
            "Local Storage read error:",
            error
        );

        return fallback;
    }
}


// Save data safely
function writeStorage(key, value) {
    try {
        localStorage.setItem(
            key,
            JSON.stringify(value)
        );

        return true;

    } catch (error) {
        console.warn(
            "Local Storage write error:",
            error
        );

        return false;
    }
}


/* ==========================================
   RANDOM QUESTION SHUFFLING
   Fisher-Yates Algorithm
========================================== */

function shuffleArray(array) {
    const shuffled = [...array];

    for (
        let i = shuffled.length - 1;
        i > 0;
        i--
    ) {
        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [
            shuffled[i],
            shuffled[j]
        ] = [
            shuffled[j],
            shuffled[i]
        ];
    }

    return shuffled;
}


/* ==========================================
   CATEGORY SELECTION
========================================== */

function getSelectedCategory() {
    const selectedValue =
        categorySelect?.value || "all";

    const normalizedValue = selectedValue
        .toLowerCase()
        .replace(/[^a-z]/g, "");

    if (
        normalizedValue === "all" ||
        normalizedValue === "allcategories"
    ) {
        return "All";
    }

    const categories = [
        "Computer Science",
        "Programming",
        "Science",
        "General Knowledge"
    ];

    return categories.find(category => {
        const normalizedCategory = category
            .toLowerCase()
            .replace(/[^a-z]/g, "");

        return normalizedCategory === normalizedValue;
    }) || "All";
}


/* ==========================================
   QUESTION BANK VALIDATION
========================================== */

function validateQuestionBank() {

    if (
        typeof questionBank === "undefined" ||
        !Array.isArray(questionBank) ||
        questionBank.length === 0
    ) {
        throw new Error(
            "Question bank is missing or empty. Check questions.js."
        );
    }

    const questionIds = new Set();

    for (const question of questionBank) {

        if (
            !question.id ||
            !question.category ||
            !question.question ||
            !Array.isArray(question.options) ||
            question.options.length !== 4 ||
            !Number.isInteger(question.answer) ||
            question.answer < 0 ||
            question.answer > 3
        ) {
            throw new Error(
                "Invalid question found: " +
                (question.id || "Unknown ID")
            );
        }

        if (questionIds.has(question.id)) {
            throw new Error(
                "Duplicate question ID: " + question.id
            );
        }

        questionIds.add(question.id);
    }

    return true;
}


/* ==========================================
   GET CATEGORY QUESTION BANK
========================================== */

function getCategoryQuestions(category) {

    if (category === "All") {
        return [...questionBank];
    }

    return questionBank.filter(question => {
        return question.category === category;
    });
}


/* ==========================================
   NO-REPEAT QUESTION SELECTION
========================================== */

function getRandomQuestions(category) {

    const eligibleQuestions =
        getCategoryQuestions(category);

    if (
        eligibleQuestions.length <
        QUESTIONS_PER_QUIZ
    ) {
        throw new Error(
            `${category} requires at least ${QUESTIONS_PER_QUIZ} questions.`
        );
    }

    // Separate history for each category
    const categoryKey = category
        .toLowerCase()
        .replace(/[^a-z]/g, "");

    const storageKey =
        `${USED_QUESTIONS_KEY}_${categoryKey}`;

    const allQuestionIds =
        eligibleQuestions.map(question => question.id);

    // Retrieve previously used IDs
    const storedIds = readStorage(
        storageKey,
        []
    );

    // Remove IDs that no longer exist in the bank
    const validUsedIds = Array.isArray(storedIds)
        ? storedIds.filter(id =>
            allQuestionIds.includes(id)
        )
        : [];

    const usedSet = new Set(validUsedIds);

    // Identify questions not used in this cycle
    const unseenQuestions =
        eligibleQuestions.filter(question => {
            return !usedSet.has(question.id);
        });

    let selectedQuestions = [];

    if (
        unseenQuestions.length >=
        QUESTIONS_PER_QUIZ
    ) {

        // Select 10 unseen questions
        selectedQuestions = shuffleArray(
            unseenQuestions
        ).slice(0, QUESTIONS_PER_QUIZ);

    } else {

        // Include every remaining unseen question
        const remainingUnseen =
            shuffleArray(unseenQuestions);

        // Calculate how many additional questions are needed
        const requiredQuestions =
            QUESTIONS_PER_QUIZ -
            remainingUnseen.length;

        // Select additional questions from previously used ones
        const previouslyUsedQuestions =
            eligibleQuestions.filter(question => {
                return usedSet.has(question.id);
            });

        const additionalQuestions =
            shuffleArray(previouslyUsedQuestions)
                .slice(0, requiredQuestions);

        selectedQuestions = [
            ...remainingUnseen,
            ...additionalQuestions
        ];
    }

    // Shuffle the final 10 questions
    selectedQuestions =
        shuffleArray(selectedQuestions);

    // Add selected questions to history
    selectedQuestions.forEach(question => {
        usedSet.add(question.id);
    });

    // Reset history after the complete bank has been used
    const updatedHistory =
        usedSet.size >= eligibleQuestions.length
            ? []
            : [...usedSet];

    writeStorage(
        storageKey,
        updatedHistory
    );

    return selectedQuestions;
}


/* ==========================================
   START QUIZ
========================================== */

function startQuiz() {

    try {

        // Validate all questions before starting
        validateQuestionBank();

        // Get selected category
        const selectedCategory =
            getSelectedCategory();

        // Generate a randomized question set
        quizQuestions =
            getRandomQuestions(selectedCategory);

        // Reset quiz state
        currentQuestionIndex = 0;

        score = 0;
        correctAnswers = 0;
        incorrectAnswers = 0;

        answerLocked = false;

        // Update interface
        updateLiveScore();

        totalQuestionsElement.textContent =
            quizQuestions.length;

        // Display quiz screen
        startScreen.style.display = "none";

        resultScreen.style.display = "none";

        quizScreen.style.display = "block";

        nextButton.style.display = "none";

        // Load first question
        loadQuestion();

    } catch (error) {

        console.error(
            "Quiz initialization failed:",
            error
        );

        alert(
            error.message ||
            "Unable to start the quiz. Please try again."
        );
    }
}


/* ==========================================
   LOAD QUESTION
========================================== */

function loadQuestion() {

    stopTimer();

    answerLocked = false;

    const question =
        quizQuestions[currentQuestionIndex];

    if (!question) {
        showResults();
        return;
    }

    // Update question counter
    currentQuestionElement.textContent =
        currentQuestionIndex + 1;

    totalQuestionsElement.textContent =
        quizQuestions.length;

    // Display category
    questionCategory.textContent =
        question.category;

    // Display question
    questionText.textContent =
        question.question;

    // Clear previous answer options
    optionsContainer.innerHTML = "";

    // Clear previous feedback
    feedbackMessage.textContent = "";

    feedbackMessage.className =
        "feedback-message";

    // Hide next button until answer is selected
    nextButton.style.display = "none";

    // Update progress bar
    const progress =
        (currentQuestionIndex /
            quizQuestions.length) * 100;

    progressBar.style.width =
        `${progress}%`;

    // Generate answer buttons
    question.options.forEach((option, index) => {

        const button =
            document.createElement("button");

        button.type = "button";

        button.className = "option-btn";

        button.textContent = option;

        button.addEventListener(
            "click",
            () => selectAnswer(index)
        );

        optionsContainer.appendChild(button);
    });

    // Start countdown
    startTimer();
}


/* ==========================================
   ANSWER VALIDATION
========================================== */

function selectAnswer(selectedIndex) {

    // Prevent multiple answer selections
    if (answerLocked) {
        return;
    }

    answerLocked = true;

    stopTimer();

    const question =
        quizQuestions[currentQuestionIndex];

    const optionButtons =
        optionsContainer.querySelectorAll("button");

    const correctIndex =
        question.answer;

    // Disable all options
    optionButtons.forEach(button => {
        button.disabled = true;
    });

    if (selectedIndex === correctIndex) {

        // Correct answer
        score++;

        correctAnswers++;

        optionButtons[selectedIndex]
            .classList.add("correct");

        feedbackMessage.textContent =
            "Correct answer! Well done.";

        feedbackMessage.classList.add(
            "correct-feedback"
        );

    } else {

        // Incorrect answer
        incorrectAnswers++;

        optionButtons[selectedIndex]
            .classList.add("incorrect");

        optionButtons[correctIndex]
            .classList.add("correct");

        feedbackMessage.textContent =
            `Incorrect! Correct answer: ${question.options[correctIndex]}`;

        feedbackMessage.classList.add(
            "incorrect-feedback"
        );
    }

    // Update live statistics
    updateLiveScore();

    // Update next button text
    nextButton.textContent =
        currentQuestionIndex ===
        quizQuestions.length - 1
            ? "View Results"
            : "Next Question";

    nextButton.style.display = "block";
}


/* ==========================================
   TIMER FUNCTIONS
========================================== */

function startTimer() {

    stopTimer();

    timeLeft = QUESTION_TIME;

    timerElement.textContent =
        timeLeft;

    timerElement.classList.remove(
        "timer-warning"
    );

    timerInterval = setInterval(() => {

        timeLeft--;

        timerElement.textContent =
            timeLeft;

        // Warning when 5 seconds remain
        if (timeLeft <= 5) {

            timerElement.classList.add(
                "timer-warning"
            );
        }

        // Handle timeout
        if (timeLeft <= 0) {

            handleTimeUp();
        }

    }, 1000);
}


function stopTimer() {

    if (timerInterval !== null) {

        clearInterval(timerInterval);

        timerInterval = null;
    }
}


/* ==========================================
   HANDLE TIME UP
========================================== */

function handleTimeUp() {

    if (answerLocked) {
        return;
    }

    answerLocked = true;

    stopTimer();

    incorrectAnswers++;

    const question =
        quizQuestions[currentQuestionIndex];

    const optionButtons =
        optionsContainer.querySelectorAll("button");

    // Disable all options
    optionButtons.forEach(button => {
        button.disabled = true;
    });

    // Highlight correct answer
    optionButtons[question.answer]
        .classList.add("correct");

    // Display timeout message
    feedbackMessage.textContent =
        `Time is up! Correct answer: ${question.options[question.answer]}`;

    feedbackMessage.classList.add(
        "incorrect-feedback"
    );

    // Update live statistics
    updateLiveScore();

    nextButton.textContent =
        currentQuestionIndex ===
        quizQuestions.length - 1
            ? "View Results"
            : "Next Question";

    nextButton.style.display = "block";
}


/* ==========================================
   LIVE SCORE TRACKING
========================================== */

function updateLiveScore() {

    currentScoreElement.textContent =
        score;

    liveCorrectElement.textContent =
        correctAnswers;

    liveIncorrectElement.textContent =
        incorrectAnswers;
}


/* ==========================================
   NEXT QUESTION
========================================== */

function nextQuestion() {

    if (!answerLocked) {
        return;
    }

    currentQuestionIndex++;

    if (
        currentQuestionIndex <
        quizQuestions.length
    ) {

        loadQuestion();

    } else {

        showResults();
    }
}


/* ==========================================
   SHOW FINAL RESULTS
========================================== */

function showResults() {

    stopTimer();

    quizScreen.style.display = "none";

    resultScreen.style.display = "block";

    const totalQuestions =
        quizQuestions.length;

    const percentage =
        Math.round(
            (score / totalQuestions) * 100
        );

    // Final score
    finalScoreElement.textContent =
        score;

    finalTotalElement.textContent =
        totalQuestions;

    // Accuracy percentage
    percentageElement.textContent =
        `${percentage}%`;

    // Correct and incorrect counts
    correctCountElement.textContent =
        correctAnswers;

    incorrectCountElement.textContent =
        incorrectAnswers;

    // Complete progress bar
    progressBar.style.width = "100%";

    // Update persistent best score
    updateBestScore(percentage);
}


/* ==========================================
   BEST SCORE TRACKING
========================================== */

function updateBestScore(currentPercentage) {

    const previousBest =
        Number(
            readStorage(BEST_SCORE_KEY, 0)
        ) || 0;

    const newBest =
        Math.max(
            previousBest,
            currentPercentage
        );

    writeStorage(
        BEST_SCORE_KEY,
        newBest
    );

    // Update start screen
    if (bestScoreElement) {

        bestScoreElement.textContent =
            `${newBest}%`;
    }

    // Update result screen
    if (resultBestScoreElement) {

        resultBestScoreElement.textContent =
            `${newBest}%`;
    }
}


function displayBestScore() {

    const best =
        Number(
            readStorage(BEST_SCORE_KEY, 0)
        ) || 0;

    if (bestScoreElement) {

        bestScoreElement.textContent =
            `${best}%`;
    }

    if (resultBestScoreElement) {

        resultBestScoreElement.textContent =
            `${best}%`;
    }
}


/* ==========================================
   RESTART QUIZ
========================================== */

function restartQuiz() {

    stopTimer();

    // Return to start screen
    quizScreen.style.display = "none";

    resultScreen.style.display = "none";

    startScreen.style.display = "block";

    // Reset attempt variables
    quizQuestions = [];

    currentQuestionIndex = 0;

    score = 0;

    correctAnswers = 0;

    incorrectAnswers = 0;

    answerLocked = false;

    // Refresh displayed best score
    displayBestScore();
}


/* ==========================================
   EVENT LISTENERS
========================================== */

if (startButton) {

    startButton.addEventListener(
        "click",
        startQuiz
    );
}

if (nextButton) {

    nextButton.addEventListener(
        "click",
        nextQuestion
    );
}

if (restartButton) {

    restartButton.addEventListener(
        "click",
        restartQuiz
    );
}


/* ==========================================
   APPLICATION INITIALIZATION
========================================== */

function initializeQuizApp() {

    try {

        validateQuestionBank();

        displayBestScore();

        console.log(
            "Quiz App initialized successfully."
        );

        console.log(
            "Total questions:",
            questionBank.length
        );

        console.log(
            "Questions per attempt:",
            QUESTIONS_PER_QUIZ
        );

    } catch (error) {

        console.error(
            "Quiz App initialization error:",
            error
        );
    }
}


// Initialize application
initializeQuizApp();
