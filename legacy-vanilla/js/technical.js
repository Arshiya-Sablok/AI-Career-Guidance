const studentCourse =
    localStorage.getItem("studentCourse") ||
    localStorage.getItem("course") ||
    "CSE";


    const technicalQuestionBanks = {

    CSE: [

        {
            category: "Programming",
            question: "Which data structure follows the LIFO principle?",
            options: [
                "Queue",
                "Stack",
                "Array",
                "Linked List"
            ],
            answer: 1,
            explanation:
                "A Stack follows LIFO, meaning Last In, First Out."
        },

        {
            category: "Programming",
            question: "Which language is commonly used for object-oriented programming?",
            options: [
                "Java",
                "HTML",
                "CSS",
                "SQL"
            ],
            answer: 0,
            explanation:
                "Java is a popular object-oriented programming language."
        },

        {
            category: "DBMS",
            question: "Which key uniquely identifies a record in a table?",
            options: [
                "Foreign Key",
                "Primary Key",
                "Candidate Key",
                "Composite Key"
            ],
            answer: 1,
            explanation:
                "A Primary Key uniquely identifies each record in a relational table."
        },

        {
            category: "Operating Systems",
            question: "Which of the following is an operating system?",
            options: [
                "MySQL",
                "Linux",
                "HTML",
                "Python"
            ],
            answer: 1,
            explanation:
                "Linux is an operating system."
        },

        {
            category: "Computer Networks",
            question: "What does IP stand for?",
            options: [
                "Internet Protocol",
                "Internal Program",
                "Internet Program",
                "Information Protocol"
            ],
            answer: 0,
            explanation:
                "IP stands for Internet Protocol."
        },

        {
            category: "Programming",
            question: "Which symbol is commonly used for comments in Java?",
            options: [
                "//",
                "##",
                "<!--",
                "**"
            ],
            answer: 0,
            explanation:
                "Java uses // for single-line comments."
        },

        {
            category: "DBMS",
            question: "What does SQL stand for?",
            options: [
                "Structured Query Language",
                "Simple Query Language",
                "System Query Language",
                "Structured Question Language"
            ],
            answer: 0,
            explanation:
                "SQL stands for Structured Query Language."
        },

        {
            category: "Data Structures",
            question: "Which data structure follows FIFO?",
            options: [
                "Stack",
                "Queue",
                "Tree",
                "Graph"
            ],
            answer: 1,
            explanation:
                "A Queue follows FIFO: First In, First Out."
        },

        {
            category: "Algorithms",
            question: "Which algorithm is commonly used for finding the shortest path?",
            options: [
                "Binary Search",
                "Dijkstra's Algorithm",
                "Bubble Sort",
                "Linear Search"
            ],
            answer: 1,
            explanation:
                "Dijkstra's algorithm is used to find shortest paths in weighted graphs."
        },

        {
            category: "Web Development",
            question: "Which language is primarily used to structure web pages?",
            options: [
                "Java",
                "Python",
                "HTML",
                "SQL"
            ],
            answer: 2,
            explanation:
                "HTML provides the structure of web pages."
        },

        {
            category: "Programming",
            question: "What is the extension of a Java source file?",
            options: [
                ".class",
                ".java",
                ".js",
                ".jav"
            ],
            answer: 1,
            explanation:
                "Java source files use the .java extension."
        },

        {
            category: "DBMS",
            question: "Which command is used to retrieve data from a database?",
            options: [
                "INSERT",
                "UPDATE",
                "SELECT",
                "DELETE"
            ],
            answer: 2,
            explanation:
                "SELECT is used to retrieve data from a database."
        }

    ],


    AIML: [

        {
            category: "Machine Learning",
            question: "Which type of learning uses labelled data?",
            options: [
                "Unsupervised Learning",
                "Supervised Learning",
                "Reinforcement Learning",
                "Random Learning"
            ],
            answer: 1,
            explanation:
                "Supervised learning uses labelled input-output data."
        },

        {
            category: "Machine Learning",
            question: "Which algorithm is commonly used for classification?",
            options: [
                "Logistic Regression",
                "K-Means",
                "PCA",
                "Apriori"
            ],
            answer: 0,
            explanation:
                "Logistic Regression is commonly used for binary and multiclass classification."
        },

        {
            category: "Python",
            question: "Which library is commonly used for data manipulation in Python?",
            options: [
                "Pandas",
                "Flask",
                "Django",
                "Tkinter"
            ],
            answer: 0,
            explanation:
                "Pandas provides powerful data manipulation and analysis tools."
        },

        {
            category: "Machine Learning",
            question: "What is the purpose of a training dataset?",
            options: [
                "To train the model",
                "To delete the model",
                "To create a database",
                "To display results only"
            ],
            answer: 0,
            explanation:
                "The training dataset is used to learn patterns and relationships."
        },

        {
            category: "AI",
            question: "What does AI stand for?",
            options: [
                "Automated Information",
                "Artificial Intelligence",
                "Advanced Internet",
                "Artificial Integration"
            ],
            answer: 1,
            explanation:
                "AI stands for Artificial Intelligence."
        },

        {
            category: "Statistics",
            question: "Which measure represents the middle value of sorted data?",
            options: [
                "Mean",
                "Mode",
                "Median",
                "Variance"
            ],
            answer: 2,
            explanation:
                "The Median is the middle value after sorting the data."
        },

        {
            category: "Machine Learning",
            question: "Which algorithm is used for clustering?",
            options: [
                "Linear Regression",
                "K-Means",
                "Logistic Regression",
                "Decision Tree"
            ],
            answer: 1,
            explanation:
                "K-Means is an unsupervised clustering algorithm."
        },

        {
            category: "Python",
            question: "Which symbol is used to create a list in Python?",
            options: [
                "()",
                "{}",
                "[]",
                "<>"
            ],
            answer: 2,
            explanation:
                "Python lists are created using square brackets []."
        },

        {
            category: "Machine Learning",
            question: "What does overfitting mean?",
            options: [
                "Model performs well only on training data",
                "Model cannot learn",
                "Dataset is empty",
                "Model has no features"
            ],
            answer: 0,
            explanation:
                "Overfitting occurs when a model learns the training data too closely and performs poorly on unseen data."
        },

        {
            category: "Data Science",
            question: "Which library is commonly used for numerical computing in Python?",
            options: [
                "NumPy",
                "Flask",
                "BeautifulSoup",
                "Django"
            ],
            answer: 0,
            explanation:
                "NumPy provides arrays and numerical computing functionality."
        },

        {
            category: "Machine Learning",
            question: "Which metric is commonly used for classification?",
            options: [
                "Accuracy",
                "Mean Squared Error",
                "R-Squared only",
                "Euclidean Distance only"
            ],
            answer: 0,
            explanation:
                "Accuracy is a common classification evaluation metric."
        },

        {
            category: "Deep Learning",
            question: "What is a neural network inspired by?",
            options: [
                "Database tables",
                "The human brain",
                "Computer networks",
                "Operating systems"
            ],
            answer: 1,
            explanation:
                "Artificial neural networks are loosely inspired by biological neural networks."
        }

    ],


    ECE: [

        {
            category: "Digital Electronics",
            question: "Which gate gives HIGH output only when both inputs are HIGH?",
            options: [
                "OR",
                "AND",
                "NOT",
                "XOR"
            ],
            answer: 1,
            explanation:
                "The AND gate outputs HIGH only when all inputs are HIGH."
        },

        {
            category: "Electronics",
            question: "What is the unit of resistance?",
            options: [
                "Volt",
                "Ampere",
                "Ohm",
                "Watt"
            ],
            answer: 2,
            explanation:
                "Electrical resistance is measured in Ohms."
        },

        {
            category: "Digital Electronics",
            question: "How many bits are present in one byte?",
            options: [
                "4",
                "8",
                "16",
                "32"
            ],
            answer: 1,
            explanation:
                "One byte contains 8 bits."
        },

        {
            category: "Communication",
            question: "What is modulation?",
            options: [
                "Changing a carrier signal according to information",
                "Deleting a signal",
                "Stopping transmission",
                "Converting AC to DC"
            ],
            answer: 0,
            explanation:
                "Modulation changes a carrier signal according to the information being transmitted."
        },

        {
            category: "Electronics",
            question: "Which component stores electrical charge?",
            options: [
                "Resistor",
                "Capacitor",
                "Diode",
                "Transistor"
            ],
            answer: 1,
            explanation:
                "A capacitor stores electrical energy in an electric field."
        },

        {
            category: "Digital Electronics",
            question: "Which number system uses only 0 and 1?",
            options: [
                "Decimal",
                "Binary",
                "Octal",
                "Hexadecimal"
            ],
            answer: 1,
            explanation:
                "Binary uses only the digits 0 and 1."
        },

        {
            category: "Electronics",
            question: "Which component allows current to flow mainly in one direction?",
            options: [
                "Capacitor",
                "Resistor",
                "Diode",
                "Inductor"
            ],
            answer: 2,
            explanation:
                "A diode primarily allows current to flow in one direction."
        },

        {
            category: "Signals",
            question: "What does frequency measure?",
            options: [
                "Cycles per second",
                "Voltage only",
                "Resistance",
                "Power"
            ],
            answer: 0,
            explanation:
                "Frequency measures the number of cycles occurring per second."
        },

        {
            category: "Electronics",
            question: "What is the unit of electric current?",
            options: [
                "Volt",
                "Ohm",
                "Ampere",
                "Watt"
            ],
            answer: 2,
            explanation:
                "Electric current is measured in amperes."
        },

        {
            category: "Digital Electronics",
            question: "Which gate is called an inverter?",
            options: [
                "AND",
                "OR",
                "NOT",
                "XOR"
            ],
            answer: 2,
            explanation:
                "The NOT gate reverses the input and is therefore called an inverter."
        },

        {
            category: "Electronics",
            question: "Which component is used for amplification?",
            options: [
                "Transistor",
                "Resistor",
                "Capacitor",
                "Switch"
            ],
            answer: 0,
            explanation:
                "Transistors can be used to amplify electrical signals."
        },

        {
            category: "Communication",
            question: "Which medium can transmit signals using light?",
            options: [
                "Copper wire",
                "Optical fiber",
                "Resistor",
                "Battery"
            ],
            answer: 1,
            explanation:
                "Optical fiber transmits information using light."
        }

    ],


    MECHANICAL: [

        {
            category: "Thermodynamics",
            question: "What is the SI unit of temperature?",
            options: [
                "Celsius",
                "Kelvin",
                "Fahrenheit",
                "Joule"
            ],
            answer: 1,
            explanation:
                "Kelvin is the SI base unit of thermodynamic temperature."
        },

        {
            category: "Mechanics",
            question: "What is the SI unit of force?",
            options: [
                "Joule",
                "Newton",
                "Watt",
                "Pascal"
            ],
            answer: 1,
            explanation:
                "Force is measured in Newtons."
        },

        {
            category: "Manufacturing",
            question: "Which process removes material using a rotating cutting tool?",
            options: [
                "Casting",
                "Milling",
                "Forging",
                "Welding"
            ],
            answer: 1,
            explanation:
                "Milling uses rotating cutting tools to remove material."
        },

        {
            category: "Thermodynamics",
            question: "What is the SI unit of energy?",
            options: [
                "Newton",
                "Joule",
                "Pascal",
                "Watt"
            ],
            answer: 1,
            explanation:
                "Energy is measured in Joules."
        },

        {
            category: "Engineering",
            question: "Which device converts mechanical energy into electrical energy?",
            options: [
                "Motor",
                "Generator",
                "Pump",
                "Compressor"
            ],
            answer: 1,
            explanation:
                "A generator converts mechanical energy into electrical energy."
        },

        {
            category: "Manufacturing",
            question: "Which process joins two metals using heat?",
            options: [
                "Welding",
                "Casting",
                "Grinding",
                "Turning"
            ],
            answer: 0,
            explanation:
                "Welding joins materials through heat, pressure, or both."
        },

        {
            category: "Fluid Mechanics",
            question: "What is the SI unit of pressure?",
            options: [
                "Pascal",
                "Newton",
                "Joule",
                "Watt"
            ],
            answer: 0,
            explanation:
                "Pressure is measured in Pascals."
        },

        {
            category: "Engineering",
            question: "Which instrument measures temperature?",
            options: [
                "Thermometer",
                "Barometer",
                "Ammeter",
                "Voltmeter"
            ],
            answer: 0,
            explanation:
                "A thermometer measures temperature."
        },

        {
            category: "Mechanics",
            question: "What is velocity?",
            options: [
                "Distance only",
                "Speed in a particular direction",
                "Mass per volume",
                "Force per area"
            ],
            answer: 1,
            explanation:
                "Velocity is speed with a specified direction."
        },

        {
            category: "Manufacturing",
            question: "Which process uses a mould to produce a component?",
            options: [
                "Casting",
                "Turning",
                "Drilling",
                "Grinding"
            ],
            answer: 0,
            explanation:
                "Casting produces components by pouring material into a mould."
        },

        {
            category: "Engineering",
            question: "Which device converts electrical energy into mechanical energy?",
            options: [
                "Generator",
                "Motor",
                "Transformer",
                "Battery"
            ],
            answer: 1,
            explanation:
                "An electric motor converts electrical energy into mechanical energy."
        },

        {
            category: "Mechanics",
            question: "What is acceleration?",
            options: [
                "Change in velocity per unit time",
                "Distance divided by mass",
                "Force divided by area",
                "Mass multiplied by volume"
            ],
            answer: 0,
            explanation:
                "Acceleration is the rate of change of velocity."
        }

    ],


    CIVIL: [

        {
            category: "Civil Engineering",
            question: "Which material is commonly used in reinforced concrete?",
            options: [
                "Steel",
                "Plastic",
                "Glass",
                "Wood only"
            ],
            answer: 0,
            explanation:
                "Steel reinforcement is commonly used in reinforced concrete."
        },

        {
            category: "Surveying",
            question: "What is surveying used for?",
            options: [
                "Measuring land",
                "Writing software",
                "Testing batteries",
                "Designing websites"
            ],
            answer: 0,
            explanation:
                "Surveying involves measuring and mapping land."
        },

        {
            category: "Construction",
            question: "Which material is a binder commonly used in concrete?",
            options: [
                "Cement",
                "Wood",
                "Glass",
                "Rubber"
            ],
            answer: 0,
            explanation:
                "Cement acts as a binder in concrete."
        },

        {
            category: "Structural Engineering",
            question: "What does RCC stand for?",
            options: [
                "Rapid Concrete Construction",
                "Reinforced Cement Concrete",
                "Road Construction Concrete",
                "Reinforced Clay Construction"
            ],
            answer: 1,
            explanation:
                "RCC stands for Reinforced Cement Concrete."
        },

        {
            category: "Geotechnical Engineering",
            question: "What is soil testing primarily used to determine?",
            options: [
                "Soil properties",
                "Computer speed",
                "Electrical resistance",
                "Air pressure"
            ],
            answer: 0,
            explanation:
                "Soil tests determine important engineering properties of soil."
        },

        {
            category: "Construction",
            question: "Which tool is commonly used to check horizontal level?",
            options: [
                "Spirit level",
                "Microscope",
                "Ammeter",
                "Thermometer"
            ],
            answer: 0,
            explanation:
                "A spirit level is used to check whether a surface is horizontal."
        },

        {
            category: "Environmental Engineering",
            question: "What is wastewater?",
            options: [
                "Used water from homes or industries",
                "Rain only",
                "Pure drinking water",
                "Distilled water"
            ],
            answer: 0,
            explanation:
                "Wastewater is water that has been used and contains contaminants."
        },

        {
            category: "Construction",
            question: "Which material is commonly used as an aggregate in concrete?",
            options: [
                "Gravel",
                "Paper",
                "Cotton",
                "Plastic sheet"
            ],
            answer: 0,
            explanation:
                "Gravel is commonly used as coarse aggregate in concrete."
        },

        {
            category: "Surveying",
            question: "Which instrument is commonly used for measuring horizontal and vertical angles?",
            options: [
                "Theodolite",
                "Thermometer",
                "Ammeter",
                "Barometer"
            ],
            answer: 0,
            explanation:
                "A theodolite is used to measure horizontal and vertical angles."
        },

        {
            category: "Structural Engineering",
            question: "What does a beam primarily resist?",
            options: [
                "Bending",
                "Temperature only",
                "Electric current",
                "Sound"
            ],
            answer: 0,
            explanation:
                "Beams are structural members primarily designed to resist bending."
        },

        {
            category: "Construction",
            question: "What is curing of concrete?",
            options: [
                "Maintaining suitable moisture and temperature",
                "Removing all water immediately",
                "Painting concrete",
                "Breaking concrete"
            ],
            answer: 0,
            explanation:
                "Curing maintains suitable moisture and temperature so concrete can gain strength."
        },

        {
            category: "Transportation",
            question: "What is a highway primarily designed for?",
            options: [
                "Vehicle transportation",
                "Water storage",
                "Electrical generation",
                "Building furniture"
            ],
            answer: 0,
            explanation:
                "Highways are transportation infrastructure designed primarily for vehicles."
        }

    ]

};

let courseKey =
    studentCourse
        .toUpperCase()
        .replace(/[^A-Z]/g, "");


        if (
    courseKey.includes("AI") ||
    courseKey.includes("ML") ||
    courseKey.includes("AIML")
) {

    courseKey = "AIML";

}
else if (
    courseKey.includes("ECE") ||
    courseKey.includes("ELECTRONICS")
) {

    courseKey = "ECE";

}
else if (
    courseKey.includes("MECHANICAL") ||
    courseKey.includes("MECH")
) {

    courseKey = "MECHANICAL";

}
else if (
    courseKey.includes("CIVIL")
) {

    courseKey = "CIVIL";

}
else {

    courseKey = "CSE";

}

const totalQuestions = 10;

const selectedQuestionBank =
    technicalQuestionBanks[courseKey];

const shuffledQuestions =
    shuffleArray(selectedQuestionBank);

const selectedQuestions =
    shuffledQuestions.slice(
        0,
        totalQuestions
    );


let currentQuestion = 0;

let userAnswers =
    new Array(totalQuestions).fill(null);

let timeLeft = 900;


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

const questionText =
    document.getElementById(
        "questionText"
    );

const optionsContainer =
    document.getElementById(
        "optionsContainer"
    );

const questionCategory =
    document.getElementById(
        "questionCategory"
    );

const questionCounter =
    document.getElementById(
        "questionCounter"
    );

const progressBar =
    document.getElementById(
        "testProgressBar"
    );

const previousButton =
    document.getElementById(
        "previousButton"
    );

const nextButton =
    document.getElementById(
        "nextButton"
    );

const timer =
    document.getElementById(
        "timer"
    );

const courseName =
    document.getElementById(
        "courseName"
    );


courseName.textContent =
    courseKey;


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

    }
    else {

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

        }
        else {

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
                item =>
                    item !== undefined
            );


    localStorage.setItem(
        "technicalScore",
        scorePercentage
    );


    localStorage.setItem(
        "technicalCourse",
        courseKey
    );


    localStorage.setItem(
        "technicalWrongQuestions",
        JSON.stringify(
            wrongQuestions
        )
    );


    localStorage.setItem(
        "technicalTotal",
        totalQuestions
    );


    window.location.href =
        "technical-result.html";

}

loadQuestion();

startTimer();