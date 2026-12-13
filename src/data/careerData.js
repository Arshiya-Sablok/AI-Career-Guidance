export const careerProfiles = {
  "AI / ML Engineer": {
    title: "AI / ML Engineer",
    stream: "AIML",
    demand: "Very High",
    avgSalary: "₹12 - ₹24 LPA",
    readinessBase: 78,
    requiredSkills: [
      { name: "Python Programming", category: "Core", priority: "Must-Have", requiredLevel: 90 },
      { name: "Linear Algebra & Probability", category: "Math", priority: "Must-Have", requiredLevel: 85 },
      { name: "Data Structures & Algorithms", category: "CS", priority: "Must-Have", requiredLevel: 80 },
      { name: "Machine Learning (Scikit-Learn)", category: "AI", priority: "Must-Have", requiredLevel: 85 },
      { name: "Deep Learning (PyTorch / TensorFlow)", category: "AI", priority: "High", requiredLevel: 80 },
      { name: "Data Manipulation (Pandas / NumPy)", category: "Core", priority: "Must-Have", requiredLevel: 88 },
      { name: "MLOps & Model Deployment", category: "Engineering", priority: "Medium", requiredLevel: 70 },
      { name: "SQL & Data Warehousing", category: "Data", priority: "High", requiredLevel: 75 }
    ],
    roadmapSteps: [
      { id: "step-1", title: "Master Python & Scientific Libraries", description: "NumPy, Pandas, Matplotlib, and clean Python OOP code", completed: true },
      { id: "step-2", title: "Data Structures & Applied Math", description: "Arrays, trees, graphs, gradient descent, linear algebra", completed: true },
      { id: "step-3", title: "Supervised & Unsupervised ML", description: "Regression, classification, clustering, evaluation metrics", completed: true },
      { id: "step-4", title: "Deep Learning & NLP/Vision", description: "CNNs, RNNs, Transformers, and PyTorch implementations", completed: false },
      { id: "step-5", title: "Build 2 Production Capstone Projects", description: "End-to-end ML API deployed with Docker and FastApi", completed: false },
      { id: "step-6", title: "Internship & Technical Mock Interviews", description: "Aptitude tests, coding challenges, system design for ML", completed: false }
    ]
  },
  "Full Stack Software Engineer": {
    title: "Full Stack Software Engineer",
    stream: "CSE",
    demand: "High",
    avgSalary: "₹9 - ₹18 LPA",
    readinessBase: 82,
    requiredSkills: [
      { name: "JavaScript / TypeScript", category: "Core", priority: "Must-Have", requiredLevel: 90 },
      { name: "React & Modern State (Redux)", category: "Frontend", priority: "Must-Have", requiredLevel: 88 },
      { name: "Node.js & Express", category: "Backend", priority: "Must-Have", requiredLevel: 85 },
      { name: "SQL & Relational DBs (Postgres/MySQL)", category: "Data", priority: "Must-Have", requiredLevel: 80 },
      { name: "REST APIs & GraphQL", category: "Architecture", priority: "High", requiredLevel: 82 },
      { name: "Data Structures & Algorithms", category: "CS", priority: "Must-Have", requiredLevel: 85 },
      { name: "Docker & Cloud Deployment", category: "DevOps", priority: "Medium", requiredLevel: 70 }
    ],
    roadmapSteps: [
      { id: "step-1", title: "HTML, Modern CSS & JavaScript Mastery", description: "ES6+, DOM, async/await, responsive layouts", completed: true },
      { id: "step-2", title: "React Ecosystem & State Management", description: "Hooks, Redux Toolkit, React Router, component patterns", completed: true },
      { id: "step-3", title: "Backend Services & Databases", description: "Node.js, Express, PostgreSQL, schema migrations, JWT auth", completed: true },
      { id: "step-4", title: "Full-Stack Project Development", description: "Deploy full web application with CI/CD and secure auth", completed: false },
      { id: "step-5", title: "DSA & System Design Preparation", description: "LeetCode 150 problems, caching, scaling patterns", completed: false }
    ]
  },
  "Data Scientist / Analyst": {
    title: "Data Scientist / Analyst",
    stream: "DS",
    demand: "High",
    avgSalary: "₹8 - ₹16 LPA",
    readinessBase: 72,
    requiredSkills: [
      { name: "Python / R", category: "Core", priority: "Must-Have", requiredLevel: 85 },
      { name: "Advanced SQL", category: "Data", priority: "Must-Have", requiredLevel: 90 },
      { name: "Data Visualization (Tableau / PowerBI)", category: "BI", priority: "Must-Have", requiredLevel: 85 },
      { name: "Statistical Hypothesis Testing", category: "Math", priority: "Must-Have", requiredLevel: 80 },
      { name: "Predictive Modeling", category: "AI", priority: "High", requiredLevel: 75 }
    ],
    roadmapSteps: [
      { id: "step-1", title: "Statistics, Probability & SQL Analytics", description: "Window functions, aggregations, hypothesis testing", completed: true },
      { id: "step-2", title: "Exploratory Data Analysis in Python", description: "Pandas, Seaborn, data cleaning, outlier detection", completed: true },
      { id: "step-3", title: "Business Intelligence Dashboards", description: "Interactive dashboards with KPIs and storytelling", completed: false },
      { id: "step-4", title: "Applied Machine Learning for Business", description: "Churn prediction, forecasting, customer segmentation", completed: false }
    ]
  },
  "Embedded Systems Engineer": {
    title: "Embedded Systems Engineer",
    stream: "ECE",
    demand: "Steady",
    avgSalary: "₹7 - ₹15 LPA",
    readinessBase: 70,
    requiredSkills: [
      { name: "Embedded C / C++", category: "Core", priority: "Must-Have", requiredLevel: 90 },
      { name: "Microcontrollers (ARM Cortex / AVR)", category: "Hardware", priority: "Must-Have", requiredLevel: 85 },
      { name: "Communication Protocols (I2C, SPI, UART)", category: "Hardware", priority: "Must-Have", requiredLevel: 85 },
      { name: "RTOS Fundamentals", category: "Systems", priority: "High", requiredLevel: 75 },
      { name: "Circuit Design & Oscilloscope Debugging", category: "Hardware", priority: "Medium", requiredLevel: 70 }
    ],
    roadmapSteps: [
      { id: "step-1", title: "C Programming & Pointer Architecture", description: "Bitwise manipulation, memory layout, register access", completed: true },
      { id: "step-2", title: "Microcontroller Peripherals & Interfacing", description: "Timers, interrupts, ADC, DAC, PWM controllers", completed: false },
      { id: "step-3", title: "Serial Communication & Sensor Networks", description: "I2C, SPI, CAN bus, IoT wireless telemetry", completed: false },
      { id: "step-4", title: "Real-Time Operating Systems (FreeRTOS)", description: "Tasks, queues, semaphores, mutexes, scheduling", completed: false }
    ]
  }
};
