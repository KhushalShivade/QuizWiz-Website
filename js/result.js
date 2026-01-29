// Elements
const resultScore = document.getElementById("resultScore");
const restartBtn = document.getElementById("restartBtn");
const quitBtn = document.getElementById("quitBtn");
const totalQSpan = document.getElementById("totalQ");
const correctQSpan = document.getElementById("correctQ");
const wrongQSpan = document.getElementById("wrongQ");
const unansweredQSpan = document.getElementById("unansweredQ");
const performanceText = document.getElementById("performanceText");

// Load Data
const rawData = localStorage.getItem('quizResult');
if (!rawData) {
    alert("No result data found. Redirecting to start.");
    window.location.href = "index.html";
}

const data = JSON.parse(rawData);
const totalQ = data.totalQuestions;
const score = data.score;
const answers = data.answers;

// Calculate Stats
let correct = 0;
let incorrect = 0;
let unanswered = 0;

answers.forEach(ans => {
    if (ans.selected === null) {
        unanswered++;
    } else if (ans.isCorrect) {
        correct++; // Should match score
    } else {
        incorrect++;
    }
});

// Calculate Percentage
const percentage = (score / totalQ) * 100;

// Update UI
let scoreTag = '<span>You got <p>' + score + '</p> out of <p>' + totalQ + '</p></span>';
resultScore.innerHTML = scoreTag;

totalQSpan.textContent = totalQ;
correctQSpan.textContent = correct;
wrongQSpan.textContent = incorrect;
unansweredQSpan.textContent = unanswered;

// Performance Indicator
let performanceMsg = "";
if (percentage >= 80) performanceMsg = "Excellent! 🌟";
else if (percentage >= 50) performanceMsg = "Good Job! 👍";
else performanceMsg = "Needs Improvement 📚";
performanceText.textContent = performanceMsg;

// Chart.js - Correct vs Incorrect vs Unanswered
const ctx = document.getElementById('scoreChart').getContext('2d');
new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: ['Correct', 'Incorrect', 'Unanswered'],
        datasets: [{
            label: 'Quiz Performance',
            data: [correct, incorrect, unanswered],
            backgroundColor: [
                '#4CAF50', // Green
                '#FF6584', // Red/Pink
                '#FFC107'  // Yellow
            ],
            hoverOffset: 4
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom',
            },
            title: {
                display: true,
                text: 'Answer Distribution'
            }
        }
    }
});

// Navigation
restartBtn.onclick = () => {
    window.location.href = "index.html";
}

quitBtn.onclick = () => {
    // Ideally close window, but scripts can't close windows they didn't open.
    // So we just go to google or reload.
    window.location.href = "https://www.google.com";
}
