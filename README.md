# QuizWiz - Dynamic Quiz Application

A web-based dynamic quiz application that tests users' knowledge across various categories and difficulty levels. Built with vanilla HTML, CSS, and JavaScript.

## Features

- **Category & Difficulty Selection**: Users can choose from categories like Math, Science, and General Knowledge, and select difficulty levels (Easy, Medium, Hard).
- **Dynamic Question Loading**: Questions are filtered and loaded based on user selection.
- **Timer System**: Each question has a dedicated countdown timer (10 seconds) with an auto-advance feature.
- **Immediate Feedback**: visual indicators for correct and incorrect answers immediately after selection.
- **Score Tracking**: Tracks user score throughout the quiz.
- **Responsive Design**: Works on desktop and mobile devices.
- **Result Analysis**: Provides a summary of performance at the end of the quiz.

## Project Structure

```
QuizWiz Website/
└── quiz-app/
    ├── css/
    │   └── style.css       # Application styles
    ├── js/
    │   ├── questions.js    # Question data bank
    │   ├── quiz.js         # Core quiz logic (timer, navigation, scoring)
    │   └── result.js       # Results page logic
    ├── index.html          # Landing page (Category selection)
    ├── quiz.html           # Main quiz interface
    └── result.html         # Score and summary page
```

## How to Run

1.  Clone or download this repository.
2.  Navigate to the `quiz-app` directory.
3.  Open `index.html` in any modern web browser.

## Technologies Used

-   **HTML5**: Structure and semantic markup.
-   **CSS3**: Styling, layout, and animations.
-   **JavaScript (ES6+)**: Logic for quiz interactivity, timer, and state management.
-   **FontAwesome**: Icons for visual feedback.

## Usage

1.  **Start**: Open the app and select your preferred Category and Difficulty. Click "Start Quiz".
2.  **Play**: Answer the questions within the time limit.
    *   **Correct Answer**: Highlights green with a tick icon.
    *   **Incorrect Answer**: Highlights red with a cross icon, and shows the correct answer.
3.  **Finish**: View your final score and detailed analysis on the results page.

## Data Attributes for Testing

The application includes `data-testid` attributes on key interactive elements to facilitate automated UI testing (e.g., Selenium, Playwright).

-   `categorySelect`: Category dropdown
-   `difficultySelect`: Difficulty dropdown
-   `startQuizBtn`: Start button
-   `option[1-4]`: Answer options
-   `submitBtn`: Submit/Next button
