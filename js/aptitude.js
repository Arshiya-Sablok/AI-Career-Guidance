const questionBank = [

    {
        category: "Numerical Ability",
        question: "What is 20% of 150?",
        options: ["20", "25", "30", "35"],
        answer: 2,
        explanation: "20% of 150 = 20/100 × 150 = 30."
    },

    {
        category: "Logical Reasoning",
        question: "Find the next number: 2, 4, 8, 16, ?",
        options: ["20", "24", "32", "36"],
        answer: 2,
        explanation: "Each number is multiplied by 2. Therefore, 16 × 2 = 32."
    },

    {
        category: "Numerical Ability",
        question: "If 5 pens cost ₹50, what is the cost of 8 pens?",
        options: ["₹60", "₹70", "₹80", "₹90"],
        answer: 2,
        explanation: "One pen costs ₹10, therefore 8 pens cost ₹80."
    },

    {
        category: "Logical Reasoning",
        question: "If CAT is coded as DBU, how is DOG coded?",
        options: ["EPH", "EOH", "DPG", "FPH"],
        answer: 0,
        explanation: "Each letter is moved one position forward: D→E, O→P, G→H."
    },

    {
        category: "Verbal Reasoning",
        question: "Choose the word closest in meaning to 'Rapid'.",
        options: ["Slow", "Quick", "Weak", "Late"],
        answer: 1,
        explanation: "Rapid means quick or fast."
    },

    {
        category: "Numerical Ability",
        question: "What is the average of 10, 20 and 30?",
        options: ["15", "20", "25", "30"],
        answer: 1,
        explanation: "(10 + 20 + 30) / 3 = 20."
    },

    {
        category: "Logical Reasoning",
        question: "Which number does not belong? 3, 6, 9, 12, 14",
        options: ["3", "6", "12", "14"],
        answer: 3,
        explanation: "All numbers except 14 are multiples of 3."
    },

    {
        category: "Problem Solving",
        question: "A train travels 60 km in 1 hour. How far will it travel in 3 hours?",
        options: ["120 km", "150 km", "180 km", "200 km"],
        answer: 2,
        explanation: "Distance = Speed × Time = 60 × 3 = 180 km."
    },

    {
        category: "Verbal Reasoning",
        question: "Choose the opposite of 'Ancient'.",
        options: ["Old", "Modern", "Historic", "Traditional"],
        answer: 1,
        explanation: "The opposite of ancient is modern."
    },

    {
        category: "Problem Solving",
        question: "If a shirt costs ₹800 and has a 10% discount, what is the final price?",
        options: ["₹700", "₹720", "₹740", "₹760"],
        answer: 1,
        explanation: "10% of ₹800 = ₹80. Final price = ₹800 - ₹80 = ₹720."
    },

    {
        category: "Numerical Ability",
        question: "What is 15 × 6?",
        options: ["80", "90", "100", "110"],
        answer: 1,
        explanation: "15 × 6 = 90."
    },

    {
        category: "Logical Reasoning",
        question: "Complete the pattern: A, C, E, G, ?",
        options: ["H", "I", "J", "K"],
        answer: 1,
        explanation: "The pattern skips one letter each time: A, C, E, G, I."
    }

];


const totalQuestions = 10;

let selectedQuestions = [];

let currentQuestion = 0;

let userAnswers = [];

let timeLeft = 600;


function shuffleArray(array) {

    const shuffled = [...array];

    for (
        let i = shuffled.length - 1;
        i > 0;
        i--
    ) {

        const j =
            Math.floor(
                Math.random() * (i + 1)
            );

        [
            shuffled[i],
            shuffled[j]
        ] =
        [
            shuffled[j],
            shuffled[i]
        ];

    }

    return shuffled;

}


selectedQuestions =
    shuffleArray(questionBank)
    .slice(0, totalQuestions);


userAnswers =
    new Array(totalQuestions).fill(null);


    const questionText =
    document.getElementById("questionText");

const optionsContainer =
    document.getElementById("optionsContainer");

const questionCategory =
    document.getElementById("questionCategory");

const questionCounter =
    document.getElementById("questionCounter");

const progressBar =
    document.getElementById("testProgressBar");

const previousButton =
    document.getElementById("previousButton");

const nextButton =
    document.getElementById("nextButton");

const timer =
    document.getElementById("timer");


function loadQuestion() {

    const question =
        selectedQuestions[currentQuestion];


    questionText.textContent =
        question.question;


    questionCategory.textContent =
        question.category;


    questionCounter.textContent =
        `Question ${currentQuestion + 1} of ${totalQuestions}`;


    progressBar.style.width =
        `${((currentQuestion + 1) / totalQuestions) * 100}%`;


    optionsContainer.innerHTML = "";


    question.options.forEach(
        (option, index) => {

            const optionElement =
                document.createElement("div");


            optionElement.className =
                "option";


            if (
                userAnswers[currentQuestion] ===
                index
            ) {

                optionElement.classList.add(
                    "selected"
                );

            }


            optionElement.innerHTML = `

                <span class="option-letter">
                    ${String.fromCharCode(65 + index)}
                </span>

                <span>
                    ${option}
                </span>

            `;


            optionElement.addEventListener(
                "click",
                function() {

                    userAnswers[currentQuestion] =
                        index;


                    document
                        .querySelectorAll(".option")
                        .forEach(
                            item =>
                                item.classList.remove(
                                    "selected"
                                )
                        );


                    optionElement.classList.add(
                        "selected"
                    );

                }
            );


            optionsContainer.appendChild(
                optionElement
            );

        }
    );


    previousButton.disabled =
        currentQuestion === 0;


    if (
        currentQuestion ===
        totalQuestions - 1
    ) {

        nextButton.textContent =
            "Submit Test ✓";

    } else {

        nextButton.textContent =
            "Next →";

    }

}


previousButton.addEventListener(
    "click",
    function() {

        if (currentQuestion > 0) {

            currentQuestion--;

            loadQuestion();

        }

    }
);


nextButton.addEventListener(
    "click",
    function() {

        if (
            userAnswers[currentQuestion] ===
            null
        ) {

            alert(
                "Please select an answer before continuing."
            );

            return;

        }


        if (
            currentQuestion <
            totalQuestions - 1
        ) {

            currentQuestion++;

            loadQuestion();

        } else {

            finishTest();

        }

    }
);


function startTimer() {

    const interval =
        setInterval(
            function() {

                const minutes =
                    Math.floor(
                        timeLeft / 60
                    );

                const seconds =
                    timeLeft % 60;


                timer.textContent =
                    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;


                timeLeft--;


                if (timeLeft < 0) {

                    clearInterval(interval);

                    finishTest();

                }

            },
            1000
        );

}


function finishTest() {

    let score = 0;


    selectedQuestions.forEach(
        (question, index) => {

            if (
                userAnswers[index] ===
                question.answer
            ) {

                score++;

            }

        }
    );


    const scorePercentage =
        Math.round(
            (score / totalQuestions) * 100
        );


    const wrongQuestions =
        selectedQuestions
            .map(
                (question, index) => {

                    if (
                        userAnswers[index] !==
                        question.answer
                    ) {

                        return {

                            question:
                                question.question,

                            options:
                                question.options,

                            userAnswer:
                                userAnswers[index],

                            correctAnswer:
                                question.answer,

                            explanation:
                                question.explanation,

                            category:
                                question.category

                        };

                    }

                }
            )
            .filter(
                question =>
                    question !== undefined
            );


    localStorage.setItem(
        "aptitudeScore",
        scorePercentage
    );


    localStorage.setItem(
        "aptitudeWrongQuestions",
        JSON.stringify(
            wrongQuestions
        )
    );


    localStorage.setItem(
        "aptitudeTotal",
        totalQuestions
    );


    window.location.href =
        "aptitude-result.html";

}


loadQuestion();

startTimer();