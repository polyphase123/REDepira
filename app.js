// EPIRA MCQ Quiz Controller Logic

document.addEventListener("DOMContentLoaded", () => {
    // State Variables
    let quizQuestions = [];
    let currentQuestionIndex = 0;
    let score = 0;
    let skips = 0;
    let answersHistory = []; // Tracks: { question, userChoice, isCorrect, timedOut }
    
    let timerSetting = "30"; // Default: 30 seconds
    let timeLeft = 30;
    let timerInterval = null;
    
    let quizStartTime = null;
    let quizEndTime = null;

    // DOM Elements
    const themeToggleBtn = document.getElementById("theme-toggle");
    
    // Screens
    const welcomeScreen = document.getElementById("welcome-screen");
    const quizScreen = document.getElementById("quiz-screen");
    const resultsScreen = document.getElementById("results-screen");
    
    // Setup inputs
    const difficultySelect = document.getElementById("difficulty-select");
    const timerSelect = document.getElementById("timer-select");
    const countSelect = document.getElementById("count-select");
    const startBtn = document.getElementById("start-btn");
    
    // Quiz View elements
    const progressBar = document.getElementById("progress-bar");
    const questionIndexLabel = document.getElementById("question-index-label");
    const categoryBadge = document.getElementById("category-badge");
    const difficultyBadge = document.getElementById("difficulty-badge");
    const timerLabel = document.getElementById("timer-label");
    const scoreLabel = document.getElementById("score-label");
    const questionText = document.getElementById("question-text");
    const optionButtons = document.querySelectorAll(".option-btn");
    const skipBtn = document.getElementById("skip-btn");
    const nextBtn = document.getElementById("next-btn");
    const explanationBox = document.getElementById("explanation-box");
    const explanationText = document.getElementById("explanation-text");
    
    // Results View elements
    const resultScorePercent = document.getElementById("result-score-percent");
    const resultScoreRatio = document.getElementById("result-score-ratio");
    const gaugeProgress = document.getElementById("gauge-progress");
    const statCorrect = document.getElementById("stat-correct");
    const statSkipped = document.getElementById("stat-skipped");
    const statTime = document.getElementById("stat-time");
    const statGrade = document.getElementById("stat-grade");
    const restartBtn = document.getElementById("restart-btn");
    const toggleReviewBtn = document.getElementById("toggle-review-btn");
    const reviewContainer = document.getElementById("review-container");
    const reviewList = document.getElementById("review-list");

    // Initialize Theme
    const savedTheme = localStorage.getItem("quiz-theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);

    // Theme Toggle Handler
    themeToggleBtn.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("quiz-theme", newTheme);
    });

    // Helper: Fisher-Yates Shuffle
    function shuffleArray(array) {
        let currentIndex = array.length, randomIndex;
        while (currentIndex !== 0) {
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;
            [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
        }
        return array;
    }

    // Start Quiz Button click handler
    startBtn.addEventListener("click", () => {
        const difficulty = difficultySelect.value;
        timerSetting = timerSelect.value;
        const countRequested = parseInt(countSelect.value, 10);

        // Filter questions by difficulty
        let pool = [];
        if (difficulty === "all") {
            pool = [...QUIZ_QUESTIONS];
        } else {
            pool = QUIZ_QUESTIONS.filter(q => q.difficulty.toLowerCase() === difficulty.toLowerCase());
        }

        if (pool.length === 0) {
            alert("No questions found for the selected configuration!");
            return;
        }

        // Shuffle pool
        shuffleArray(pool);

        // Pick requested length
        const finalCount = Math.min(countRequested, pool.length);
        quizQuestions = pool.slice(0, finalCount);

        // Reset Quiz State
        currentQuestionIndex = 0;
        score = 0;
        skips = 0;
        answersHistory = [];
        quizStartTime = Date.now();

        // Switch to Quiz Screen
        welcomeScreen.classList.remove("active");
        resultsScreen.classList.remove("active");
        quizScreen.classList.add("active");

        loadQuestion();
    });

    // Load Question to UI
    function loadQuestion() {
        if (currentQuestionIndex >= quizQuestions.length) {
            endQuiz();
            return;
        }

        // Reset elements
        clearInterval(timerInterval);
        explanationBox.style.display = "none";
        nextBtn.style.display = "none";
        skipBtn.style.display = "inline-flex";
        
        optionButtons.forEach(btn => {
            btn.className = "option-btn";
            btn.disabled = false;
        });

        // Get question details
        const q = quizQuestions[currentQuestionIndex];
        
        // Update Labels
        questionText.textContent = q.question;
        document.getElementById("option-a-text").textContent = q.options.A;
        document.getElementById("option-b-text").textContent = q.options.B;
        document.getElementById("option-c-text").textContent = q.options.C;
        document.getElementById("option-d-text").textContent = q.options.D;

        // Progress
        const progressPercentage = (currentQuestionIndex / quizQuestions.length) * 100;
        progressBar.style.width = `${progressPercentage}%`;
        questionIndexLabel.textContent = `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
        scoreLabel.textContent = `Score: ${score}`;

        // Tags
        categoryBadge.textContent = q.category || "General";
        difficultyBadge.className = `difficulty-tag ${q.difficulty.toLowerCase()}`;
        difficultyBadge.textContent = q.difficulty;

        // Setup Timer
        const timerBox = document.querySelector(".timer-box");
        timerBox.classList.remove("warning");

        if (timerSetting === "off") {
            timerLabel.textContent = "No Timer";
            timeLeft = 99999;
        } else {
            timeLeft = parseInt(timerSetting, 10);
            timerLabel.textContent = `${timeLeft}s`;
            
            // Start Interval
            timerInterval = setInterval(() => {
                timeLeft--;
                timerLabel.textContent = `${timeLeft}s`;
                
                if (timeLeft <= 5) {
                    timerBox.classList.add("warning");
                }
                
                if (timeLeft <= 0) {
                    handleTimeout();
                }
            }, 1000);
        }
    }

    // Handles user answer selection
    optionButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            if (nextBtn.style.display === "block" || nextBtn.style.display === "inline-flex") return; // Question already answered
            
            clearInterval(timerInterval);
            const userChoice = btn.getAttribute("data-letter");
            const q = quizQuestions[currentQuestionIndex];
            const isCorrect = userChoice === q.answer;

            // Mark user choice and disable options
            optionButtons.forEach(b => {
                b.disabled = true;
                const letter = b.getAttribute("data-letter");
                if (letter === q.answer) {
                    b.classList.add("correct");
                } else if (letter === userChoice) {
                    b.classList.add("incorrect");
                }
            });

            if (isCorrect) {
                score++;
                scoreLabel.textContent = `Score: ${score}`;
            }

            // Save to history
            answersHistory.push({
                question: q,
                userChoice: userChoice,
                isCorrect: isCorrect,
                timedOut: false
            });

            // Show explanation
            showExplanation(q.explanation);
        });
    });

    // Handle when timer expires
    function handleTimeout() {
        clearInterval(timerInterval);
        const q = quizQuestions[currentQuestionIndex];

        // Disable options and highlight correct one
        optionButtons.forEach(b => {
            b.disabled = true;
            if (b.getAttribute("data-letter") === q.answer) {
                b.classList.add("correct");
            }
        });

        // Save to history
        answersHistory.push({
            question: q,
            userChoice: null,
            isCorrect: false,
            timedOut: true
        });

        // Show explanation with Timeout notice
        showExplanation("⏳ Time's up! " + q.explanation);
    }

    // Skip question click handler
    skipBtn.addEventListener("click", () => {
        clearInterval(timerInterval);
        const q = quizQuestions[currentQuestionIndex];
        skips++;

        answersHistory.push({
            question: q,
            userChoice: "SKIP",
            isCorrect: false,
            timedOut: false
        });

        // Skip to next question immediately without showing explanation
        currentQuestionIndex++;
        loadQuestion();
    });

    // Reveal explanation and update navigation buttons
    function showExplanation(text) {
        explanationText.textContent = text;
        explanationBox.style.display = "block";
        
        skipBtn.style.display = "none";
        nextBtn.style.display = "inline-flex";
    }

    // Next Question click handler
    nextBtn.addEventListener("click", () => {
        currentQuestionIndex++;
        loadQuestion();
    });

    // End Quiz: Calculate stats and transition to results
    function endQuiz() {
        clearInterval(timerInterval);
        quizEndTime = Date.now();
        
        const totalQuestions = quizQuestions.length;
        const correctCount = score;
        const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
        
        // Calculate Time spent
        const timeSpentMs = quizEndTime - quizStartTime;
        const totalSeconds = Math.floor(timeSpentMs / 1000);
        const minutes = Math.floor(totalSeconds / 65);
        const seconds = totalSeconds % 65;
        
        // Gauge display animation
        resultScorePercent.textContent = `${accuracy}%`;
        resultScoreRatio.textContent = `${correctCount}/${totalQuestions}`;
        
        // Circle stroke offset (radius is 45, circumference is 2 * PI * 45 = ~283)
        const circumference = 283;
        const offset = circumference - (circumference * accuracy) / 100;
        gaugeProgress.style.strokeDashoffset = offset;

        // Statistics
        statCorrect.textContent = correctCount;
        statSkipped.textContent = skips;
        statTime.textContent = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;

        // Calculate Grade/Rating
        let grade = "Novice";
        let gradeColorClass = "text-muted";
        if (accuracy >= 95) {
            grade = "EPIRA Master 🏆";
            gradeColorClass = "text-accent";
        } else if (accuracy >= 85) {
            grade = "Expert Analyst";
            gradeColorClass = "text-accent";
        } else if (accuracy >= 70) {
            grade = "Practitioner";
            gradeColorClass = "text-success";
        } else if (accuracy >= 50) {
            grade = "Apprentice";
            gradeColorClass = "text-warning";
        } else {
            grade = "Novice Reviewer";
            gradeColorClass = "text-danger";
        }
        
        statGrade.textContent = grade;
        statGrade.className = `stat-value ${gradeColorClass}`;

        // Collapse Review section
        reviewContainer.style.display = "none";
        toggleReviewBtn.querySelector("span").textContent = "Review Answers";

        // Transition screens
        quizScreen.classList.remove("active");
        resultsScreen.classList.add("active");
    }

    // Try Again / Restart
    restartBtn.addEventListener("click", () => {
        resultsScreen.classList.remove("active");
        welcomeScreen.classList.add("active");
    });

    // Toggle Review Section
    toggleReviewBtn.addEventListener("click", () => {
        if (reviewContainer.style.display === "none") {
            renderReviewList();
            reviewContainer.style.display = "block";
            toggleReviewBtn.querySelector("span").textContent = "Hide Review";
            // Smooth scroll to review
            setTimeout(() => {
                reviewContainer.scrollIntoView({ behavior: "smooth" });
            }, 100);
        } else {
            reviewContainer.style.display = "none";
            toggleReviewBtn.querySelector("span").textContent = "Review Answers";
        }
    });

    // Render summary review of questions answered
    function renderReviewList() {
        reviewList.innerHTML = "";
        
        answersHistory.forEach((hist, index) => {
            const item = document.createElement("div");
            item.className = "review-item";

            // Status badges
            let statusBadge = "";
            let compareHtml = "";
            
            if (hist.userChoice === "SKIP") {
                statusBadge = `<span class="difficulty-tag medium">Skipped</span>`;
                compareHtml = `
                    <div class="review-ans-box skipped-choice">
                        <strong>Your Choice:</strong> Skipped Question
                    </div>
                    <div class="review-ans-box correct-choice">
                        <strong>Correct Answer:</strong> Option ${hist.question.answer}: ${hist.question.options[hist.question.answer]}
                    </div>
                `;
            } else if (hist.timedOut) {
                statusBadge = `<span class="difficulty-tag hard">Timed Out</span>`;
                compareHtml = `
                    <div class="review-ans-box user-choice wrong">
                        <strong>Your Choice:</strong> ⏳ Time Expired
                    </div>
                    <div class="review-ans-box correct-choice">
                        <strong>Correct Answer:</strong> Option ${hist.question.answer}: ${hist.question.options[hist.question.answer]}
                    </div>
                `;
            } else if (hist.isCorrect) {
                statusBadge = `<span class="difficulty-tag easy">Correct</span>`;
                compareHtml = `
                    <div class="review-ans-box user-choice correct">
                        <strong>Your Choice:</strong> Option ${hist.userChoice}: ${hist.question.options[hist.userChoice]}
                    </div>
                `;
            } else {
                statusBadge = `<span class="difficulty-tag hard">Incorrect</span>`;
                compareHtml = `
                    <div class="review-ans-box user-choice wrong">
                        <strong>Your Choice:</strong> Option ${hist.userChoice}: ${hist.question.options[hist.userChoice]}
                    </div>
                    <div class="review-ans-box correct-choice">
                        <strong>Correct Answer:</strong> Option ${hist.question.answer}: ${hist.question.options[hist.question.answer]}
                    </div>
                `;
            }

            item.innerHTML = `
                <div class="review-item-header">
                    <span class="review-q-num">Question ${index + 1} (${hist.question.difficulty.toUpperCase()})</span>
                    ${statusBadge}
                </div>
                <div class="review-q-text">${hist.question.question}</div>
                <div class="review-answers-compare">
                    ${compareHtml}
                </div>
                <div class="explanation-box" style="display: block;">
                    <div class="explanation-header">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="info-icon" style="width: 14px; height: 14px;">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="16" x2="12" y2="12"></line>
                            <line x1="12" y1="8" x2="12.01" y2="8"></line>
                        </svg>
                        <strong>Explanation:</strong>
                    </div>
                    <p>${hist.question.explanation}</p>
                </div>
            `;
            reviewList.appendChild(item);
        });
    }
});
