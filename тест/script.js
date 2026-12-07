
const questions = [
    {
        question: "What is the capital city of the United States?",
        answers: ["New York", "Washington, D.C.", "Los Angeles", "Chicago"],
        correct: 1
    },
    {
        question: "Which famous landmark is located in London?",
        answers: ["Eiffel Tower", "Big Ben", "Colosseum", "Statue of Liberty"],
        correct: 1
    },
    {
        question: "What is the capital of the United Kingdom?",
        answers: ["London", "Manchester", "Liverpool", "Edinburgh"],
        correct: 0
    },
    {
        question: "Which country is famous for the Sydney Opera House?",
        answers: ["Canada", "Australia", "New Zealand", "Ireland"],
        correct: 1
    },
    {
        question: "What is the capital city of Canada?",
        answers: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
        correct: 2
    },
    {
        question: "Which famous statue is located in New York?",
        answers: ["Christ the Redeemer", "Statue of Liberty", "The Thinker", "David"],
        correct: 1
    },
    {
        question: "What is the capital of Australia?",
        answers: ["Sydney", "Melbourne", "Canberra", "Perth"],
        correct: 2
    },
    {
        question: "Which country is famous for the Great Barrier Reef?",
        answers: ["Ireland", "Canada", "Australia", "New Zealand"],
        correct: 2
    },
    {
        question: "What is the capital of New Zealand?",
        answers: ["Auckland", "Wellington", "Christchurch", "Hamilton"],
        correct: 1
    },
    {
        question: "Which landmark is located in Scotland?",
        answers: ["Edinburgh Castle", "Big Ben", "Sydney Opera House", "CN Tower"],
        correct: 0
    },
    {
        question: "Which country is famous for Niagara Falls?",
        answers: ["Canada", "Ireland", "South Africa", "New Zealand"],
        correct: 0
    },
    {
        question: "What is the capital of Ireland?",
        answers: ["Cork", "Galway", "Dublin", "Belfast"],
        correct: 2
    },
    {
        question: "Which animal is a famous symbol of Australia?",
        answers: ["Panda", "Kangaroo", "Tiger", "Polar Bear"],
        correct: 1
    },
    {
        question: "What is the legislative capital of South Africa?",
        answers: ["Pretoria", "Cape Town", "Johannesburg", "Durban"],
        correct: 1
    },
    {
        question: "Which country is famous for the Statue of Liberty?",
        answers: ["United Kingdom", "Canada", "United States", "Australia"],
        correct: 2
    }
];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const reviewScreen = document.getElementById("review-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const restartBtn = document.getElementById("restart-btn");

const reviewBtn = document.getElementById("review-btn");
const reviewRestartBtn = document.getElementById("review-restart-btn");
const backResultBtn = document.getElementById("back-result-btn");

const questionText = document.getElementById("question-text");
const answersBox = document.getElementById("answers");

const questionNumber = document.getElementById("question-number");
const progress = document.getElementById("progress");
const timerDisplay = document.getElementById("timer");
const answeredCount = document.getElementById("answered-count");

let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);

let timeLeft = 600;
let timerInterval;
let finished = false;

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
prevBtn.addEventListener("click", previousQuestion);

restartBtn.addEventListener("click", restartQuiz);
reviewRestartBtn.addEventListener("click", restartQuiz);

reviewBtn.addEventListener("click", showReview);
backResultBtn.addEventListener("click", () => {
    reviewScreen.classList.remove("active");
    resultScreen.classList.add("active");
});

function showScreen(screen) {
    document.querySelectorAll(".screen").forEach(item => {
        item.classList.remove("active");
    });

    screen.classList.add("active");
}

function startQuiz() {
    currentQuestion = 0;
    userAnswers = new Array(questions.length).fill(null);

    timeLeft = 600;
    finished = false;

    showScreen(quizScreen);

    showQuestion();
    updateTimer();

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimer();

        if (timeLeft <= 0) {
            finishQuiz();
        }
    }, 1000);
}

function showQuestion() {
    const q = questions[currentQuestion];

    questionText.textContent = q.question;

    questionNumber.textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    progress.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    answersBox.innerHTML = "";

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = answer;

        if (userAnswers[currentQuestion] === index) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => {
            userAnswers[currentQuestion] = index;
            showQuestion();
        });

        answersBox.appendChild(button);
    });

    prevBtn.disabled = currentQuestion === 0;

    nextBtn.textContent =
        currentQuestion === questions.length - 1
            ? "Finish Quiz ✓"
            : "Next →";

    updateAnsweredCount();
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        finishQuiz();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
}

function updateAnsweredCount() {
    const count = userAnswers.filter(a => a !== null).length;

    answeredCount.textContent =
        `Answered: ${count} / ${questions.length}`;
}

function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function finishQuiz() {
    if (finished) return;

    finished = true;
    clearInterval(timerInterval);

    let score = 0;

    questions.forEach((q, index) => {
        if (userAnswers[index] === q.correct) {
            score++;
        }
    });

    const percentage = Math.round(
        (score / questions.length) * 100
    );

    const elapsed = 600 - timeLeft;
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;

    document.getElementById("final-score").textContent =
        `${score} / ${questions.length}`;

    document.getElementById("final-percent").textContent =
        `${percentage}%`;

    document.getElementById("final-time").textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    let message;

    if (percentage >= 90) {
        message = "Excellent! You are a geography expert! 🌟";
    } else if (percentage >= 70) {
        message = "Great job! You know a lot about these countries! 🎉";
    } else if (percentage >= 50) {
        message = "Good effort! Keep learning and improving! 👍";
    } else {
        message = "Keep practicing! You can do better next time! 💪";
    }

    document.getElementById("result-message").textContent = message;

    showScreen(resultScreen);
}

// SHOW CORRECT AND INCORRECT ANSWERS

function showReview() {
    const reviewList = document.getElementById("review-list");

    reviewList.innerHTML = "";

    questions.forEach((q, index) => {
        const card = document.createElement("div");
        card.className = "review-card";

        const questionTitle = document.createElement("h3");
        questionTitle.textContent =
            `${index + 1}. ${q.question}`;

        const userAnswer = document.createElement("p");
        const correctAnswer = document.createElement("p");

        const selected = userAnswers[index];

        if (selected === q.correct) {
            userAnswer.className = "correct";
            userAnswer.textContent =
                `✓ Your answer: ${q.answers[q.correct]}`;
        } else if (selected === null) {
            userAnswer.className = "skipped";
            userAnswer.textContent =
                "○ Your answer: Not answered";
        } else {
            userAnswer.className = "wrong";
            userAnswer.textContent =
                `✗ Your answer: ${q.answers[selected]}`;
        }

        correctAnswer.className = "correct";
        correctAnswer.textContent =
            `✓ Correct answer: ${q.answers[q.correct]}`;

        card.appendChild(questionTitle);
        card.appendChild(userAnswer);
        card.appendChild(correctAnswer);

        reviewList.appendChild(card);
    });

    showScreen(reviewScreen);
}

// RESTART QUIZ

function restartQuiz() {
    clearInterval(timerInterval);

    currentQuestion = 0;
    userAnswers = new Array(questions.length).fill(null);

    timeLeft = 600;
    finished = false;

    showScreen(startScreen);
}
