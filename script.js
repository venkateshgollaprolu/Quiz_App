
"use strict";

// ==========================================
// QUIZ APP CONFIGURATION
// ==========================================

const QUESTIONS_PER_QUIZ = 10;
const QUESTION_TIME = 15;

const USED_QUESTIONS_KEY = "quizUsedQuestionIds";
const BEST_SCORE_KEY = "quizBestScore";

// ==========================================
// DOM ELEMENTS
// ==========================================

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startButton =
  document.getElementById("start-btn") ||
  startScreen?.querySelector("button");

const restartButton = document.getElementById("restart-btn");
const nextButton = document.getElementById("next-btn");

const categorySelect = document.getElementById("category-select");

const currentQuestionElement = document.getElementById("current-question");
const totalQuestionsElement = document.getElementById("total-questions");
const timerElement = document.getElementById("timer");

const progressBar = document.getElementById("progress-bar");
const questionCategory = document.getElementById("question-category");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedbackMessage = document.getElementById("feedback-message");

const currentScoreElement = document.getElementById("current-score");
const liveCorrectElement = document.getElementById("live-correct");
const liveIncorrectElement = document.getElementById("live-incorrect");

const bestScoreElement = document.getElementById("best-score");

// Result elements: support common IDs used in earlier versions.
const finalScoreElement =
  document.getElementById("final-score") ||
  document.getElementById("score");

const finalTotalElement =
  document.getElementById("final-total") ||
  document.getElementById("total-score");

const percentageElement =
  document.getElementById("percentage") ||
  document.getElementById("score-percentage");

const correctCountElement =
  document.getElementById("correct-count") ||
  document.getElementById("correct-answers");

const incorrectCountElement =
  document.getElementById("incorrect-count") ||
  document.getElementById("incorrect-answers");

// ==========================================
// QUIZ STATE
// ==========================================

let quizQuestions = [];
let currentQuestionIndex = 0;

let score = 0;
let correctAnswers = 0;
let incorrectAnswers = 0;

let timeLeft = QUESTION_TIME;
let timerInterval = null;
let answerLocked = false;

// ==========================================
// SAFE LOCAL STORAGE FUNCTIONS
// ==========================================

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch (error) {
    console.warn("Could not read Local Storage:", error);
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn("Could not save Local Storage:", error);
    return false;
  }
}

// ==========================================
// RANDOM SHUFFLE — FISHER-YATES ALGORITHM
// ==========================================

function shuffleArray(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [
      shuffled[j],
      shuffled[i]
    ];
  }

  return shuffled;
}

// ==========================================
// CATEGORY NORMALIZATION
// ==========================================

function getSelectedCategory() {
  const value = categorySelect?.value || "all";
  const normalized = value.toLowerCase().replace(/[^a-z]/g, "");

  if (normalized === "all" || normalized === "allcategories") {
    return "All";
  }

  const categories = [
    "Computer Science",
    "Programming",
    "Science",
    "General Knowledge"
  ];

  return categories.find(category =>
    category.toLowerCase().replace(/[^a-z]/g, "") === normalized
  ) || "All";
}

// ==========================================
// QUESTION BANK VALIDATION
// ==========================================

function validateQuestionBank() {
  if (!Array.isArray(questionBank) || questionBank.length === 0) {
    throw new Error("Question bank is missing or empty.");
  }

  const ids = new Set();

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
      throw new Error("Invalid question found: " + question.id);
    }

    if (ids.has(question.id)) {
      throw new Error("Duplicate question ID: " + question.id);
    }

    ids.add(question.id);
  }
}

// ==========================================
// NO-REPEAT QUESTION SELECTION
// ==========================================

function getRandomQuestions(category) {
  const eligibleQuestions = category === "All"
    ? questionBank
    : questionBank.filter(question =>
        question.category === category
      );

  if (eligibleQuestions.length < QUESTIONS_PER_QUIZ) {
    throw new Error(
      `Category ${category} needs at least ${QUESTIONS_PER_QUIZ} questions.`
    );
  }

  // Each category has its own history.
  const storageKey = `${USED_QUESTIONS_KEY}_${category
    .toLowerCase()
    .replace(/[^a-z]/g, "")}`;

  const allIds = eligibleQuestions.map(question => question.id);
  const storedIds = readStorage(storageKey, []);

  const validUsedIds = Array.isArray(storedIds)
    ? storedIds.filter(id => allIds.includes(id))
    : [];

  const usedSet = new Set(validUsedIds);

  // Find questions that have not appeared in this cycle.
  const unseenQuestions = eligibleQuestions.filter(
    question => !usedSet.has(question.id)
  );

  let selectedQuestions = [];

  if (unseenQuestions.length >= QUESTIONS_PER_QUIZ) {
    // Enough unseen questions: select only unseen questions.
    selectedQuestions = shuffleArray(unseenQuestions)
      .slice(0, QUESTIONS_PER_QUIZ);
  } else {
    // Use every remaining unseen question first.
    const remainingQuestions = shuffleArray(unseenQuestions);

    const requiredFromUsed =
      QUESTIONS_PER_QUIZ - remainingQuestions.length;

    // Fill the remaining slots from previously used questions.
    const previouslyUsedQuestions = shuffleArray(
      eligibleQuestions.filter(question =>
        usedSet.has(question.id)
      )
    );

    selectedQuestions = [
      ...remainingQuestions,
      ...previouslyUsedQuestions.slice(0, requiredFromUsed)
    ];
  }

  // Randomize the order of all 10 selected questions.
  selectedQuestions = shuffleArray(selectedQuestions);

  // Add selected questions to the history.
  for (const question of selectedQuestions) {
    usedSet.add(question.id);
  }

  // When every question has appeared, clear the cycle.
  // The next attempt starts a fresh cycle.
  const updatedHistory = usedSet.size >= eligibleQuestions.length
    ? []
    : [...usedSet];

  writeStorage(storageKey, updatedHistory);

  return selectedQuestions;
}

// ==========================================
// START QUIZ
// ==========================================

function startQuiz() {
  try {
    validateQuestionBank();

    const selectedCategory = getSelectedCategory();

    quizQuestions = getRandomQuestions(selectedCategory);

    currentQuestionIndex = 0;

    score = 0;
    correctAnswers = 0;
    incorrectAnswers = 0;

    answerLocked = false;

    updateLiveScore();

    totalQuestionsElement.textContent = quizQuestions.length;

    startScreen.style.display = "none";
    resultScreen.style.display = "none";
    quizScreen.style.display = "block";

    nextButton.style.display = "none";

    loadQuestion();

  } catch (error) {
    console.error("Unable to start quiz:", error);
    alert(error.message || "Unable to start the quiz.");
  }
}

// ==========================================
// LOAD QUESTION
// ==========================================

function loadQuestion() {
  stopTimer();

  answerLocked = false;

  const question = quizQuestions[currentQuestionIndex];

  if (!question) {
    showResults();
    return;
  }

  currentQuestionElement.textContent = currentQuestionIndex + 1;
  totalQuestionsElement.textContent = quizQuestions.length;

  questionCategory.textContent = question.category;
  questionText.textContent = question.question;

  optionsContainer.innerHTML = "";
  feedbackMessage.textContent = "";
  feedbackMessage.className = "feedback-message";

  nextButton.style.display = "none";

  // Update progress using the number of completed questions.
  const progress = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = `${progress}%`;

  question.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "option-btn";
    button.textContent = option;

    button.addEventListener("click", () => {
      selectAnswer(index);
    });

    optionsContainer.appendChild(button);
  });

  startTimer();
}

// ==========================================
// ANSWER VALIDATION
// ==========================================

function selectAnswer(selectedIndex) {
  if (answerLocked) return;

  answerLocked = true;
  stopTimer();

  const question = quizQuestions[currentQuestionIndex];
  const optionButtons = optionsContainer.querySelectorAll("button");

  optionButtons.forEach(button => {
    button.disabled = true;
  });

  const correctIndex = question.answer;

  if (selectedIndex === correctIndex) {
    score++;
    correctAnswers++;

    optionButtons[selectedIndex].classList.add("correct");

    feedbackMessage.textContent = "Correct answer! Well done.";
    feedbackMessage.classList.add("correct-feedback");

  } else {
    incorrectAnswers++;

    optionButtons[selectedIndex].classList.add("incorrect");
    optionButtons[correctIndex].classList.add("correct");

    feedbackMessage.textContent =
      `Incorrect! Correct answer: ${question.options[correctIndex]}`;

    feedbackMessage.classList.add("incorrect-feedback");
  }

  updateLiveScore();

  nextButton.textContent =
    currentQuestionIndex === quizQuestions.length - 1
      ? "View Results"
      : "Next Question";

  nextButton.style.display = "block";
}

// ==========================================
// TIMER
// ==========================================

function startTimer() {
  stopTimer();

  timeLeft = QUESTION_TIME;

  timerElement.textContent = timeLeft;
  timerElement.classList.remove("timer-warning");

  timerInterval = setInterval(() => {
    timeLeft--;

    timerElement.textContent = timeLeft;

    if (timeLeft <= 5) {
      timerElement.classList.add("timer-warning");
    }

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

function handleTimeUp() {
  if (answerLocked) return;

  answerLocked = true;
  stopTimer();

  incorrectAnswers++;

  const question = quizQuestions[currentQuestionIndex];
  const optionButtons = optionsContainer.querySelectorAll("button");

  optionButtons.forEach(button => {
    button.disabled = true;
  });

  optionButtons[question.answer].classList.add("correct");

  feedbackMessage.textContent =
    `Time is up! Correct answer: ${question.options[question.answer]}`;

  feedbackMessage.classList.add("incorrect-feedback");

  updateLiveScore();

  nextButton.textContent =
    currentQuestionIndex === quizQuestions.length - 1
      ? "View Results"
      : "Next Question";

  nextButton.style.display = "block";
}

// ==========================================
// LIVE SCORE
// ==========================================

function updateLiveScore() {
  currentScoreElement.textContent = score;
  liveCorrectElement.textContent = correctAnswers;
  liveIncorrectElement.textContent = incorrectAnswers;
}

// ==========================================
// NEXT QUESTION
// ==========================================

function nextQuestion() {
  if (!answerLocked) return;

  currentQuestionIndex++;

  if (currentQuestionIndex < quizQuestions.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

// ==========================================
// RESULTS
// ==========================================

function showResults() {
  stopTimer();

  quizScreen.style.display = "none";
  resultScreen.style.display = "block";

  const total = quizQuestions.length;
  const percentage = Math.round((score / total) * 100);

  if (finalScoreElement) {
    finalScoreElement.textContent = score;
  }

  if (finalTotalElement) {
    finalTotalElement.textContent = total;
  }

  if (percentageElement) {
    percentageElement.textContent = `${percentage}%`;
  }

  if (correctCountElement) {
    correctCountElement.textContent = correctAnswers;
  }

  if (incorrectCountElement) {
    incorrectCountElement.textContent = incorrectAnswers;
  }

  progressBar.style.width = "100%";

  updateBestScore(percentage);
}

// ==========================================
// BEST SCORE
// ==========================================

function updateBestScore(currentPercentage) {
  const previousBest = Number(readStorage(BEST_SCORE_KEY, 0)) || 0;

  const newBest = Math.max(previousBest, currentPercentage);

  writeStorage(BEST_SCORE_KEY, newBest);

  if (bestScoreElement) {
    bestScoreElement.textContent = `${newBest}%`;
  }
}

function displayBestScore() {
  const best = Number(readStorage(BEST_SCORE_KEY, 0)) || 0;

  if (bestScoreElement) {
    bestScoreElement.textContent = `${best}%`;
  }
}

// ==========================================
// RESTART QUIZ
// ==========================================

function restartQuiz() {
  stopTimer();

  quizScreen.style.display = "none";
  resultScreen.style.display = "none";
  startScreen.style.display = "block";

  displayBestScore();
}

// ==========================================
// EVENT LISTENERS
// ==========================================

if (startButton) {
  startButton.addEventListener("click", startQuiz);
}

if (nextButton) {
  nextButton.addEventListener("click", nextQuestion);
}

if (restartButton) {
  restartButton.addEventListener("click", restartQuiz);
}

// ==========================================
// INITIALIZATION
// ==========================================

displayBestScore();

try {
  validateQuestionBank();
  console.log("Quiz App ready.");
  console.log("Total questions:", questionBank.length);
} catch (error) {
  console.error("Question bank validation failed:", error);
}
