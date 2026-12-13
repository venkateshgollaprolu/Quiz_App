
/* =========================================
   QUIZMASTER - QUIZ APPLICATION
   Stage 04: Core Quiz Logic
========================================= */

// =========================================
// 1. QUIZ QUESTIONS
// =========================================

const questions = [
    {
        category: "Computer Science",
        question: "Which language is primarily used to structure web pages?",
        options: [
            "Python",
            "HTML",
            "Java",
            "C++"
        ],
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
        options: [
            "define",
            "variable",
            "let",
            "integer"
        ],
        answer: 2
    },
    {
        category: "General Knowledge",
        question: "What is the capital city of Japan?",
        options: [
            "Beijing",
            "Seoul",
            "Bangkok",
            "Tokyo"
        ],
        answer: 3
    },
    {
        category: "Science",
        question: "Which planet is known as the Red Planet?",
        options: [
            "Venus",
            "Mars",
            "Jupiter",
            "Saturn"
        ],
        answer: 1
    },
    {
        category: "Computer Science",
        question: "Which of the following is an input device?",
        options: [
            "Monitor",
            "Printer",
            "Keyboard",
            "Speaker"
        ],
        answer: 2
    },
    {
        category: "Programming",
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: [
            "<!-- -->",
            "//",
            "**",
            "##"
        ],
        answer: 1
    },
    {
        category: "Science",
        question: "What is the chemical formula of water?",
        options: [
            "CO2",
            "O2",
            "H2O",
            "NaCl"
        ],
        answer: 2
    },
    {
        category: "Computer Science",
        question: "Which data structure follows the FIFO principle?",
        options: [
            "Stack",
            "Queue",
            "Tree",
            "Graph"
        ],
        answer: 1
    },
    {
        category: "General Knowledge",
        question: "How many continents are there on Earth?",
        options: [
            "Five",
            "Six",
            "Seven",
            "Eight"
        ],
        answer: 2
    }
];


// =========================================
// 2. DOM ELEMENTS
// =========================================

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startButton = document.getElementById("start-btn");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");

const currentQuestionElement =
    document.getElementById("current-question");

const totalQuestionsElement =
    document.getElementById("total-questions");

const questionTextElement =
    document.getElementById("question-text");

const categoryElement =
    document.getElementById("question-category");

const optionsContainer =
    document.getElementById("options-container");

const progressBar =
    document.getElementById("progress-bar");

const currentScoreElement =
    document.getElementById("current-score");

const feedbackMessage =
    document.getElementById("feedback-message");


// =========================================
// 3. QUIZ VARIABLES
// =========================================

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = false;


// =========================================
// 4. SCREEN MANAGEMENT
// =========================================

function showScreen(screen) {

    startScreen.classList.remove("active");
    quizScreen.classList.remove("active");
    resultScreen.classList.remove("active");

    screen.classList.add("active");
}


// =========================================
// 5. START QUIZ
// =========================================

function startQuiz() {

    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = false;

    totalQuestionsElement.textContent = questions.length;

    currentScoreElement.textContent = score;

    showScreen(quizScreen);

    loadQuestion();
}


// =========================================
// 6. LOAD QUESTION
// =========================================

function loadQuestion() {

    selectedAnswer = false;

    const currentQuestion = questions[currentQuestionIndex];

    // Update question number
    currentQuestionElement.textContent =
        currentQuestionIndex + 1;

    // Update category
    categoryElement.textContent =
        currentQuestion.category;

    // Display question
    questionTextElement.textContent =
        currentQuestion.question;

    // Update progress
    const progress =
        ((currentQuestionIndex + 1) / questions.length) * 100;

    progressBar.style.width = `${progress}%`;

    // Reset feedback
    feedbackMessage.textContent = "";
    feedbackMessage.style.color = "";

    // Disable next button
    nextButton.disabled = true;

    // Clear previous options
    optionsContainer.innerHTML = "";

    // Create answer buttons
    currentQuestion.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "option-btn";

        button.innerHTML = `
            <span class="option-letter">
                ${String.fromCharCode(65 + index)}
            </span>

            <span class="option-text">
                ${option}
            </span>
        `;

        button.addEventListener("click", () => {
            selectAnswer(index, button);
        });

        optionsContainer.appendChild(button);

    });

}


// =========================================
// 7. SELECT AND VALIDATE ANSWER
// =========================================

function selectAnswer(selectedIndex, selectedButton) {

    // Prevent multiple selections
    if (selectedAnswer) {
        return;
    }

    selectedAnswer = true;

    const currentQuestion = questions[currentQuestionIndex];

    const correctAnswer = currentQuestion.answer;

    const optionButtons =
        optionsContainer.querySelectorAll(".option-btn");

    // Disable all answer buttons
    optionButtons.forEach(button => {
        button.disabled = true;
    });

    // Highlight correct answer
    optionButtons[correctAnswer].classList.add("correct");

    // Check selected answer
    if (selectedIndex === correctAnswer) {

        score++;

        feedbackMessage.textContent =
            "✓ Correct Answer! Well Done!";

        feedbackMessage.style.color = "#22c55e";

    } else {

        selectedButton.classList.add("incorrect");

        feedbackMessage.textContent =
            "✗ Incorrect Answer! Try the next question.";

        feedbackMessage.style.color = "#ef4444";

    }

    // Update score
    currentScoreElement.textContent = score;

    // Enable next button
    nextButton.disabled = false;

    // Change button text on last question
    if (currentQuestionIndex === questions.length - 1) {

        nextButton.textContent = "View Results →";

    } else {

        nextButton.textContent = "Next Question →";

    }

}


// =========================================
// 8. NEXT QUESTION
// =========================================

function nextQuestion() {

    if (!selectedAnswer) {
        return;
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {

        loadQuestion();

    } else {

        showResults();

    }

}


// =========================================
// 9. DISPLAY FINAL RESULTS
// =========================================

function showResults() {

    showScreen(resultScreen);

    const totalQuestions = questions.length;

    const percentage = Math.round(
        (score / totalQuestions) * 100
    );

    const incorrectAnswers = totalQuestions - score;

    // Display final score
    document.getElementById("final-score").textContent =
        score;

    document.getElementById("final-total").textContent =
        totalQuestions;

    // Display percentage
    document.getElementById("percentage").textContent =
        percentage;

    // Display correct and incorrect answers
    document.getElementById("correct-answers").textContent =
        score;

    document.getElementById("incorrect-answers").textContent =
        incorrectAnswers;

    // Temporary best score display
    document.getElementById("best-score").textContent =
        score;

    // Performance message
    const resultMessage =
        document.getElementById("result-message");

    if (percentage === 100) {

        resultMessage.textContent =
            "Outstanding! You answered every question correctly!";

    } else if (percentage >= 70) {

        resultMessage.textContent =
            "Excellent performance! Keep up the great work!";

    } else if (percentage >= 40) {

        resultMessage.textContent =
            "Good effort! Keep learning and improving!";

    } else {

        resultMessage.textContent =
            "Keep practicing! Every attempt makes you better.";

    }

}


// =========================================
// 10. RESTART QUIZ
// =========================================

function restartQuiz() {

    startQuiz();

}


// =========================================
// 11. EVENT LISTENERS
// =========================================

startButton.addEventListener("click", startQuiz);

nextButton.addEventListener("click", nextQuestion);

restartButton.addEventListener("click", restartQuiz);


// =========================================
// 12. INITIALIZE APPLICATION
// =========================================

totalQuestionsElement.textContent = questions.length;

showScreen(startScreen);
