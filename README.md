# 🧠 Quiz App

A modern, interactive, and responsive quiz application built using **HTML5, CSS3, and JavaScript**. Test your knowledge across multiple subjects, challenge yourself with timed questions, track your performance, and improve your highest score.

\<p align="center">
&#x20; \<a href="[https://venkateshgollaprolu.github.io/Quiz_App/](https://venkateshgollaprolu.github.io/Quiz_App/)">
&#x20;   \<img src="[https://img.shields.io/badge/🚀\_Live_Demo-Play_Quiz_App-6C63FF?style=for-the-badge](https://img.shields.io/badge/🚀_Live_Demo-Play_Quiz_App-6C63FF?style=for-the-badge)" alt="Live Demo">
&#x20; \</a>
&#x20; \<a href="[https://github.com/venkateshgollaprolu/Quiz_App](https://github.com/venkateshgollaprolu/Quiz_App)">
&#x20;   \<img src="[https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge\&logo=github)" alt="GitHub Repository">
&#x20; \</a>
\</p>

---

## 📸 Application Preview

### 1. Start Screen



### 2. Quiz Interface



### 3. Results Screen



---

## ✨ Key Features

### 🎯 Interactive Quiz System

- Four quiz categories:
  - Computer Science
  - Programming
  - Science
  - General Knowledge
- Exactly 10 questions per quiz attempt.
- Randomized question selection.
- Four multiple-choice options per question.
- Instant feedback for correct and incorrect answers.
- Automatic handling of unanswered questions.

### 🔄 Smart Question Management

- Tracks previously used questions.
- Prioritizes unseen questions in subsequent attempts.
- Maintains separate question histories for individual categories.
- Uses browser Local Storage to preserve question history.
- Starts a fresh question cycle after the category question bank is exhausted.

### ⏱️ Timer and Progress Tracking

- 15-second countdown for each question.
- Dynamic quiz progress bar.
- Live score tracking.
- Correct and incorrect answer counters.

### 🏆 Performance Tracking

- Automatic final score calculation.
- Percentage-based results.
- Best score tracking.
- Persistent score storage using Local Storage.
- Restart functionality.

### 🎨 Modern User Interface

- Dark-themed glassmorphism design.
- Clean and attractive interface.
- Interactive answer buttons.
- Responsive layouts for desktop, tablet, and mobile devices.

---

## 🛠️ Technologies Used

| Technology            | Application                                 |
| --------------------- | ------------------------------------------- |
| HTML5                 | Web application structure                   |
| CSS3                  | Styling, animations, and responsive layouts |
| JavaScript            | Quiz logic and application functionality    |
| Browser Local Storage | Best score and question history persistence |
| GitHub                | Source code management                      |
| GitHub Pages          | Website hosting and deployment              |

---

## 📚 Question Bank

The application includes **48 predefined questions** across four categories.

| Category          | Questions |
| ----------------- | --------: |
| Computer Science  |        12 |
| Programming       |        12 |
| Science           |        12 |
| General Knowledge |        12 |
| **Total**         |    **48** |

### Quiz Configuration

| Configuration         | Value         |
| --------------------- | ------------- |
| Questions per attempt | 10            |
| Time per question     | 15 seconds    |
| Options per question  | 4             |
| Question selection    | Randomized    |
| Question tracking     | Local Storage |

**Question selection logic:** The application prioritizes unseen questions. When fewer than 10 unseen questions remain, it combines the remaining unseen questions with previously used questions to complete the attempt. Once the category's question bank has been exhausted, its question history resets for a new cycle.

---

## 💾 Local Storage Implementation

The application uses browser Local Storage to maintain data between visits.

| Stored Information | Function                                         |
| ------------------ | ------------------------------------------------ |
| Best Score         | Preserves the highest quiz percentage            |
| Used Question IDs  | Prevents unnecessary question repetition         |
| Category History   | Maintains separate histories for quiz categories |

**Important:** Stored information belongs to the browser on the current device. Clearing browser storage or using another browser may reset the saved data.

---

## 📂 Project Structure

```text
Quiz_App/
│
├── index.html
│
├── style.css
│
├── script.js
│
├── questions.js
│
├── screenshots/
│   ├── quiz-start.png
│   ├── quiz-interface.png
│   └── quiz-results.png
│
└── README.md
```

| File           | Description                                          |
| -------------- | ---------------------------------------------------- |
| `index.html`   | Main application structure                           |
| `style.css`    | Visual design and responsive styling                 |
| `script.js`    | Quiz engine, timer, scoring, and Local Storage logic |
| `questions.js` | Question bank containing 48 questions                |
| `screenshots/` | Application screenshots                              |
| `README.md`    | Project documentation                                |

---

## 🎮 How to Use

1. Open the [Quiz App](https://venkateshgollaprolu.github.io/Quiz_App/).
2. Select a category.
3. Click **Start Quiz**.
4. Read the question carefully.
5. Select an answer within 15 seconds.
6. Check the feedback and progress.
7. Complete all 10 questions.
8. Review your final score and performance.
9. Restart and challenge yourself to achieve a higher score!

---

## 📱 Responsive Design

The application has been tested across different viewport dimensions.

| Device          | Screen Resolution |
| --------------- | ----------------- |
| Desktop         | 1366 × 768        |
| Tablet          | 768 × 1024        |
| Mobile          | 600 × 800         |
| Standard Mobile | 375 × 812         |
| Small Mobile    | 320 × 640         |

The interface adapts to different screen sizes while maintaining usability and functionality.

---

## 🧪 Testing and Quality Assurance

The application has undergone functional, integration, and responsive testing. successfully completed the following testings.

- [x] Application loading and HTML structure
- [x] CSS styling and interface rendering
- [x] Category selection
- [x] Question filtering
- [x] Randomized question selection
- [x] Exactly 10 questions per attempt
- [x] Question history management
- [x] Countdown timer
- [x] Progress bar
- [x] Correct and incorrect answer handling
- [x] Score calculation
- [x] Best score persistence
- [x] Browser refresh verification
- [x] Restart functionality
- [x] Responsive layout verification
- [x] GitHub Pages deployment

---

## 🌐 Live Deployment

The application is deployed using **GitHub Pages**.

| Resource          | Link                                                                |
| ----------------- | ------------------------------------------------------------------- |
| Live Application  | [Play Quiz App](https://venkateshgollaprolu.github.io/Quiz_App/)    |
| GitHub Repository | [View Source Code](https://github.com/venkateshgollaprolu/Quiz_App) |

---

## 🔮 Future Enhancements

Potential improvements for future versions:

- Add more questions to each category.
- Introduce Easy, Medium, and Hard difficulty levels.
- Implement a leaderboard system.
- Add more subject categories.
- Introduce sound effects and animations.
- Add detailed performance analytics.
- Implement user-specific score tracking.

---

## 👨‍💻 Author

**Venkatesh**

BSc Computer Science Student | Educator | Technology Enthusiast

Interested in computer science, web development, and building practical technology projects.

---

\<p align="center">   \<strong>⭐ If you find this project useful, consider starring the repository!\</strong>   \<br>\<br>   Built with ❤️ using HTML, CSS, and JavaScript. \</p>
