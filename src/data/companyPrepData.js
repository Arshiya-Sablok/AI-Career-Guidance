export const companiesData = [
  {
    id: "tcs",
    name: "Tata Consultancy Services (TCS)",
    shortName: "TCS",
    badge: "Mass Recruiter & Prime Roles",
    tier: "IT Services Giant",
    hiringTiers: [
      { role: "TCS Ninja", package: "₹3.36 - ₹3.6 LPA", focus: "Foundation Aptitude & Core Programming" },
      { role: "TCS Digital", package: "₹7.0 - ₹7.5 LPA", focus: "Advanced Coding & Modern Tech (Cloud, AI, Full Stack)" },
      { role: "TCS Prime", package: "₹9.0 - ₹11.5 LPA", focus: "Complex Algorithms, System Design & Architecture" }
    ],
    eligibility: {
      minCgpa: "60% or 6.0 CGPA throughout 10th, 12th, and B.Tech",
      maxBacklogs: "Up to 1 active backlog allowed at time of test",
      gapInStudies: "Maximum 24 months permitted"
    },
    rounds: [
      { step: "Round 1", name: "TCS NQT (National Qualifier Test)", duration: "165 mins", desc: "Part A (Foundation): Numerical (25m), Verbal (25m), Reasoning (25m). Part B (Advanced): Advanced Quant (20m), Advanced Reasoning (15m), Advanced Coding (90m, 2 problems)." },
      { step: "Round 2", name: "Technical Interview", duration: "30 - 45 mins", desc: "Questions on final year project, OOP concepts, DBMS/SQL, OS fundamentals, and code walkthrough of NQT coding solutions." },
      { step: "Round 3", name: "Managerial & HR Interview", duration: "20 - 30 mins", desc: "Relocation willingness, shift flexibility, conflict resolution, situational judgment, and communication skills." }
    ],
    aptitudePattern: {
      sections: [
        { name: "Numerical Ability", questions: 20, time: "25 mins", keyTopics: "Percentages, Number Systems, Time & Work, Profit & Loss" },
        { name: "Verbal Ability", questions: 25, time: "25 mins", keyTopics: "Reading Comprehension, Error Detection, Sentence Completion" },
        { name: "Reasoning Ability", questions: 20, time: "25 mins", keyTopics: "Data Sufficiency, Syllogisms, Visual Reasoning, Seating" },
        { name: "Advanced Coding", questions: 2, time: "90 mins", keyTopics: "Arrays, Matrix manipulation, String parsing, Dynamic Programming" }
      ],
      negativeMarking: "No negative marking in latest pattern (sectional time-limits enforced strictly)."
    },
    technicalQuestions: [
      {
        question: "Explain the difference between call by value and call by reference with a memory diagram.",
        answer: "In call by value, a copy of the actual variable's value is passed into the function; modifying it inside does not affect the caller. In call by reference, the memory address of the variable is passed, meaning changes inside the function directly alter the original variable's value."
      },
      {
        question: "What is the difference between TRUNCATE, DROP, and DELETE in SQL?",
        answer: "DELETE is a DML command that removes specific rows based on a WHERE clause and can be rolled back. TRUNCATE is a DDL command that rapidly deletes all rows, resetting identity counters without row-by-row logging (faster, cannot filter). DROP is a DDL command that deletes the entire table structure and data from disk."
      },
      {
        question: "How does virtual memory work and what is Page Fault?",
        answer: "Virtual memory maps process memory addresses to physical RAM using page tables. When a process requests a page not currently residing in physical RAM, the CPU hardware raises an interrupt known as a Page Fault, triggering the OS to fetch the page from disk swap space into RAM."
      },
      {
        question: "Explain compile-time polymorphism vs run-time polymorphism in Java / C++.",
        answer: "Compile-time polymorphism is achieved via method overloading and operator overloading, where the compiler resolves the method call before execution. Run-time polymorphism is achieved through method overriding via inheritance and virtual functions, where the method call is dynamically bound at runtime."
      }
    ],
    codingFocusCategories: [
      { category: "String Manipulation", desc: "Anagram checking, palindrome substrings, character frequency compression.", frequency: "Very High" },
      { category: "Array Transformation", desc: "Subarray with given sum, rotating arrays, finding duplicates in O(N).", frequency: "Very High" },
      { category: "Mathematical Algorithms", desc: "Prime factorization (Sieve of Eratosthenes), GCD/LCM, base conversions.", frequency: "High" },
      { category: "Dynamic Programming", desc: "0/1 Knapsack, coin change, longest common subsequence (for Prime/Digital).", frequency: "High for Digital/Prime" }
    ],
    resumeChecklist: [
      { item: "Highlight TCS NQT score or Foundation percentile if previously taken", done: false },
      { item: "List clear final year academic or capstone project with tech stack", done: false },
      { item: "Mention verified proficiency in C, Java, or Python (TCS standard languages)", done: false },
      { item: "Keep resume strictly to 1 page with clean chronological formatting", done: false },
      { item: "Include certifications in Cloud, AI, or Full Stack for Digital/Prime shortlisting", done: false }
    ],
    mockTestQuestions: [
      {
        question: "In TCS NQT: A shopkeeper marks goods 40% above cost price and allows a 20% discount. What is his profit %?",
        options: ["10%", "12%", "15%", "18%"],
        answer: 1,
        explanation: "Let CP = 100. Marked Price = 140. Selling Price = 140 - (20% of 140) = 140 - 28 = 112. Profit = 112 - 100 = 12%."
      },
      {
        question: "Which data structure is best suited for implementing undo/redo operations in a text editor?",
        options: ["Queue", "Stack", "Binary Search Tree", "Linked List"],
        answer: 1,
        explanation: "Stack operates on LIFO (Last-In-First-Out), perfectly matching the order of user undo actions."
      },
      {
        question: "Which normal form removes transitive dependencies in relational database tables?",
        options: ["1NF", "2NF", "3NF", "BCNF"],
        answer: 2,
        explanation: "Third Normal Form (3NF) requires 2NF and mandates that no non-prime attribute is transitively dependent on the primary key."
      },
      {
        question: "What is the worst-case time complexity of QuickSort?",
        options: ["O(N)", "O(N log N)", "O(N^2)", "O(log N)"],
        answer: 2,
        explanation: "When the selected pivot is always the smallest or largest element (such as on an already sorted array without random pivots), QuickSort degrades to O(N^2)."
      },
      {
        question: "In TCS Advanced Coding: What is the output of `printf('%d', sizeof('A'));` in C on a standard 32/64-bit compiler?",
        options: ["1", "4", "2", "Undefined"],
        answer: 1,
        explanation: "In C, character constants like 'A' are treated as integer literals of type int, which is 4 bytes (unlike C++ where it is 1 byte)."
      }
    ]
  },

  {
    id: "infosys",
    name: "Infosys",
    shortName: "Infosys",
    badge: "Premier IT Services & R&D",
    tier: "IT Services Giant",
    hiringTiers: [
      { role: "Systems Engineer (SE)", package: "₹3.6 - ₹4.0 LPA", focus: "General Aptitude, Pseudocode & English" },
      { role: "Digital Specialist Engineer (DSE)", package: "₹6.5 LPA", focus: "Data Structures, Algorithms & InfyTQ Certification" },
      { role: "Specialist Programmer (SP)", package: "₹9.5 LPA", focus: "Advanced Competitive Programming (Graphs, DP, Trees)" }
    ],
    eligibility: {
      minCgpa: "65% or 6.5 CGPA in 10th, 12th, and Engineering graduation",
      maxBacklogs: "0 active backlogs allowed at time of joining",
      gapInStudies: "Maximum 1 year gap permitted with documentation"
    },
    rounds: [
      { step: "Round 1", name: "Online Test", duration: "100 mins", desc: "Mathematical Reasoning (15 Qs, 25m), Logical Reasoning (15 Qs, 35m), Verbal (20 Qs, 20m), Pseudocode (5 Qs, 10m), Puzzle Solving (4 Qs, 10m)." },
      { step: "Round 2", name: "Technical Interview", duration: "30 mins", desc: "Questions on Java/Python, database queries, data structure implementations, and SDLC phases." },
      { step: "Round 3", name: "HR Interview", duration: "15 mins", desc: "Verification of credentials, communication fluency, readiness for Mysore training program." }
    ],
    aptitudePattern: {
      sections: [
        { name: "Reasoning Ability", questions: 15, time: "25 mins", keyTopics: "Data Interpretation, Coding-Decoding, Arrangements" },
        { name: "Mathematical Ability", questions: 10, time: "35 mins", keyTopics: "Permutation & Combination, Probability, Cryptarithmetic" },
        { name: "Pseudocode & Code Debugging", questions: 5, time: "10 mins", keyTopics: "Bitwise logic, Recursive trace, Loop dry runs" },
        { name: "Puzzles & Lateral Thinking", questions: 4, time: "10 mins", keyTopics: "Pattern sequences, Grid deduction, Cryptarithmetic" }
      ],
      negativeMarking: "No negative marking; sectional cutoffs are applied strictly."
    },
    technicalQuestions: [
      {
        question: "Explain the difference between method overloading and method overriding in Java.",
        answer: "Overloading occurs within the same class with identical method names but different arguments (compile-time). Overriding occurs between parent and child classes where the child provides a specific implementation of a parent method with the exact same signature (runtime)."
      },
      {
        question: "What is an index in a database, and how does a clustered index differ from a non-clustered index?",
        answer: "An index is a B-tree lookup structure that accelerates data retrieval. A clustered index determines the physical order of rows on disk (only one allowed per table). A non-clustered index stores index pointers separately from physical table data (multiple allowed per table)."
      },
      {
        question: "What is the difference between process and thread?",
        answer: "A process is an executing program with its own dedicated memory address space. A thread is an execution unit within a process that shares memory, code, and resources with peer threads, resulting in lower creation and context-switch overhead."
      }
    ],
    codingFocusCategories: [
      { category: "Pseudocode Dry-Running", desc: "Predicting output of recursive snippets with bitwise operations.", frequency: "Very High" },
      { category: "Cryptarithmetic Problems", desc: "Deducing unique digit substitutions (SEND + MORE = MONEY).", frequency: "High" },
      { category: "Arrays & Strings", desc: "Prefix sums, matrix spiral traversal, string balance.", frequency: "High" }
    ],
    resumeChecklist: [
      { item: "Showcase InfyTQ certification score or HackerRank badge", done: false },
      { item: "Highlight Mysore training readiness and programming coursework", done: false },
      { item: "List clear project roles and contributions", done: false }
    ],
    mockTestQuestions: [
      {
        question: "In an Infosys Pseudocode round: If x=5, y=3, what is the output of `x ^ y ^ x` (where ^ is XOR)?",
        options: ["5", "3", "0", "8"],
        answer: 1,
        explanation: "XOR is commutative and self-inverting: x ^ y ^ x = (x ^ x) ^ y = 0 ^ y = y = 3."
      },
      {
        question: "In Cryptarithmetic, what is the maximum possible carry-over between two single digit additions?",
        options: ["1", "2", "9", "18"],
        answer: 0,
        explanation: "The largest sum of two single digits plus carry is 9 + 9 + 1 = 19. Thus, the carry to the next column is always at most 1."
      },
      {
        question: "Which of the following is NOT an ACID property in relational DBMS?",
        options: ["Atomicity", "Consistency", "Integrity", "Durability"],
        answer: 2,
        explanation: "ACID stands for Atomicity, Consistency, Isolation, Durability. 'Integrity' is not one of the four letters."
      }
    ]
  },

  {
    id: "capgemini",
    name: "Capgemini",
    shortName: "Capgemini",
    badge: "Consulting & Global Engineering",
    tier: "IT & Consulting Giant",
    hiringTiers: [
      { role: "Analyst", package: "₹4.0 - ₹4.25 LPA", focus: "Pseudocode, Game-Based Aptitude & English" },
      { role: "Senior Analyst / Excellence Track", package: "₹6.5 - ₹7.5 LPA", focus: "Full Stack Development & Data Structures" }
    ],
    eligibility: {
      minCgpa: "60% or 6.0 CGPA across 10th, 12th, and all B.Tech semesters",
      maxBacklogs: "No active backlogs at time of assessment",
      gapInStudies: "Maximum 1 year allowed post 12th"
    },
    rounds: [
      { step: "Round 1", name: "Technical Assessment (Pseudocode & English)", duration: "55 mins", desc: "30 questions on Pseudocode, C/C++/Java logic, bitwise operations, followed by 30 questions on English Communication." },
      { step: "Round 2", name: "Game-Based Aptitude Test", duration: "25 mins", desc: "4 interactive games: Grid challenge, Motion challenge, Deductive logic, and Numerical operations (no standard math questions!)." },
      { step: "Round 3", name: "Spoken English Assessment", duration: "30 mins", desc: "Automated AI audio evaluation: listening, reading aloud, sentence repetition, and grammar." },
      { step: "Round 4", name: "Technical + HR Interview", duration: "25 - 35 mins", desc: "Discussion of resume projects, relational database queries, OOP principles, and teamwork scenarios." }
    ],
    aptitudePattern: {
      sections: [
        { name: "Pseudocode & Data Structures", questions: 30, time: "30 mins", keyTopics: "Pointers, Bitwise operators, Loop termination, Arrays" },
        { name: "English Communication", questions: 30, time: "25 mins", keyTopics: "Sentence correction, Active/Passive voice, Vocabulary" },
        { name: "Game-Based Cognitive Test", questions: 4, time: "25 mins", keyTopics: "Working memory, Spatial awareness, Speed-accuracy balance" }
      ],
      negativeMarking: "No negative marking; game rounds evaluate cognitive speed and accuracy."
    },
    technicalQuestions: [
      {
        question: "In C/C++, what is the difference between `malloc()` and `calloc()`?",
        answer: "malloc(size) allocates uninitialized raw memory containing garbage values. calloc(num, size) allocates memory for an array of elements and automatically initializes all bytes to zero."
      },
      {
        question: "Explain what is a Foreign Key and how it maintains Referential Integrity.",
        answer: "A Foreign Key is a field in one table that uniquely identifies a row in another table (referencing that table's primary key). Referential integrity ensures that an application cannot insert a foreign key value that does not exist in the parent table, or delete parent records that have linked children without cascading rules."
      }
    ],
    codingFocusCategories: [
      { category: "Bitwise Operations & Masks", desc: "Shift operators, AND/OR masks in pseudocode evaluation.", frequency: "Very High" },
      { category: "Pointer Arithmetic", desc: "Evaluating array addresses and pointer dereferencing in C.", frequency: "High" }
    ],
    resumeChecklist: [
      { item: "Highlight communication skills and any public speaking/seminar experience", done: false },
      { item: "List clear database (MySQL/PostgreSQL) and programming competencies", done: false },
      { item: "Practice game-based cognitive memory apps before test day", done: false }
    ],
    mockTestQuestions: [
      {
        question: "Capgemini Pseudocode: What is the value of `int a = 10, b = 20; a = a + b - (b = a);`?",
        options: ["a=20, b=10", "a=10, b=20", "a=30, b=10", "Undefined behavior in C"],
        answer: 0,
        explanation: "This classic one-liner swaps variables in many languages: the old value of b (20) gets assigned to a, while b gets assigned 10."
      },
      {
        question: "In Capgemini English: Choose the correct passive form: 'The chef prepared a seven-course banquet.'",
        options: ["A seven-course banquet was prepared by the chef.", "A seven-course banquet had been prepared by the chef.", "The banquet is being prepared by the chef.", "The chef had prepared the banquet."],
        answer: 0,
        explanation: "Simple past active ('prepared') converts to 'was prepared' + by agent in passive voice."
      }
    ]
  },

  {
    id: "amazon",
    name: "Amazon",
    shortName: "Amazon",
    badge: "Product & Cloud Leader (FAANG/MAMAA)",
    tier: "Tier-1 Product Giant",
    hiringTiers: [
      { role: "Software Development Engineer (SDE-1)", package: "₹28 - ₹45 LPA (Base + Stocks)", focus: "Data Structures, Algorithms, Leadership Principles & System Design" },
      { role: "Cloud Support / Solutions Architect Associate", package: "₹14 - ₹20 LPA", focus: "Networking, Linux, Distributed Systems & AWS Services" }
    ],
    eligibility: {
      minCgpa: "No strict CGPA cutoff (typically 6.5+ preferred); evaluated purely on technical skills and problem solving",
      maxBacklogs: "No active backlogs at time of joining",
      gapInStudies: "Acceptable with valid rationale"
    },
    rounds: [
      { step: "Round 1", name: "Online Assessment (OA1 & OA2)", duration: "90 mins", desc: "2 LeetCode Medium/Hard coding questions on Arrays/Trees/DP, followed by Amazon Work Style Assessment (behavioral simulation based on 16 Leadership Principles)." },
      { step: "Round 2", name: "Technical Interview 1 (DSA)", duration: "60 mins", desc: "Coding on live shared editor: Trees, Graphs, Hash Maps, or Two Pointers with edge cases and Big-O proof." },
      { step: "Round 3", name: "Technical Interview 2 (DSA + LLD)", duration: "60 mins", desc: "Complex DSA or Low-Level Object Oriented Design (e.g. Design a Parking Lot, Movie Ticket Booking, or File System)." },
      { step: "Round 4", name: "The Bar Raiser (Behavioral + Tech)", duration: "60 mins", desc: "Deep dive into Amazon Leadership Principles (Customer Obsession, Ownership, Dive Deep, Bias for Action) using the STAR format." }
    ],
    aptitudePattern: {
      sections: [
        { name: "Coding Problems", questions: 2, time: "70 mins", keyTopics: "Graphs, Trees, Priority Queues, Sliding Window, DP" },
        { name: "Work Style Assessment", questions: 35, time: "20 mins", keyTopics: "16 Leadership Principles: Customer Obsession, Ownership, Have Backbone" }
      ],
      negativeMarking: "No negative marking; all test cases including large stress tests must pass."
    },
    technicalQuestions: [
      {
        question: "How would you design a rate limiter microservice that allows max 100 requests per minute per IP address?",
        answer: "A Token Bucket or Sliding Window Log algorithm implemented using Redis. In the sliding window approach, each request timestamp is stored in a Redis Sorted Set (ZSET) keyed by user IP. Expired entries older than 60 seconds are purged with ZREMRANGEBYSCORE, and if ZCARD < 100, the request is permitted."
      },
      {
        question: "Explain how a HashMap handles hash collisions in Java 8 and onwards.",
        answer: "Hash collisions occur when distinct keys produce identical hash buckets. In Java 8+, entries in a collision bucket start as a singly Linked List. When the number of collisions in a single bucket reaches the TREEIFY_THRESHOLD (8 items) and the table capacity is at least 64, the linked list is converted into a balanced Red-Black Tree, reducing lookup from O(N) to O(log N)."
      }
    ],
    codingFocusCategories: [
      { category: "Trees & Binary Search Trees", desc: "Lowest common ancestor, diameter of tree, serialize/deserialize binary tree.", frequency: "Extreme" },
      { category: "Graphs & BFS/DFS", desc: "Course schedule (topological sort), number of islands, word ladder.", frequency: "Extreme" },
      { category: "Priority Queue / Heap", desc: "Kth largest element, merge K sorted lists, median from data stream.", frequency: "Very High" },
      { category: "Amazon Leadership Principles", desc: "STAR method stories: Situation, Task, Action, Result with quantifiable metrics.", frequency: "Mandatory in every round" }
    ],
    resumeChecklist: [
      { item: "Format all bullet points with metrics: 'Accomplished [X] as measured by [Y] by doing [Z]'", done: false },
      { item: "Link clean GitHub repositories with live deployment links and unit tests", done: false },
      { item: "Highlight LeetCode contest rating or 200+ solved problem count", done: false },
      { item: "Prepare at least 5 distinct stories matching Amazon Leadership Principles", done: false }
    ],
    mockTestQuestions: [
      {
        question: "In an Amazon coding screen: What is the optimal time complexity to find the Kth largest element in an unsorted array of size N?",
        options: ["O(N log N)", "O(N log K) using min-heap", "O(N^2)", "O(K)"],
        answer: 1,
        explanation: "Maintaining a Min-Heap of size K takes O(N log K) time and O(K) space, which outperforms full sorting (O(N log N)) when K << N."
      },
      {
        question: "Which Amazon Leadership Principle emphasizes: 'Leaders are owners. They think long term and don’t sacrifice long-term value for short-term results'?",
        options: ["Customer Obsession", "Ownership", "Bias for Action", "Frugality"],
        answer: 1,
        explanation: "Ownership states leaders act on behalf of the entire company, beyond just their own team, and never say 'that's not my job'."
      }
    ]
  }
];
