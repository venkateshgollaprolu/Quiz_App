
/* =====================================================
   QUIZMASTER - QUIZ APPLICATION
   Consolidated JavaScript
   Features: Quiz Logic, Categories, Timer, Score,
   Results, Progress Tracking and Local Storage
===================================================== */


/* =====================================================
   1. QUIZ CONFIGURATION
===================================================== */

const QUIZ_CONFIG = {
    questionTime: 15,
    storageKey: "quizMasterBestPercentage"
};


/* =====================================================
   2. QUESTION DATABASE
===================================================== */

const questions = [

    {
        category: "Computer Science",
        question: "Which language is primarily used to structure web pages?",
        options: ["Python", "HTML", "Java", "C++"],
        answer: 1
    },

    {
        category: "Computer Science",
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: 0
    },

    {
        category: "Programming",
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["define", "variable", "let", "integer"],
        answer: 2
    },

    {
        category: "General Knowledge",
        question: "What is the capital city of Japan?",
        options: ["Beijing", "Seoul", "Bangkok", "Tokyo"],
        answer: 3
    },

    {
        category: "Science",
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        answer: 1
    },

    {
        category: "Computer Science",
        question: "Which of the following is an input device?",
        options: ["Monitor", "Printer", "Keyboard", "Speaker"],
        answer: 2
    },

    {
        category: "Programming",
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: ["<!-- -->", "//", "**", "##"],
        answer: 1
    },

    {
        category: "Science",
        question: "What is the chemical formula of water?",
        options: ["CO2", "O2", "H2O", "NaCl"],
        answer: 2
    },

    {
        category: "Computer Science",
        question: "Which data structure follows the FIFO principle?",
        options: ["Stack", "Queue", "Tree", "Graph"],
        answer: 1
    },

    {
        category: "General Knowledge",
        question: "How many continents are there on Earth?",
        options: ["Five", "Six", "Seven", "Eight"],
        answer: 2
    }

];


/* =====================================================
   3. DOM ELEMENT REFERENCES
===================================================== */

// Screens

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");


// Buttons

const startButton = document.getElementById("start-btn");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");


// Category

const categorySelect = document.getElementById("category-select");


// Question elements

const currentQuestionElement =
    document.getElementById("current-question");

const totalQuestionsElement =
    document.getElementById("total-questions");

const questionTextElement =
    document.getElementById("question-text");

const categoryElement =
    document.getElementById("question-category");


// Answer elements

const optionsContainer =
    document.getElementById("options-container");

const feedbackMessage =
    document.getElementById("feedback-message");


// Progress

const progressBar =
    document.getElementById("progress-bar");

const progressContainer =
    document.querySelector(".progress-container");


// Timer

const timerElement =
    document.getElementById("timer");


// Live score

const currentScoreElement =
    document.getElementById("current-score");

const liveCorrectElement =
    document.getElementById("live-correct");

const liveIncorrectElement =
    document.getElementById("live-incorrect");


// Final results

const finalScoreElement =
    document.getElementById("final-score");

const finalTotalElement =
    document.getElementById("final-total");

const percentageElement =
    document.getElementById("percentage");

const correctAnswersElement =
    document.getElementById("correct-answers");

const incorrectAnswersElement =
    document.getElementById("incorrect-answers");

const bestScoreElement =
    document.getElementById("best-score");

const resultMessageElement =
    document.getElementById("result-message");


/* =====================================================
   4. QUIZ STATE VARIABLES
===================================================== */

let quizQuestions = [];

let currentQuestionIndex = 0;

let score = 0;

let correctAnswers = 0;

let incorrectAnswers = 0;

let selectedAnswer = false;

let timeRemaining = QUIZ_CONFIG.questionTime;

let timerInterval = null;

let quizCategory = "All";

let quizCompleted = false;


/* =====================================================
   5. SCREEN MANAGEMENT
===================================================== */

function showScreen(screen) {

    startScreen.classList.remove("active");

    quizScreen.classList.remove("active");

    resultScreen.classList.remove("active");

    screen.classList.add("active");

}


/* =====================================================
   6. TIMER MANAGEMENT
===================================================== */

function stopTimer() {

    if (timerInterval !== null) {

        clearInterval(timerInterval);

        timerInterval = null;

    }

}


function startTimer() {

    stopTimer();

    timeRemaining = QUIZ_CONFIG.questionTime;

    updateTimerDisplay();

    timerInterval = setInterval(() => {

        timeRemaining--;

        updateTimerDisplay();

        if (timeRemaining <= 0) {

            stopTimer();

            handleTimeUp();

        }

    }, 1000);

}


function updateTimerDisplay() {

    timerElement.textContent = timeRemaining;

    // Change timer colour when time is running low

    if (timeRemaining <= 5) {

        timerElement.style.color = "#ef4444";

    } else {

        timerElement.style.color = "#f4f6ff";

    }

}


function handleTimeUp() {

    if (selectedAnswer || quizCompleted) {
        return;
    }

    selectedAnswer = true;

    incorrectAnswers++;

    const currentQuestion = quizQuestions[currentQuestionIndex];

    const correctButton =
        optionsContainer.children[currentQuestion.answer];

    // Reveal the correct answer

    if (correctButton) {

        correctButton.classList.add("correct");

    }

    // Disable every option

    disableOptions();

    feedbackMessage.textContent =
        "⏰ Time's up! The correct answer is highlighted.";

    feedbackMessage.style.color = "#ef4444";

    updateLiveScore();

    enableNextButton();

}


/* =====================================================
   7. LOCAL STORAGE - BEST SCORE
===================================================== */

function getBestScore() {

    try {

        const savedScore = localStorage.getItem(
            QUIZ_CONFIG.storageKey
        );

        if (savedScore === null) {
            return 0;
        }

        const parsedScore = Number(savedScore);

        if (
            Number.isFinite(parsedScore) &&
            parsedScore >= 0 &&
            parsedScore <= 100
        ) {

            return parsedScore;

        }

        return 0;

    } catch (error) {

        console.warn("Unable to read best score:", error);

        return 0;

    }

}


function saveBestScore(percentage) {

    const previousBest = getBestScore();

    const newBest = Math.max(previousBest, percentage);

    try {

        localStorage.setItem(
            QUIZ_CONFIG.storageKey,
            String(newBest)
        );

    } catch (error) {

        console.warn("Unable to save best score:", error);

    }

    return newBest;

}


/* =====================================================
   8. CATEGORY FILTERING
===================================================== */

function getFilteredQuestions() {

    const selectedCategory = categorySelect.value;

    quizCategory = selectedCategory;

    if (selectedCategory === "All") {

        return [...questions];

    }

    return questions.filter(question => {

        return question.category === selectedCategory;

    });

}


/* =====================================================
   9. START QUIZ
===================================================== */

function startQuiz() {

    // Stop any previous timer

    stopTimer();

    // Load selected category questions

    quizQuestions = getFilteredQuestions();

    // Prevent starting with an empty question list

    if (quizQuestions.length === 0) {

        alert("No questions are available for this category.");

        return;

    }

    // Reset quiz variables

    currentQuestionIndex = 0;

    score = 0;

    correctAnswers = 0;

    incorrectAnswers = 0;

    selectedAnswer = false;

    quizCompleted = false;

    // Update question count

    totalQuestionsElement.textContent =
        quizQuestions.length;

    // Reset score display

    updateLiveScore();

    // Reset progress

    updateProgressBar();

    // Show quiz screen

    showScreen(quizScreen);

    // Load first question

    loadQuestion();

}


/* =====================================================
   10. LOAD QUESTION
===================================================== */

function loadQuestion() {

    stopTimer();

    selectedAnswer = false;

    const currentQuestion =
        quizQuestions[currentQuestionIndex];

    // Update question counter

    currentQuestionElement.textContent =
        currentQuestionIndex + 1;

    totalQuestionsElement.textContent =
        quizQuestions.length;

    // Update category

    categoryElement.textContent =
        currentQuestion.category;

    // Display question

    questionTextElement.textContent =
        currentQuestion.question;

    // Update progress

    updateProgressBar();

    // Clear previous feedback

    feedbackMessage.textContent = "";

    feedbackMessage.style.color = "";

    // Reset next button

    nextButton.disabled = true;

    nextButton.textContent = "Next Question →";

    // Clear previous options

    optionsContainer.innerHTML = "";

    // Generate answer buttons

    currentQuestion.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "option-btn";

        const letter = document.createElement("span");

        letter.className = "option-letter";

        letter.textContent =
            String.fromCharCode(65 + index);

        const optionText = document.createElement("span");

        optionText.className = "option-text";

        optionText.textContent = option;

        button.appendChild(letter);

        button.appendChild(optionText);

        button.addEventListener("click", () => {

            selectAnswer(index, button);

        });

        optionsContainer.appendChild(button);

    });

    // Start countdown

    startTimer();

}


/* =====================================================
   11. ANSWER SELECTION
===================================================== */

function selectAnswer(selectedIndex, selectedButton) {

    // Prevent multiple answers

    if (selectedAnswer || quizCompleted) {
        return;
    }

    selectedAnswer = true;

    stopTimer();

    const currentQuestion =
        quizQuestions[currentQuestionIndex];

    const correctAnswer = currentQuestion.answer;

    const optionButtons =
        optionsContainer.querySelectorAll(".option-btn");

    // Disable all options

    disableOptions();

    // Highlight correct answer

    optionButtons[correctAnswer].classList.add("correct");

    // Check selected answer

    if (selectedIndex === correctAnswer) {

        score++;

        correctAnswers++;

        feedbackMessage.textContent =
            "✓ Correct Answer! Well Done!";

        feedbackMessage.style.color = "#22c55e";

    } else {

        incorrectAnswers++;

        selectedButton.classList.add("incorrect");

        feedbackMessage.textContent =
            "✗ Incorrect Answer! The correct answer is highlighted.";

        feedbackMessage.style.color = "#ef4444";

    }

    // Update live statistics

    updateLiveScore();

    // Enable next button

    enableNextButton();

}


/* =====================================================
   12. OPTION CONTROL
===================================================== */

function disableOptions() {

    const optionButtons =
        optionsContainer.querySelectorAll(".option-btn");

    optionButtons.forEach(button => {

        button.disabled = true;

    });

}


function enableNextButton() {

    nextButton.disabled = false;

    if (currentQuestionIndex === quizQuestions.length - 1) {

        nextButton.textContent = "View Results →";

    } else {

        nextButton.textContent = "Next Question →";

    }

}


/* =====================================================
   13. LIVE SCORE TRACKING
===================================================== */

function updateLiveScore() {

    currentScoreElement.textContent = score;

    liveCorrectElement.textContent = correctAnswers;

    liveIncorrectElement.textContent = incorrectAnswers;

}


/* =====================================================
   14. PROGRESS BAR
===================================================== */

function updateProgressBar() {

    const totalQuestions = quizQuestions.length;

    const progress =
        totalQuestions > 0
            ? (currentQuestionIndex / totalQuestions) * 100
            : 0;

    progressBar.style.width = `${progress}%`;

    if (progressContainer) {

        progressContainer.setAttribute(
            "aria-valuenow",
            String(Math.round(progress))
        );

    }

}


/* =====================================================
   15. NEXT QUESTION
===================================================== */

function nextQuestion() {

    if (!selectedAnswer || quizCompleted) {
        return;
    }

    stopTimer();

    currentQuestionIndex++;

    if (currentQuestionIndex < quizQuestions.length) {

        loadQuestion();

    } else {

        showResults();

    }

}


/* =====================================================
   16. DISPLAY FINAL RESULTS
===================================================== */

function showResults() {

    stopTimer();

    quizCompleted = true;

    showScreen(resultScreen);

    const totalQuestions = quizQuestions.length;

    // Calculate percentage

    const percentage = Math.round(
        (score / totalQuestions) * 100
    );

    // Save and retrieve best percentage

    const bestPercentage = saveBestScore(percentage);

    // Display final score

    finalScoreElement.textContent = score;

    finalTotalElement.textContent = totalQuestions;

    percentageElement.textContent = percentage;

    // Display answer statistics

    correctAnswersElement.textContent = correctAnswers;

    incorrectAnswersElement.textContent = incorrectAnswers;

    // Display best score

    bestScoreElement.textContent =
        `${bestPercentage}%`;

    // Display performance message

    if (percentage === 100) {

        resultMessageElement.textContent =
            "Outstanding! You answered every question correctly!";

    } else if (percentage >= 70) {

        resultMessageElement.textContent =
            "Excellent performance! Keep up the great work!";

    } else if (percentage >= 40) {

        resultMessageElement.textContent =
            "Good effort! Keep learning and improving!";

    } else {

        resultMessageElement.textContent =
            "Keep practicing! Every attempt makes you better.";

    }

    // Complete progress bar

    progressBar.style.width = "100%";

    if (progressContainer) {

        progressContainer.setAttribute(
            "aria-valuenow",
            "100"
        );

    }

}


/* =====================================================
   17. RESTART QUIZ
===================================================== */

function restartQuiz() {

    stopTimer();

    startQuiz();

}


/* =====================================================
   18. EVENT LISTENERS
===================================================== */

startButton.addEventListener("click", startQuiz);

nextButton.addEventListener("click", nextQuestion);

restartButton.addEventListener("click", restartQuiz);


/* =====================================================
   19. INITIALIZE APPLICATION
===================================================== */

function initializeQuiz() {

    // Display total available questions

    totalQuestionsElement.textContent =
        questions.length;

    // Display stored best score

    bestScoreElement.textContent =
        `${getBestScore()}%`;

    // Initialize timer

    timerElement.textContent =
        QUIZ_CONFIG.questionTime;

    // Show start screen

    showScreen(startScreen);

}


// Initialize application

initializeQuiz();
