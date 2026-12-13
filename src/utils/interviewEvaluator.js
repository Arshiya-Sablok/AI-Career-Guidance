const ROLE_QUESTIONS = {
  'Python Developer': [
    {
      question: 'Explain the difference between lists, tuples, and sets in Python, and when you would use each.',
      category: 'Technical',
      expectedKeywords: ['mutable', 'immutable', 'hash', 'unique', 'list', 'tuple', 'set', 'performance', 'lookup'],
      tip: 'Mention mutability, O(1) hash lookup in sets, memory efficiency of tuples, and real use cases.',
      idealAnswer: 'Lists are ordered and mutable collections ideal when items change frequently, such as a task queue. Tuples are ordered and immutable, making them more memory-efficient and safe for fixed records like coordinates or dictionary keys. Sets are unordered collections of unique hashable elements backed by a hash table, giving O(1) average lookup for membership checks and deduplication.'
    },
    {
      question: 'How do Python decorators and generators work? Give a practical example you have used or would build.',
      category: 'Technical',
      expectedKeywords: ['function', 'wrapper', 'yield', 'lazy', 'memory', 'iterator', 'logging', 'auth', 'decorator'],
      tip: 'Explain wrapping functions with @syntax for cross-cutting concerns and using yield for memory-efficient streaming.',
      idealAnswer: 'A decorator is a higher-order function that wraps another function to add behavior like authentication, caching, or timing without modifying the original function. A generator uses the yield keyword to produce values lazily one at a time as an iterator, keeping memory usage constant when streaming large log files or database batches.'
    },
    {
      question: 'How would you optimize a slow Python API or data-processing script?',
      category: 'Technical',
      expectedKeywords: ['profile', 'cprofile', 'complexity', 'async', 'cache', 'database', 'index', 'vectorize', 'multiprocessing'],
      tip: 'Cover profiling first, algorithmic complexity, caching, async I/O, or database query optimization.',
      idealAnswer: 'I start by profiling with cProfile or py-spy to locate actual bottlenecks. For I/O-bound APIs, I add database indexes, batch N+1 queries, introduce Redis caching, and use async I/O. For CPU-heavy data processing, I replace Python loops with vectorized NumPy/Pandas operations or use multiprocessing across cores.'
    }
  ],
  'Java Developer': [
    {
      question: 'Explain the core principles of OOP in Java and how interfaces differ from abstract classes.',
      category: 'Technical',
      expectedKeywords: ['encapsulation', 'inheritance', 'polymorphism', 'abstraction', 'interface', 'abstract', 'multiple', 'contract'],
      tip: 'Contrast default/static methods in interfaces with state/constructors in abstract classes.',
      idealAnswer: 'Java OOP rests on encapsulation (hiding state behind methods), abstraction (exposing contracts), inheritance (reusing behavior), and polymorphism (dynamic method dispatch). Interfaces define a capability contract and support multiple implementation without instance fields, whereas abstract classes share common state, constructors, and partial implementation across closely related classes.'
    },
    {
      question: 'How does Java memory management and Garbage Collection work?',
      category: 'Technical',
      expectedKeywords: ['heap', 'stack', 'jvm', 'garbage', 'gc', 'g1', 'reference', 'memory', 'leak'],
      tip: 'Distinguish stack vs heap, object reachability, and common causes of memory leaks like unclosed resources.',
      idealAnswer: 'The JVM stores local primitives and method frames on the thread stack, while objects live on the heap across Young (Eden/Survivor) and Old generations. Garbage Collectors like G1GC trace object reachability from GC roots and reclaim unreachable objects automatically, though memory leaks can still happen from static collections, unclosed streams, or lingering listeners.'
    },
    {
      question: 'How do you handle concurrency and thread safety in Java applications?',
      category: 'Technical',
      expectedKeywords: ['synchronized', 'thread', 'executor', 'volatile', 'concurrenthashmap', 'lock', 'async', 'deadlock'],
      tip: 'Discuss thread pools (ExecutorService), ConcurrentHashMap, immutability, and avoiding deadlocks.',
      idealAnswer: 'I prefer immutable objects and thread-safe utilities like ExecutorService, CompletableFuture, and ConcurrentHashMap over raw synchronized blocks. When shared mutable state is unavoidable, I minimize lock scope, use ReentrantLock or atomic variables, enforce consistent lock ordering to avoid deadlocks, and use volatile for visibility.'
    }
  ],
  'Web Developer': [
    {
      question: 'How does React manage state and re-rendering, and how do you optimize slow components?',
      category: 'Technical',
      expectedKeywords: ['state', 'props', 'virtual dom', 'memo', 'usememo', 'usecallback', 'render', 'key', 'hook'],
      tip: 'Mention component reconciliation, stable keys, memoization, and avoiding unnecessary state lifts.',
      idealAnswer: 'When state or props change, React re-renders the component, compares the new Virtual DOM tree via reconciliation using stable keys, and commits minimal DOM updates. To optimize slow views, I co-locate state close to where it is used, split heavy bundles with lazy loading, virtualize long lists, and apply React.memo, useMemo, and useCallback where profiling shows wasted renders.'
    },
    {
      question: 'What happens under the hood from typing a URL in the browser until the page renders?',
      category: 'Technical',
      expectedKeywords: ['dns', 'tcp', 'tls', 'http', 'dom', 'cssom', 'render', 'server', 'cache'],
      tip: 'Walk through DNS lookup, TCP/TLS handshake, HTTP request/response, DOM/CSSOM parsing, and paint.',
      idealAnswer: 'The browser checks caches and performs a DNS lookup to resolve the server IP, establishes a TCP connection and TLS handshake for HTTPS, and sends an HTTP request. Once HTML arrives, the browser parses HTML into the DOM and CSS into the CSSOM, builds the render tree, calculates layout, paints pixels, and executes JavaScript.'
    },
    {
      question: 'How do you secure a modern web application against common vulnerabilities like XSS and CSRF?',
      category: 'Technical',
      expectedKeywords: ['xss', 'csrf', 'sanitize', 'jwt', 'httponly', 'cors', 'csp', 'https', 'validation'],
      tip: 'Mention output escaping, HttpOnly cookies, CORS policies, CSP headers, and server-side validation.',
      idealAnswer: 'To prevent XSS, I escape rendered output, sanitize any rich HTML, and enforce a strict Content Security Policy (CSP). For CSRF and session safety, I store auth tokens in HttpOnly, Secure, SameSite cookies, use CSRF tokens where needed, enforce HTTPS, restrict CORS origins, and validate all inputs on the server.'
    }
  ],
  'Data Analyst': [
    {
      question: 'How do INNER JOIN, LEFT JOIN, and window functions like ROW_NUMBER or RANK work in SQL?',
      category: 'Technical',
      expectedKeywords: ['join', 'null', 'left', 'inner', 'window', 'partition', 'over', 'rank', 'row_number'],
      tip: 'Explain row preservation in LEFT JOIN and partitioning without collapsing rows in window functions.',
      idealAnswer: 'INNER JOIN returns only rows matching in both tables, while LEFT JOIN keeps every row from the left table and fills unmatched right-side columns with NULL. Window functions using OVER (PARTITION BY ... ORDER BY ...) compute rankings or running totals across related rows without collapsing the result set like GROUP BY does; ROW_NUMBER gives unique sequence numbers while RANK leaves gaps on ties.'
    },
    {
      question: 'Walk through how you clean a messy dataset with missing values, duplicates, and outliers.',
      category: 'Technical',
      expectedKeywords: ['missing', 'null', 'impute', 'median', 'duplicate', 'outlier', 'iqr', 'normalize', 'validate'],
      tip: 'Explain diagnosing missingness patterns, choosing mean/median imputation, and checking domain validity.',
      idealAnswer: 'First I profile the dataset for nulls, duplicate keys, data types, and impossible values. I deduplicate records using business keys, investigate whether missing values are random or systematic before dropping or imputing (preferring median for skewed numeric columns), detect outliers with IQR or domain bounds, and validate totals before modeling.'
    },
    {
      question: 'How do you choose the right KPIs and chart types when presenting insights to non-technical stakeholders?',
      category: 'Technical',
      expectedKeywords: ['kpi', 'metric', 'trend', 'dashboard', 'story', 'stakeholder', 'actionable', 'bar', 'line'],
      tip: 'Connect business decisions to clear KPIs and explain why simple, well-labeled visuals beat cluttered charts.',
      idealAnswer: 'I align KPIs directly to the stakeholder decision—such as conversion rate, churn, or average order value—and pair each metric with a baseline or target. I use line charts for time trends, bar charts for category comparisons, and clear callout titles stating the takeaway so executives can act quickly without decoding cluttered visuals.'
    }
  ],
  'Machine Learning Engineer': [
    {
      question: 'Explain the bias-variance tradeoff and how you diagnose and fix overfitting in a model.',
      category: 'Technical',
      expectedKeywords: ['bias', 'variance', 'overfitting', 'underfitting', 'regularization', 'cross-validation', 'dropout', 'data'],
      tip: 'Compare train vs validation error and discuss L1/L2 regularization, dropout, early stopping, and more data.',
      idealAnswer: 'High bias causes underfitting (poor train and validation scores) because the model is too simple, whereas high variance causes overfitting (great train score, poor validation score) by memorizing noise. I diagnose this with learning curves and cross-validation, then fix overfitting using L1/L2 regularization, dropout, early stopping, feature reduction, or more diverse training data.'
    },
    {
      question: 'When would you choose precision, recall, F1-score, or ROC-AUC for an imbalanced dataset?',
      category: 'Technical',
      expectedKeywords: ['precision', 'recall', 'f1', 'imbalanced', 'false positive', 'false negative', 'auc', 'threshold'],
      tip: 'Give concrete domain trade-offs (e.g., fraud or disease screening favoring recall vs spam filtering favoring precision).',
      idealAnswer: 'Accuracy is misleading on imbalanced data, so I pick metrics based on error costs: recall when missing positives is costly (like cancer screening or fraud detection), precision when false alarms are costly (like spam filters), and F1 or PR-AUC to balance both. ROC-AUC measures ranking across thresholds, though PR-AUC is more informative when positives are rare.'
    },
    {
      question: 'How do you take a trained ML model from a notebook into production and monitor data drift?',
      category: 'Technical',
      expectedKeywords: ['pipeline', 'api', 'fastapi', 'docker', 'latency', 'drift', 'monitoring', 'retrain', 'version'],
      tip: 'Cover reproducible preprocessing pipelines, containerization, latency SLAs, and drift monitoring.',
      idealAnswer: 'I package preprocessing and model inference into a reproducible pipeline, version artifacts and schemas, and serve predictions via a FastAPI service inside a Docker container with health checks and latency logging. In production, I monitor input feature distributions (PSI/KS tests) for data drift and track ground-truth performance to trigger scheduled or threshold-based retraining.'
    }
  ]
};

const HR_QUESTIONS = [
  {
    question: 'Tell me about yourself and what makes you a strong fit for this role.',
    category: 'Behavioral / HR',
    expectedKeywords: ['experience', 'project', 'skills', 'built', 'team', 'goal', 'impact', 'fit'],
    tip: 'Use Present -> Past -> Future structure: current background, key project/achievement, and why this role.',
    idealAnswer: 'I am a final-year B.Tech Computer Science student focused on full-stack development and applied problem solving. Recently, I built a placement and assessment web app using React and Redux that helped peers track study goals and reduced manual tracking time by 50%. I am excited about this role because it matches my hands-on experience in clean UI architecture and collaborative delivery.'
  },
  {
    question: 'Tell me about a challenging project or technical problem you solved. What was the outcome?',
    category: 'Behavioral / HR',
    expectedKeywords: ['challenge', 'problem', 'solution', 'built', 'tested', 'result', 'improved', 'learned'],
    tip: 'Follow STAR (Situation, Task, Action, Result) and quantify your impact with numbers or outcomes.',
    idealAnswer: 'In our team hackathon project, API response times spiked above 2.5 seconds under concurrent load (Situation/Task). I profiled the endpoints, added composite database indexes, implemented pagination, and cached frequent queries (Action). As a result, average latency dropped by 72% to under 700ms and our team placed in the top 5 out of 60 teams (Result).'
  },
  {
    question: 'Describe a time you received critical feedback or faced a conflict in a team. How did you handle it?',
    category: 'Behavioral / HR',
    expectedKeywords: ['feedback', 'listen', 'collaborate', 'resolved', 'communication', 'action', 'improved', 'team'],
    tip: 'Show emotional maturity, active listening, constructive compromise, and what changed afterward.',
    idealAnswer: 'During a group project, a teammate pointed out that my pull requests were too large and hard to review. I listened without getting defensive, asked for concrete examples, and agreed on a checklist to break features into smaller commits with unit tests. Review turnaround improved significantly, and we delivered the milestone ahead of schedule.'
  },
  {
    question: 'What are your key strengths and one area you are actively improving right now?',
    category: 'Behavioral / HR',
    expectedKeywords: ['strength', 'example', 'improve', 'learning', 'practice', 'consistent', 'project'],
    tip: 'Back your strength with a real example and pair your weakness with concrete steps you are taking to improve.',
    idealAnswer: 'My core strength is breaking ambiguous requirements into structured, testable deliverables—for example, designing modular React state slices for a multi-page student platform. One area I am actively improving is system design estimation under time pressure; I practice two architecture case studies each week and review real production postmortems to sharpen my trade-off reasoning.'
  }
];

const ACTION_VERBS = [
  'built', 'developed', 'designed', 'implemented', 'optimized', 'improved', 'reduced',
  'increased', 'created', 'deployed', 'debugged', 'analyzed', 'automated', 'led',
  'collaborated', 'tested', 'architected', 'solved', 'delivered', 'scaled', 'managed'
];

export function buildInterviewQuestions(details = {}) {
  const role = details.role || 'Web Developer';
  const type = details.type || 'Technical + HR';
  const techPool = ROLE_QUESTIONS[role] || ROLE_QUESTIONS['Web Developer'];

  if (type === 'Technical') {
    return [
      ...techPool,
      {
        question: `Walk through the architecture and trade-offs of a project you built relevant to ${role}.`,
        category: 'Technical',
        expectedKeywords: ['architecture', 'database', 'api', 'tradeoff', 'performance', 'testing', 'scale', 'security'],
        tip: 'Explain component boundaries, data flow, why you picked your stack, and what you would improve next.',
        idealAnswer: `In my ${role} project, I separated the client UI, REST API layer, and relational database so each layer could be tested and scaled independently. I chose indexed SQL storage for consistency over NoSQL flexibility, added automated unit/integration tests for core endpoints, and enforced token validation and rate limiting—next I would add async background workers and observability metrics to handle higher scale.`
      }
    ];
  }

  if (type === 'HR') {
    return HR_QUESTIONS;
  }

  // Technical + HR
  return [
    HR_QUESTIONS[0],
    techPool[0],
    techPool[1],
    HR_QUESTIONS[1],
    techPool[2]
  ];
}

export function evaluateInterviewAnswers(questions, answers, details = {}) {
  const perQuestion = questions.map((q, idx) => {
    const raw = (answers[idx] || '').trim();
    const lower = raw.toLowerCase();
    const words = raw ? raw.split(/\s+/).filter(Boolean) : [];
    const wordCount = words.length;

    const matchedKeywords = q.expectedKeywords.filter((kw) => lower.includes(kw.toLowerCase()));
    const missingKeywords = q.expectedKeywords.filter((kw) => !lower.includes(kw.toLowerCase()));

    const matchedVerbs = ACTION_VERBS.filter((v) => new RegExp(`\\b${v}\\b`, 'i').test(lower));
    const hasMetrics = /\b\d+(\.\d+)?(%|x|ms|s|sec|minutes|hours|users|requests|lpa|gb|mb)?\b/i.test(raw);
    const sentenceCount = raw.split(/[.!?]+/).filter((s) => s.trim().length > 4).length;

    // Scoring dimensions (0-100)
    const lengthScore =
      wordCount >= 65 ? 95 :
      wordCount >= 40 ? 82 :
      wordCount >= 22 ? 64 :
      wordCount >= 10 ? 42 : 18;

    const keywordRatio = q.expectedKeywords.length > 0
      ? matchedKeywords.length / Math.min(4, q.expectedKeywords.length)
      : 0.5;
    const keywordScore = Math.min(100, Math.round(25 + keywordRatio * 75));

    const depthScore = Math.min(
      100,
      Math.round(
        25 +
        Math.min(3, matchedVerbs.length) * 15 +
        (hasMetrics ? 20 : 0) +
        (sentenceCount >= 3 ? 15 : sentenceCount >= 2 ? 8 : 0)
      )
    );

    const score = Math.min(
      98,
      Math.max(12, Math.round(keywordScore * 0.42 + lengthScore * 0.3 + depthScore * 0.28))
    );

    const improvements = [];
    if (wordCount < 35) {
      improvements.push('Expand your answer to 3–5 clear sentences with context and reasoning rather than a brief summary.');
    }
    if (missingKeywords.length > 0) {
      improvements.push(`Include key domain terms such as: ${missingKeywords.slice(0, 4).join(', ')}.`);
    }
    if (!hasMetrics) {
      improvements.push('Add measurable impact or concrete numbers (e.g., latency reduced by 30%, 500+ users, accuracy gained).');
    }
    if (matchedVerbs.length === 0) {
      improvements.push('Use strong action verbs (built, optimized, designed, analyzed, implemented) to highlight ownership.');
    }
    if (improvements.length === 0) {
      improvements.push('Strong answer! To elevate it further, mention edge cases or alternative trade-offs briefly.');
    }

    return {
      question: q.question,
      category: q.category,
      tip: q.tip,
      idealAnswer: q.idealAnswer,
      answer: raw,
      wordCount,
      score,
      keywordScore,
      lengthScore,
      depthScore,
      matchedKeywords,
      missingKeywords: missingKeywords.slice(0, 4),
      matchedVerbs,
      hasMetrics,
      improvements
    };
  });

  const count = perQuestion.length || 1;
  const atsScore = Math.round(perQuestion.reduce((sum, item) => sum + item.score, 0) / count);
  const keywordMatchScore = Math.round(perQuestion.reduce((sum, item) => sum + item.keywordScore, 0) / count);
  const clarityScore = Math.round(perQuestion.reduce((sum, item) => sum + item.lengthScore, 0) / count);
  const depthScore = Math.round(perQuestion.reduce((sum, item) => sum + item.depthScore, 0) / count);
  const impactCount = perQuestion.filter((item) => item.hasMetrics || item.matchedVerbs.length >= 2).length;
  const impactScore = Math.min(100, Math.round(30 + (impactCount / count) * 70));

  const strengths = [];
  if (keywordMatchScore >= 65) {
    strengths.push(`Good alignment with ${details.role || 'target role'} terminology and core concepts.`);
  }
  if (clarityScore >= 70) {
    strengths.push('Well-structured, detailed explanations across multiple sentences.');
  }
  if (perQuestion.some((q) => q.hasMetrics)) {
    strengths.push('Included concrete numbers or measurable outcomes in your responses.');
  }
  if (perQuestion.some((q) => q.matchedVerbs.length >= 2)) {
    strengths.push('Demonstrated hands-on ownership using clear action verbs.');
  }
  if (strengths.length === 0) {
    strengths.push('Completed all interview prompts cleanly — use the feedback below to add technical depth and structure.');
  }

  const recommendations = [];
  if (keywordMatchScore < 70) {
    recommendations.push(
      `Boost ATS keyword coverage for ${details.role || 'this role'}: weave specific concepts, tools, and trade-offs naturally into your explanations.`
    );
  }
  if (clarityScore < 70) {
    recommendations.push(
      'Aim for 50–100 words per answer. Structure behavioral responses with STAR (Situation, Task, Action, Result) and technical answers with Definition → Example → Trade-off.'
    );
  }
  if (impactScore < 70) {
    recommendations.push(
      'Quantify results wherever possible (e.g., load time improved by 40%, handled 10k records, cut manual effort by half).'
    );
  }
  if (depthScore < 70) {
    recommendations.push(
      'Back claims with specific projects, debugging steps, or architectural decisions you personally made.'
    );
  }
  if (recommendations.length === 0) {
    recommendations.push(
      'Your answers are interview-ready! Practice concise 60-second delivery and prepare 2 thoughtful questions to ask the interviewer.'
    );
  }

  const grade =
    atsScore >= 82 ? 'Interview Ready' :
    atsScore >= 65 ? 'Competitive' :
    atsScore >= 45 ? 'Needs Polish' : 'Early Stage';

  return {
    atsScore,
    grade,
    breakdown: {
      keywordMatchScore,
      clarityScore,
      depthScore,
      impactScore
    },
    strengths,
    recommendations,
    perQuestion
  };
}
