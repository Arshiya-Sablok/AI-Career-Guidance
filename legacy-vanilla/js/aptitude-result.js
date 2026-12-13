const score =
    Number(
        localStorage.getItem("aptitudeScore")
    ) || 0;


const total =
    Number(
        localStorage.getItem("aptitudeTotal")
    ) || 10;


const wrongQuestions =
    JSON.parse(
        localStorage.getItem(
            "aptitudeWrongQuestions"
        )
    ) || [];


const wrongCount =
    wrongQuestions.length;


const correctCount =
    total - wrongCount;


document.getElementById(
    "finalScore"
).textContent =
    score;


document.getElementById(
    "correctCount"
).textContent =
    correctCount;


document.getElementById(
    "wrongCount"
).textContent =
    wrongCount;


document.getElementById(
    "totalCount"
).textContent =
    total;


const wrongContainer =
    document.getElementById(
        "wrongQuestions"
    );


if (wrongQuestions.length === 0) {

    wrongContainer.innerHTML = `

        <div class="wrong-question">

            <h3>
                🎉 Excellent!
            </h3>

            <p>
                You answered every question correctly.
            </p>

        </div>

    `;

} else {

    wrongQuestions.forEach(
        (item, index) => {

            const userAnswer =
                item.userAnswer === null
                    ? "Not Answered"
                    : item.options[
                        item.userAnswer
                    ];


            const correctAnswer =
                item.options[
                    item.correctAnswer
                ];


            const card =
                document.createElement("div");


            card.className =
                "wrong-question";


            card.innerHTML = `

                <h3>
                    ${index + 1}.
                    ${item.question}
                </h3>

                <div class="wrong-answer">
                    ❌ Your Answer:
                    <strong>
                        ${userAnswer}
                    </strong>
                </div>

                <div class="correct-answer">
                    ✅ Correct Answer:
                    <strong>
                        ${correctAnswer}
                    </strong>
                </div>

                <div class="explanation">

                    <strong>
                        Explanation:
                    </strong>

                    ${item.explanation}

                </div>

            `;


            wrongContainer.appendChild(
                card
            );

        }
    );

}