export const topicTaxonomy = [
  // --- PROGRAMMING & COMPUTER SCIENCE ---
  {
    id: "topic_oop",
    domain: "Technical (CSE/IT)",
    name: "Object-Oriented Programming (OOP)",
    icon: "📦",
    description: "Classes, objects, inheritance, polymorphism, encapsulation, and abstraction.",
    defaultMastery: 45, // if not yet tested
    status: "Needs Revision",
    whyItMatters: "90% of technical interview coding tests evaluate OOP principles and class hierarchy design.",
    resources: [
      { type: "Cheatsheet", title: "OOP 4 Pillars & SOLID Principles Guide", url: "https://www.freecodecamp.org/news/object-oriented-programming-concepts-21-minute-guide/" },
      { type: "Video", title: "Object Oriented Programming in 10 Minutes", url: "https://www.youtube.com/results?search_query=object+oriented+programming+explained" },
      { type: "Practice", title: "LeetCode Design Problems (LRU Cache, Parking Lot)", url: "https://leetcode.com/tag/design/" }
    ],
    drillQuestions: [
      {
        question: "Which OOP concept is demonstrated by having multiple methods in the same class with the same name but different parameters?",
        options: ["Method Overriding", "Method Overloading", "Encapsulation", "Multiple Inheritance"],
        answer: 1,
        explanation: "Method Overloading is compile-time polymorphism where methods share a name but differ in parameters."
      },
      {
        question: "In Python, which dunder method is automatically invoked when a new class instance is initialized?",
        options: ["__init__", "__new__", "__construct__", "__start__"],
        answer: 0,
        explanation: "The __init__ method is the class constructor in Python invoked upon object instantiation."
      },
      {
        question: "Restricting direct access to some of an object's components and bundling data with methods is known as:",
        options: ["Inheritance", "Polymorphism", "Encapsulation", "Abstraction"],
        answer: 2,
        explanation: "Encapsulation keeps fields private and prevents unauthorized direct modification."
      }
    ]
  },

  {
    id: "topic_loops_control",
    domain: "Technical (CSE/IT)",
    name: "Loops & Control Flow",
    icon: "🔄",
    description: "For, while, nested loops, break/continue, recursion base cases, and time complexity.",
    defaultMastery: 55,
    status: "Needs Practice",
    whyItMatters: "Off-by-one errors and infinite recursion loops cause 60% of test case failures in automated coding rounds.",
    resources: [
      { type: "Cheatsheet", title: "Time Complexity & Loop Analysis", url: "https://www.bigocheatsheet.com/" },
      { type: "Practice", title: "Two-Pointer and Sliding Window Loop Drills", url: "https://leetcode.com/tag/two-pointers/" }
    ],
    drillQuestions: [
      {
        question: "What is the time complexity of two nested loops where the outer runs N times and the inner runs N times?",
        options: ["O(N)", "O(N log N)", "O(N^2)", "O(2^N)"],
        answer: 2,
        explanation: "Nested loops each iterating up to N results in N * N = O(N^2) quadratic operations."
      },
      {
        question: "What keyword immediately terminates the enclosing loop and transfers execution to the statement following the loop?",
        options: ["continue", "break", "pass", "return"],
        answer: 1,
        explanation: "'break' exits the loop immediately, whereas 'continue' skips to the next iteration."
      },
      {
        question: "What happens if a recursive function does not include a valid base case?",
        options: ["Memory leak in database", "Stack Overflow error", "Compilation warning only", "Loop terminates at N=100"],
        answer: 1,
        explanation: "Without a base case, call frames accumulate indefinitely on the call stack until memory is exhausted, throwing a Stack Overflow."
      }
    ]
  },

  {
    id: "topic_dbms_sql",
    domain: "Technical (CSE/IT)",
    name: "DBMS & Relational SQL",
    icon: "🗄️",
    description: "Normalization, primary & foreign keys, indexing, joins, aggregate queries, and transactions (ACID).",
    defaultMastery: 65,
    status: "Improving",
    whyItMatters: "Every software engineering and data role conducts a mandatory live SQL querying round.",
    resources: [
      { type: "Interactive", title: "SQLZoo Interactive Exercises", url: "https://sqlzoo.net/" },
      { type: "Cheatsheet", title: "SQL Joins & Window Functions Visual Reference", url: "https://learnsql.com/blog/sql-joins-cheat-sheet/" }
    ],
    drillQuestions: [
      {
        question: "Which SQL clause is used to filter records AFTER an aggregation with GROUP BY has occurred?",
        options: ["WHERE", "HAVING", "ORDER BY", "FILTER"],
        answer: 1,
        explanation: "HAVING filters groups created by GROUP BY, while WHERE filters individual rows before grouping."
      },
      {
        question: "Which of the following guarantees that all operations in a database transaction succeed or all fail together?",
        options: ["Atomicity", "Consistency", "Isolation", "Durability"],
        answer: 0,
        explanation: "Atomicity ensures 'all-or-nothing' execution of transaction steps."
      },
      {
        question: "What type of join returns all records from the left table and matched records from the right table?",
        options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "CROSS JOIN"],
        answer: 1,
        explanation: "LEFT JOIN returns all rows from the left table and matched rows from the right table (or NULL if no match)."
      }
    ]
  },

  {
    id: "topic_os_networks",
    domain: "Technical (CSE/IT)",
    name: "Operating Systems & Networking",
    icon: "🔌",
    description: "Processes vs threads, virtual memory, paging, deadlocks, TCP/IP, DNS, and HTTP status codes.",
    defaultMastery: 72,
    status: "Strong",
    whyItMatters: "Standard core CS questions asked in technical interviews at TCS, Infosys, Amazon, and product companies.",
    resources: [
      { type: "Article", title: "Operating Systems Three Easy Pieces", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/" },
      { type: "Cheatsheet", title: "Computer Networks & OSI Model Summary", url: "https://roadmap.sh/computer-science" }
    ],
    drillQuestions: [
      {
        question: "Which condition is NOT one of Coffman's four conditions required for a deadlock to occur?",
        options: ["Mutual Exclusion", "Hold and Wait", "Preemption allowed", "Circular Wait"],
        answer: 2,
        explanation: "Deadlock requires NO PREEMPTION. If preemption is allowed, resources can be forcibly reclaimed, breaking the deadlock."
      },
      {
        question: "At which layer of the OSI model does the TCP protocol operate?",
        options: ["Network Layer", "Transport Layer", "Data Link Layer", "Session Layer"],
        answer: 1,
        explanation: "TCP operates at Layer 4: Transport Layer, providing reliable connection-oriented packet delivery."
      },
      {
        question: "What HTTP status code represents 'Unauthorized' access?",
        options: ["400", "401", "403", "404"],
        answer: 1,
        explanation: "401 indicates Unauthorized (authentication required), while 403 indicates Forbidden (authenticated but lacks permissions)."
      }
    ]
  },

  // --- APTITUDE & REASONING ---
  {
    id: "topic_numerical_math",
    domain: "Aptitude & Quantitative",
    name: "Percentages, Ratios & Profit/Loss",
    icon: "➗",
    description: "Calculations involving percentages, cost price, selling price, discounts, ratios, and averages.",
    defaultMastery: 48,
    status: "Needs Practice",
    whyItMatters: "The largest section in campus recruitment tests (TCS NQT, Infosys InfyTQ, Accenture, Capgemini).",
    resources: [
      { type: "Video", title: "Speed Math & Percentage Shortcuts for Placements", url: "https://www.youtube.com/results?search_query=placement+aptitude+percentages+shortcuts" },
      { type: "Practice", title: "IndiaBIX Quantitative Aptitude Practice", url: "https://www.indiabix.com/aptitude/questions-and-answers/" }
    ],
    drillQuestions: [
      {
        question: "If an item bought for ₹400 is sold for ₹500, what is the profit percentage?",
        options: ["20%", "25%", "30%", "15%"],
        answer: 1,
        explanation: "Profit = ₹500 - ₹400 = ₹100. Profit % = (100 / 400) * 100 = 25%."
      },
      {
        question: "A train running at 72 km/h crosses a pole in 10 seconds. What is the length of the train?",
        options: ["150 m", "180 m", "200 m", "220 m"],
        answer: 2,
        explanation: "72 km/h = 72 * (5/18) = 20 m/s. Distance (length) = Speed * Time = 20 * 10 = 200 meters."
      },
      {
        question: "The ratio of boys to girls in a class of 60 students is 3:2. How many girls are in the class?",
        options: ["20", "24", "30", "36"],
        answer: 1,
        explanation: "Total parts = 3 + 2 = 5. Girls = (2 / 5) * 60 = 24."
      }
    ]
  },

  {
    id: "topic_logical_deduction",
    domain: "Aptitude & Quantitative",
    name: "Logical Sequences & Coding-Decoding",
    icon: "🧩",
    description: "Number series, alphabetical coding patterns, syllogisms, blood relations, and seating arrangements.",
    defaultMastery: 82,
    status: "Strong",
    whyItMatters: "Tests raw analytical horsepower and quick pattern recognition required in all aptitude rounds.",
    resources: [
      { type: "Practice", title: "Logical Reasoning Practice Sets", url: "https://www.indiabix.com/logical-reasoning/questions-and-answers/" }
    ],
    drillQuestions: [
      {
        question: "Find the missing number in the sequence: 3, 7, 15, 31, ?",
        options: ["45", "63", "59", "61"],
        answer: 1,
        explanation: "Pattern is (x * 2) + 1: 3*2+1=7, 7*2+1=15, 15*2+1=31, 31*2+1=63."
      },
      {
        question: "Pointing to a photograph, a man said: 'She is the daughter of my grandfather's only son.' Who is she to him?",
        options: ["Mother", "Sister", "Aunt", "Daughter"],
        answer: 1,
        explanation: "Grandfather's only son is the man's father. The daughter of his father is his sister."
      },
      {
        question: "If DELHI is coded as 73541 and CALCUTTA is coded as 82589662, how is CALICUT coded?",
        options: ["8251896", "8251396", "8251596", "8251869"],
        answer: 0,
        explanation: "Direct letter-to-digit substitution: C=8, A=2, L=5, I=1, C=8, U=9, T=6 -> 8251896."
      }
    ]
  }
];

// Diagnose topics based on real user test questions
export function diagnoseTopics(aptWrongQuestions = [], techWrongQuestions = [], aptScore = null, techScore = null) {
  return topicTaxonomy.map(topic => {
    let score = topic.defaultMastery;
    let wrongCountInTopic = 0;

    // Check wrong questions in technical
    if (topic.domain.includes("Technical")) {
      techWrongQuestions.forEach(q => {
        const cat = (q.category || "").toLowerCase();
        const text = (q.question || "").toLowerCase();

        if (topic.id === "topic_oop" && (cat.includes("program") || text.includes("oop") || text.includes("class") || text.includes("object"))) {
          wrongCountInTopic++;
        }
        if (topic.id === "topic_loops_control" && (cat.includes("program") || text.includes("loop") || text.includes("function") || text.includes("recurse"))) {
          wrongCountInTopic++;
        }
        if (topic.id === "topic_dbms_sql" && (cat.includes("dbms") || text.includes("key") || text.includes("table") || text.includes("sql"))) {
          wrongCountInTopic++;
        }
        if (topic.id === "topic_os_networks" && (cat.includes("operating") || cat.includes("network") || text.includes("protocol") || text.includes("ip") || text.includes("linux"))) {
          wrongCountInTopic++;
        }
      });

      if (techScore !== null) {
        // Adjust score based on actual test performance
        score = Math.max(20, Math.min(95, techScore - (wrongCountInTopic * 12)));
      }
    } else {
      // Aptitude domain
      aptWrongQuestions.forEach(q => {
        const cat = (q.category || "").toLowerCase();
        if (topic.id === "topic_numerical_math" && (cat.includes("numerical") || cat.includes("math"))) {
          wrongCountInTopic++;
        }
        if (topic.id === "topic_logical_deduction" && (cat.includes("logical") || cat.includes("reasoning"))) {
          wrongCountInTopic++;
        }
      });

      if (aptScore !== null) {
        score = Math.max(20, Math.min(95, aptScore - (wrongCountInTopic * 12)));
      }
    }

    // Determine status badge
    let status = "Mastered";
    let statusClass = "status-mastered";
    if (score < 45) {
      status = "Needs Revision";
      statusClass = "status-critical";
    } else if (score < 60) {
      status = "Needs Practice";
      statusClass = "status-warning";
    } else if (score < 75) {
      status = "Improving";
      statusClass = "status-improving";
    } else {
      status = "Strong";
      statusClass = "status-strong";
    }

    return {
      ...topic,
      currentScore: score,
      status,
      statusClass,
      wrongCountInTopic
    };
  });
}
