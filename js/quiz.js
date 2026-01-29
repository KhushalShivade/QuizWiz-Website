// Selecting all required elements
const timeText = document.querySelector(".timer .time-text");
const timeCount = document.querySelector(".timer .timer-sec");
const timeLine = document.querySelector("header .time_line");
const nextBtn = document.getElementById("nextBtn");
const optionList = document.getElementById("optionList");
const questionCounter = document.getElementById("questionCounter");
const questionText = document.getElementById("questionText");

// Get Params
const urlParams = new URLSearchParams(window.location.search);
const selectedCategory = urlParams.get('category') || 'any';
const selectedDifficulty = urlParams.get('difficulty') || 'any';

// Filter Questions
let quizQuestions = questions.filter(q => {
    let catMatch = (selectedCategory === 'any' || q.category === selectedCategory);
    let diffMatch = (selectedDifficulty === 'any' || q.difficulty === selectedDifficulty);
    return catMatch && diffMatch;
});

// Fallback if no questions match (get all or random subset)
if (quizQuestions.length === 0) {
    alert("No questions found for this selection. Loading all questions.");
    quizQuestions = [...questions];
}

// Variables
let timeValue = 10;
let que_count = 0;
let que_numb = 1;
let userScore = 0;
let counter;
let counterLine;
let widthValue = 0;
let userAnswers = []; // Store details for result analysis

// On Load
window.onload = function () {
    showQuetions(0);
    queCounter(1);
    startTimer(10);
    startTimerLine(0);
};

// Next Button Click
nextBtn.onclick = () => {
    if (que_count < quizQuestions.length - 1) {
        que_count++;
        que_numb++;
        showQuetions(que_count);
        queCounter(que_numb);
        clearInterval(counter);
        clearInterval(counterLine);
        startTimer(timeValue);
        startTimerLine(0);
        timeText.textContent = "Time Left";
        nextBtn.style.display = "none";
    } else {
        clearInterval(counter);
        clearInterval(counterLine);
        showResult();
    }
}

// Show Questions
function showQuetions(index) {
    const q = quizQuestions[index];
    let q_tag = '<span>' + q.numb + ". " + q.question + '</span>';
    let option_tag = '';

    // Shuffle options for better randomness (optional) or keep static
    // Keeping static for Selenium predictability unless asked otherwise.

    q.options.forEach((opt, i) => {
        // Assigning specific IDs for automation: option1, option2, etc.
        option_tag += `<div class="option" id="option${i + 1}" data-testid="option${i + 1}" onclick="optionSelected(this)"><span>${opt}</span></div>`;
    });

    questionText.innerHTML = q_tag;
    optionList.innerHTML = option_tag;
}

// Option Selected
function optionSelected(answer) {
    clearInterval(counter); // stop timer
    clearInterval(counterLine);
    let userAns = answer.textContent;
    let correcAns = quizQuestions[que_count].answer;
    const allOptions = optionList.children.length;

    // Store Result Data
    let resultData = {
        question: quizQuestions[que_count].question,
        selected: userAns,
        correct: correcAns,
        isCorrect: false,
        timeTaken: 10 - parseInt(timeCount.textContent) // roughly
    };

    if (userAns == correcAns) {
        userScore += 1;
        resultData.isCorrect = true;
        answer.classList.add("correct");
        answer.insertAdjacentHTML("beforeend", '<div class="icon tick"><i class="fas fa-check"></i></div>');
    } else {
        answer.classList.add("incorrect");
        answer.insertAdjacentHTML("beforeend", '<div class="icon cross"><i class="fas fa-times"></i></div>');

        // Show correct answer automatically
        for (let i = 0; i < allOptions; i++) {
            if (optionList.children[i].textContent == correcAns) {
                optionList.children[i].setAttribute("class", "option correct");
                optionList.children[i].insertAdjacentHTML("beforeend", '<div class="icon tick"><i class="fas fa-check"></i></div>');
            }
        }
    }

    userAnswers.push(resultData);

    // Disable all options
    for (let i = 0; i < allOptions; i++) {
        optionList.children[i].classList.add("disabled");
    }

    // Update button text if last question
    if (que_count === quizQuestions.length - 1) {
        nextBtn.textContent = "Submit Quiz";
        nextBtn.id = "submitBtn"; // Selenium requirement
        nextBtn.setAttribute("data-testid", "submitBtn");
    }

    nextBtn.style.display = "block";
}

function showResult() {
    // Save to LocalStorage to pass to result page
    const analytics = {
        totalQuestions: quizQuestions.length,
        score: userScore,
        answers: userAnswers
    };
    localStorage.setItem('quizResult', JSON.stringify(analytics));

    // Redirect
    window.location.href = "result.html";
}

function startTimer(time) {
    counter = setInterval(timer, 1000);
    function timer() {
        timeCount.textContent = time;
        time--;
        if (time < 9) {
            let addZero = timeCount.textContent;
            timeCount.textContent = "0" + addZero; // add 0 before single digit
        }
        if (time < 0) {
            clearInterval(counter);
            timeCount.textContent = "00";
            timeText.textContent = "Time Off";

            // Auto move or lock? Specification says "Automatically lock... Save as unanswered... Move to next"
            // Let's implement auto-lock and show Next button, or auto-next.
            // Requirement: "Move to the next question automatically."

            let correcAns = quizQuestions[que_count].answer;
            const allOptions = optionList.children.length;

            // Track unanswered
            let resultData = {
                question: quizQuestions[que_count].question,
                selected: null, // Unanswered
                correct: correcAns,
                isCorrect: false,
                timeTaken: 10
            };
            userAnswers.push(resultData);

            // Show correct answer
            for (let i = 0; i < allOptions; i++) {
                if (optionList.children[i].textContent == correcAns) {
                    optionList.children[i].setAttribute("class", "option correct");
                }
                optionList.children[i].classList.add("disabled");
            }

            // Wait a moment then go next
            setTimeout(() => {
                if (que_count < quizQuestions.length - 1) {
                    nextBtn.click(); // Simulate click to trigger next logic
                } else {
                    showResult();
                }
            }, 1000);
        }
    }
}

function startTimerLine(time) {
    // Progress bar animation
    // The width expands to 100% over 10 seconds (10000ms)
    // Update every 10ms -> 1000 steps roughly
    // Step size = 100% / 1000 = 0.1%

    // simpler CSS driven or JS interval?
    // Using JS for sync with timer
    // Reset width
    timeLine.style.width = "0%";
    let width = 0;
    counterLine = setInterval(timer, 10); // Run every 10ms for smooth update? 
    // Actually, since I put transition in CSS (linear 1s... wait, CSS had 1s transition, that might conflict).
    // Let's override CSS transition for JS control or use CSS animation.
    // Let's use simple frame update.

    function timer() {
        width += 100 / (1000); // 100% / (10s * 100steps/s = 1000)
        timeLine.style.width = width + "%";
        if (width >= 100) {
            clearInterval(counterLine);
        }
    }
}

function queCounter(index) {
    let totalQueCounTag = '<span><p>' + index + '</p> of <p>' + quizQuestions.length + '</p> Questions</span>';
    questionCounter.innerHTML = totalQueCounTag;
}
