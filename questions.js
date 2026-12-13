
const questionBank = [
  // ==========================================
  // COMPUTER SCIENCE — 12 QUESTIONS
  // ==========================================
  {
    id: "cs01",
    category: "Computer Science",
    question: "What does CPU stand for?",
    options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"],
    answer: 0
  },
  {
    id: "cs02",
    category: "Computer Science",
    question: "Which component is known as the brain of a computer?",
    options: ["RAM", "CPU", "Hard Disk", "Monitor"],
    answer: 1
  },
  {
    id: "cs03",
    category: "Computer Science",
    question: "Which memory is volatile?",
    options: ["ROM", "SSD", "RAM", "DVD"],
    answer: 2
  },
  {
    id: "cs04",
    category: "Computer Science",
    question: "What is the binary equivalent of decimal 10?",
    options: ["1001", "1010", "1100", "1110"],
    answer: 1
  },
  {
    id: "cs05",
    category: "Computer Science",
    question: "Which of these is an operating system?",
    options: ["Oracle", "Linux", "Python", "HTML"],
    answer: 1
  },
  {
    id: "cs06",
    category: "Computer Science",
    question: "What is the full form of URL?",
    options: ["Uniform Resource Locator", "Universal Record Link", "Unified Reference Language", "User Resource Location"],
    answer: 0
  },
  {
    id: "cs07",
    category: "Computer Science",
    question: "Which device is primarily used to connect different networks?",
    options: ["Keyboard", "Router", "Scanner", "Plotter"],
    answer: 1
  },
  {
    id: "cs08",
    category: "Computer Science",
    question: "Which data structure follows FIFO?",
    options: ["Stack", "Tree", "Queue", "Graph"],
    answer: 2
  },
  {
    id: "cs09",
    category: "Computer Science",
    question: "What does HTTP stand for?",
    options: ["HyperText Transfer Protocol", "High Transfer Text Program", "Hyper Transfer Terminal Process", "Home Tool Transfer Protocol"],
    answer: 0
  },
  {
    id: "cs10",
    category: "Computer Science",
    question: "Which number system uses base 16?",
    options: ["Binary", "Octal", "Decimal", "Hexadecimal"],
    answer: 3
  },
  {
    id: "cs11",
    category: "Computer Science",
    question: "Which of these is an output device?",
    options: ["Mouse", "Keyboard", "Monitor", "Microphone"],
    answer: 2
  },
  {
    id: "cs12",
    category: "Computer Science",
    question: "What is the main purpose of an algorithm?",
    options: ["To store files", "To provide step-by-step problem-solving instructions", "To increase screen brightness", "To connect hardware cables"],
    answer: 1
  },

  // ==========================================
  // PROGRAMMING — 12 QUESTIONS
  // ==========================================
  {
    id: "pr01",
    category: "Programming",
    question: "Which language is commonly used to structure web pages?",
    options: ["HTML", "SQL", "C", "Python"],
    answer: 0
  },
  {
    id: "pr02",
    category: "Programming",
    question: "Which symbol is commonly used for single-line comments in JavaScript?",
    options: ["##", "//", "<!--", "**"],
    answer: 1
  },
  {
    id: "pr03",
    category: "Programming",
    question: "Which keyword declares a block-scoped variable in JavaScript?",
    options: ["var", "let", "define", "dim"],
    answer: 1
  },
  {
    id: "pr04",
    category: "Programming",
    question: "Which HTML tag creates a hyperlink?",
    options: ["<link>", "<href>", "<a>", "<url>"],
    answer: 2
  },
  {
    id: "pr05",
    category: "Programming",
    question: "Which CSS property changes the text color?",
    options: ["font-style", "background", "text-size", "color"],
    answer: 3
  },
  {
    id: "pr06",
    category: "Programming",
    question: "What is the output of 5 + 3 * 2 in JavaScript?",
    options: ["16", "11", "13", "10"],
    answer: 1
  },
  {
    id: "pr07",
    category: "Programming",
    question: "Which loop checks its condition before executing its body?",
    options: ["while loop", "do...while loop", "Both always execute once", "Neither"],
    answer: 0
  },
  {
    id: "pr08",
    category: "Programming",
    question: "Which JavaScript method converts JSON text into an object?",
    options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"],
    answer: 1
  },
  {
    id: "pr09",
    category: "Programming",
    question: "Which operator checks strict equality in JavaScript?",
    options: ["=", "==", "===", "!="],
    answer: 2
  },
  {
    id: "pr10",
    category: "Programming",
    question: "Which CSS layout system is designed for one-dimensional layouts?",
    options: ["Flexbox", "Grid", "Float", "Position"],
    answer: 0
  },
  {
    id: "pr11",
    category: "Programming",
    question: "What does a function return when no return statement is specified in JavaScript?",
    options: ["null", "0", "false", "undefined"],
    answer: 3
  },
  {
    id: "pr12",
    category: "Programming",
    question: "Which Git command records staged changes in a repository?",
    options: ["git push", "git commit", "git pull", "git clone"],
    answer: 1
  },

  // ==========================================
  // SCIENCE — 12 QUESTIONS
  // ==========================================
  {
    id: "sc01",
    category: "Science",
    question: "What is the chemical symbol for water?",
    options: ["CO2", "O2", "H2O", "NaCl"],
    answer: 2
  },
  {
    id: "sc02",
    category: "Science",
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Mercury"],
    answer: 1
  },
  {
    id: "sc03",
    category: "Science",
    question: "What gas do plants primarily absorb during photosynthesis?",
    options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
    answer: 2
  },
  {
    id: "sc04",
    category: "Science",
    question: "What is the SI unit of force?",
    options: ["Joule", "Watt", "Pascal", "Newton"],
    answer: 3
  },
  {
    id: "sc05",
    category: "Science",
    question: "Which organ pumps blood throughout the human body?",
    options: ["Lungs", "Heart", "Kidney", "Liver"],
    answer: 1
  },
  {
    id: "sc06",
    category: "Science",
    question: "At standard atmospheric pressure, water boils at what temperature?",
    options: ["50°C", "90°C", "100°C", "120°C"],
    answer: 2
  },
  {
    id: "sc07",
    category: "Science",
    question: "What is the basic structural and functional unit of life?",
    options: ["Tissue", "Organ", "Cell", "Atom"],
    answer: 2
  },
  {
    id: "sc08",
    category: "Science",
    question: "Which part of an atom has a negative charge?",
    options: ["Proton", "Neutron", "Nucleus", "Electron"],
    answer: 3
  },
  {
    id: "sc09",
    category: "Science",
    question: "Which vitamin can the human body produce with sufficient sunlight exposure?",
    options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
    answer: 3
  },
  {
    id: "sc10",
    category: "Science",
    question: "What is the approximate speed of light in a vacuum?",
    options: ["3 × 10⁶ m/s", "3 × 10⁸ m/s", "3 × 10¹⁰ m/s", "3 × 10⁴ m/s"],
    answer: 1
  },
  {
    id: "sc11",
    category: "Science",
    question: "Which force keeps planets in orbit around the Sun?",
    options: ["Friction", "Magnetism", "Gravity", "Nuclear force"],
    answer: 2
  },
  {
    id: "sc12",
    category: "Science",
    question: "Which gas makes up the largest proportion of Earth's atmosphere?",
    options: ["Oxygen", "Carbon dioxide", "Argon", "Nitrogen"],
    answer: 3
  },

  // ==========================================
  // GENERAL KNOWLEDGE — 12 QUESTIONS
  // ==========================================
  {
    id: "gk01",
    category: "General Knowledge",
    question: "What is the capital of India?",
    options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
    answer: 1
  },
  {
    id: "gk02",
    category: "General Knowledge",
    question: "Which is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
    answer: 2
  },
  {
    id: "gk03",
    category: "General Knowledge",
    question: "Who wrote the Indian national anthem?",
    options: ["Bankim Chandra Chatterjee", "Rabindranath Tagore", "Sarojini Naidu", "Subramania Bharati"],
    answer: 1
  },
  {
    id: "gk04",
    category: "General Knowledge",
    question: "Which is the smallest continent by land area?",
    options: ["Europe", "Antarctica", "Australia", "South America"],
    answer: 2
  },
  {
    id: "gk05",
    category: "General Knowledge",
    question: "How many days are there in a leap year?",
    options: ["364", "365", "366", "367"],
    answer: 2
  },
  {
    id: "gk06",
    category: "General Knowledge",
    question: "Which is the currency of Japan?",
    options: ["Won", "Yuan", "Yen", "Ringgit"],
    answer: 2
  },
  {
    id: "gk07",
    category: "General Knowledge",
    question: "Which Indian city is known as the Pink City?",
    options: ["Jaipur", "Udaipur", "Jodhpur", "Bhopal"],
    answer: 0
  },
  {
    id: "gk08",
    category: "General Knowledge",
    question: "Which is the largest planet in our solar system?",
    options: ["Earth", "Saturn", "Neptune", "Jupiter"],
    answer: 3
  },
  {
    id: "gk09",
    category: "General Knowledge",
    question: "How many players from one team are on the field in a standard cricket match?",
    options: ["9", "10", "11", "12"],
    answer: 2
  },
  {
    id: "gk10",
    category: "General Knowledge",
    question: "Which country is home to the Great Pyramids of Giza?",
    options: ["Mexico", "Egypt", "Greece", "Turkey"],
    answer: 1
  },
  {
    id: "gk11",
    category: "General Knowledge",
    question: "What is the national animal of India?",
    options: ["Lion", "Elephant", "Bengal tiger", "Leopard"],
    answer: 2
  },
  {
    id: "gk12",
    category: "General Knowledge",
    question: "Which instrument is used to measure temperature?",
    options: ["Barometer", "Thermometer", "Hygrometer", "Anemometer"],
    answer: 1
  }
];
