export const realityCheckerCareers = [
  {
    id: "ai-ml-engineer",
    title: "AI / ML Engineer",
    badge: "High Growth",
    category: "Artificial Intelligence",
    avgSalary: "₹10 - ₹24 LPA",
    experienceLevel: "Entry to Junior (0-2 yrs)",
    workLifeBalance: "7.2 / 10",
    remoteAvailability: "High (75% hybrid/remote)",
    stressFactor: "Moderate to High (Rapid model iteration & GPU costs)",
    tagline: "Building, fine-tuning, and productionizing predictive & generative models.",
    
    mythsVsReality: [
      {
        myth: "You spend 90% of your time creating cutting-edge deep learning architectures from scratch.",
        reality: "80% of your time is spent cleaning messy data, fixing broken data pipelines, formatting JSONs, and debugging memory leaks in CUDA."
      },
      {
        myth: "Just taking an online Coursera course guarantees a high-paying AI role.",
        reality: "Companies test heavily on Core Computer Science, Data Structures & Algorithms, and production deployment (Docker, FastAPI, CI/CD)."
      },
      {
        myth: "Math and linear algebra aren't needed because PyTorch does it all.",
        reality: "Debugging gradient explosions, loss plateaus, or dimension mismatches requires solid intuition for matrices and calculus."
      }
    ],

    dayInTheLife: [
      { time: "09:30 AM", task: "Daily Standup & Pipeline Monitoring", detail: "Check nightly training runs on cloud GPUs; review failed data ingestion tasks." },
      { time: "10:30 AM", task: "Data Cleaning & Feature Engineering", detail: "Writing Pandas and PySpark scripts to handle missing values and encode new signals." },
      { time: "01:00 PM", task: "Lunch & Tech Reading", detail: "Reviewing latest arXiv papers or team documentation on vector databases." },
      { time: "02:00 PM", task: "Model Experimentation & Validation", detail: "Running hyperparameter sweeps with MLflow / Weights & Biases; tuning loss functions." },
      { time: "04:00 PM", task: "Production API Wrapping & Testing", detail: "Packaging model weights into a Docker container and exposing inference endpoints with FastAPI." },
      { time: "05:30 PM", task: "Code Review & PRs", detail: "Reviewing pull requests from peers and checking unit test coverage for data parsers." }
    ],

    requiredTechSkills: [
      { name: "Python (NumPy, Pandas)", level: "Advanced", importance: "Must-Have", reason: "The bedrock of all data manipulation and script automation." },
      { name: "Machine Learning (Scikit-Learn)", level: "Advanced", importance: "Must-Have", reason: "Supervised & unsupervised baseline models are required before deep learning." },
      { name: "Deep Learning (PyTorch)", level: "Intermediate", importance: "Must-Have", reason: "Standard framework for modern neural networks, NLP, and vision models." },
      { name: "Data Structures & Algorithms", level: "Intermediate", importance: "Must-Have", reason: "Mandatory for clearing first-round coding screens at top companies." },
      { name: "SQL & Data Extraction", level: "Intermediate", importance: "Must-Have", reason: "Data rarely comes in clean CSVs; you will query data warehouses daily." },
      { name: "Docker & Containerization", level: "Working Knowledge", importance: "High", reason: "Packaging models to ensure reproducibility across dev and production clusters." },
      { name: "FastAPI / Model Serving", level: "Working Knowledge", importance: "High", reason: "Models must be accessed by mobile apps or web frontends through low-latency APIs." },
      { name: "Git & Version Control", level: "Intermediate", importance: "Must-Have", reason: "Collaborating cleanly with branch policies, PRs, and merge conflict resolution." }
    ],

    requiredSoftSkills: [
      { name: "Debugging Patience", description: "Models often train for hours only to fail due to silent numerical underflows or leaky test sets." },
      { name: "Business Translation", description: "Translating ambiguous business metrics (like customer retention) into concrete loss functions." },
      { name: "Communicating Uncertainty", description: "Explaining why a model is probabilistic, has confidence limits, and cannot achieve 100% accuracy." },
      { name: "Continuous Learning", description: "AI moves fast. You must be comfortable reading new documentation and papers every month." }
    ],

    entryLevelResponsibilities: [
      { phase: "Days 1 - 30", title: "Setup & Onboarding", description: "Configure dev environment, clone codebases, understand data schemas, and resolve your first small bug or data formatting issue." },
      { phase: "Days 31 - 60", title: "Feature Engineering & Data Validation", description: "Write automated tests for input features, set up monitoring alerts for data drift, and assist senior engineers with hyperparameter sweeps." },
      { phase: "Days 61 - 90", title: "Standalone Microservice Deployment", description: "Build and deploy an internal inference microservice or offline batch prediction pipeline with CI/CD integration." }
    ],

    commonInterviewTopics: [
      { topic: "Bias-Variance Tradeoff", question: "How do you diagnose and fix high variance vs high bias in a deep neural network?" },
      { topic: "Evaluation Metrics Selection", question: "Why is Accuracy misleading for imbalanced datasets, and when do you prioritize Precision over Recall (or AUC-ROC)?" },
      { topic: "Data Leakage Prevention", question: "How can data leakage happen during standard scaling or k-fold cross validation, and how do you prevent it?" },
      { topic: "Coding / DSA", question: "Implement k-means clustering or binary search from scratch without external libraries." },
      { topic: "System Design for ML", question: "Design an end-to-end content recommendation feed with low-latency caching and candidate generation." }
    ],

    readinessChecklist: [
      { id: "c1", category: "Core Fundamentals", text: "Mastered Python OOP, generators, decorators, and vectorization in NumPy" },
      { id: "c2", category: "Core Fundamentals", text: "Comfortable with multivariable calculus gradients, linear algebra matrix transforms, and Bayes theorem" },
      { id: "c3", category: "Data Engineering", text: "Can write complex SQL queries using JOINs, window functions, and GROUP BY" },
      { id: "c4", category: "Applied ML", text: "Built and deployed at least one end-to-end ML project with a live web demo (Streamlit or React + FastAPI)" },
      { id: "c5", category: "Coding & DSA", text: "Can solve LeetCode medium problems in Arrays, Hash Maps, Binary Search, and Trees" },
      { id: "c6", category: "Production Readiness", text: "Created a Dockerfile to containerize a Python service and pushed to GitHub with CI/CD" }
    ]
  },

  {
    id: "full-stack-engineer",
    title: "Full Stack Software Engineer",
    badge: "Highest Demand",
    category: "Software Engineering",
    avgSalary: "₹8 - ₹20 LPA",
    experienceLevel: "Entry to Junior (0-2 yrs)",
    workLifeBalance: "7.8 / 10",
    remoteAvailability: "Very High (85% hybrid/remote)",
    stressFactor: "Moderate (Fast sprints, release deadlines, client feedback)",
    tagline: "Architecting end-to-end digital web applications, APIs, databases, and responsive UIs.",

    mythsVsReality: [
      {
        myth: "You only need to know how to install npm packages and copy React snippets.",
        reality: "Companies expect you to understand how the browser renders, how async event loops execute, state lifecycles, and database query costs."
      },
      {
        myth: "Full Stack means you must be an expert in 10 different programming languages.",
        reality: "Mastering one strong stack (e.g., TypeScript/JavaScript with React + Node.js + PostgreSQL) makes you 5x more hireable than knowing 5 languages superficially."
      },
      {
        myth: "AI will replace entry-level web developers completely this year.",
        reality: "AI writes snippets, but real developers integrate microservices, resolve complex auth workflows, debug CORS and security, and satisfy business logic."
      }
    ],

    dayInTheLife: [
      { time: "09:30 AM", task: "Scrum Standup & Sprint Planning", detail: "Share blockers, update Jira story points, and coordinate with backend/frontend teammates." },
      { time: "10:15 AM", task: "Feature Coding (Frontend)", detail: "Implementing a responsive UI component in React with TypeScript, form validation, and error states." },
      { time: "01:00 PM", task: "Lunch Break", detail: "Team lunch and quick informal architecture chat." },
      { time: "02:00 PM", task: "Backend API Integration", detail: "Writing Express/NestJS route controllers, database migrations, and JWT auth middleware." },
      { time: "03:45 PM", task: "Bug Fixing & Browser Debugging", detail: "Investigating network payload latency, fixing mobile viewport rendering quirks with Chrome DevTools." },
      { time: "05:00 PM", task: "Unit Testing & Pull Request", detail: "Writing Vitest / Jest tests, pushing branch, verifying GitHub Actions CI pass, and requesting review." }
    ],

    requiredTechSkills: [
      { name: "JavaScript / TypeScript", level: "Advanced", importance: "Must-Have", reason: "The universal programming language powering both modern frontends and Node.js." },
      { name: "React & Component Architecture", level: "Advanced", importance: "Must-Have", reason: "Most widely adopted frontend framework in corporate and startup hiring." },
      { name: "Node.js & Express / Fastify", level: "Intermediate", importance: "Must-Have", reason: "Building RESTful microservices, handling middleware, and async operations." },
      { name: "Relational DBs (PostgreSQL/MySQL)", level: "Intermediate", importance: "Must-Have", reason: "Schema design, foreign keys, indexes, and writing optimized SQL." },
      { name: "HTML5, CSS3 & Responsive Design", level: "Advanced", importance: "Must-Have", reason: "Flexbox, CSS Grid, mobile-first design, accessibility, and smooth CSS UX." },
      { name: "REST APIs & JSON Contract Design", level: "Intermediate", importance: "Must-Have", reason: "Designing clean endpoints, HTTP status codes, pagination, and error payloads." },
      { name: "Git, GitHub & Branching Workflows", level: "Intermediate", importance: "Must-Have", reason: "Feature branches, squashing commits, resolving rebase conflicts." },
      { name: "Docker & Cloud Basics", level: "Working Knowledge", importance: "High", reason: "Containerizing services and deploying to platforms like AWS, Vercel, or Render." }
    ],

    requiredSoftSkills: [
      { name: "Clear PR Descriptions", description: "Writing detailed pull request notes with screenshots and testing steps saves hours of reviewer time." },
      { name: "User Empathy", description: "Caring about how real users navigate the product and noticing confusing form fields or loading delays." },
      { name: "Curiosity to Read Source Code", description: "When a third-party library throws an unexpected error, diving into its node_modules or GitHub repo." },
      { name: "Estimation Discipline", description: "Accurately estimating task difficulty instead of always saying 'sure, I can finish that in 1 hour'." }
    ],

    entryLevelResponsibilities: [
      { phase: "Days 1 - 30", title: "Codebase Familiarization", description: "Run local development stack via Docker Compose, explore API endpoints with Postman, fix small UI bugs and CSS quirks." },
      { phase: "Days 31 - 60", title: "Building Full Feature Verticals", description: "Build an end-to-end feature: database schema change -> backend API endpoint -> React UI with form validation." },
      { phase: "Days 61 - 90", title: "Performance & Independent Sprints", description: "Optimize database queries with indexing, reduce bundle size, and handle on-call triage during feature releases." }
    ],

    commonInterviewTopics: [
      { topic: "JavaScript Closures & Event Loop", question: "Explain the microtask vs macrotask queue (Promises vs setTimeout) and give an execution order example." },
      { topic: "React Performance Optimization", question: "When and why should you use useMemo, useCallback, or React.memo, and what causes unnecessary re-renders?" },
      { topic: "Database Normalization & Indexing", question: "What is B-tree indexing and why does adding an index speed up SELECTs but slow down INSERTs?" },
      { topic: "Authentication & Security", question: "Explain the difference between JWT in httpOnly cookies vs localStorage, and how to defend against XSS and CSRF." },
      { topic: "DSA / Coding Screen", question: "Solve problems involving String two-pointers, Array sliding windows, and Graph BFS/DFS." }
    ],

    readinessChecklist: [
      { id: "fs1", category: "Core Coding", text: "Can build complex stateful React components using hooks without tutorial copy-pasting" },
      { id: "fs2", category: "Backend & DB", text: "Can design a multi-table relational schema with foreign keys and write non-trivial SQL queries" },
      { id: "fs3", category: "Security & Auth", text: "Implemented password hashing (bcrypt), JWT generation, and protected middleware routes" },
      { id: "fs4", category: "Full-Stack Project", text: "Have at least 1 deployed live project with custom domain/URL, database, and responsive mobile UI" },
      { id: "fs5", category: "DSA Benchmark", text: "Solved 100+ LeetCode problems (Array, Hash Table, Two Pointers, Linked Lists, Trees)" },
      { id: "fs6", category: "Dev Tools", text: "Proficient with Chrome DevTools Network tab, React DevTools, and Git CLI" }
    ]
  },

  {
    id: "cloud-devops-engineer",
    title: "Cloud & DevOps Engineer",
    badge: "Fastest Growing",
    category: "Infrastructure & Cloud",
    avgSalary: "₹9 - ₹22 LPA",
    experienceLevel: "Entry to Junior (0-2 yrs)",
    workLifeBalance: "7.0 / 10",
    remoteAvailability: "High (80% remote)",
    stressFactor: "High during outages / On-call rotations",
    tagline: "Automating cloud infrastructure, CI/CD pipelines, container orchestration, and system reliability.",

    mythsVsReality: [
      {
        myth: "DevOps engineers don't write any code; they just click buttons in the AWS management console.",
        reality: "Real DevOps is Infrastructure as Code (IaC). You write Terraform, Python scripts, Bash automation, and YAML pipelines every day."
      },
      {
        myth: "You can become a senior DevOps engineer without ever understanding how software applications run.",
        reality: "You must understand networking (DNS, TLS, VPCs), Linux kernels, database connections, and application runtime behaviors."
      },
      {
        myth: "Kubernetes is needed for every company project.",
        reality: "Overcomplicating simple architectures with Kubernetes causes outages; top engineers know when simple PaaS or Docker Compose is better."
      }
    ],

    dayInTheLife: [
      { time: "09:30 AM", task: "Health & Monitoring Sweep", detail: "Inspect Datadog / Grafana dashboards for latency spikes, 5xx errors, and CPU memory utilization." },
      { time: "10:30 AM", task: "CI/CD Pipeline Maintenance", detail: "Updating GitHub Actions workflow to cache dependencies and speed up test execution by 40%." },
      { time: "01:00 PM", task: "Lunch & Learning", detail: "Studying for AWS Solutions Architect or CKA Kubernetes certification." },
      { time: "02:00 PM", task: "Terraform Infrastructure Coding", detail: "Writing declarative modules to provision a multi-region RDS database and VPC peering." },
      { time: "04:00 PM", task: "Security Audit & Vulnerability Patches", detail: "Scanning Docker images with Trivy/Snyk and updating outdated base images." },
      { time: "05:30 PM", task: "Incident Post-Mortem & Documentation", detail: "Documenting runbooks for how to rollback automated deployments during failure." }
    ],

    requiredTechSkills: [
      { name: "Linux Administration & Shell Scripting", level: "Advanced", importance: "Must-Have", reason: "99% of cloud servers run Linux. You must be comfortable with Bash, permissions, and grep." },
      { name: "Docker Containerization", level: "Advanced", importance: "Must-Have", reason: "Building minimal multi-stage images, managing layers, and container security." },
      { name: "Cloud Platforms (AWS / GCP / Azure)", level: "Intermediate", importance: "Must-Have", reason: "EC2, S3, IAM roles, VPC networking, security groups, and managed databases." },
      { name: "CI/CD (GitHub Actions / GitLab CI)", level: "Intermediate", importance: "Must-Have", reason: "Automating test runs, build steps, artifact uploads, and zero-downtime releases." },
      { name: "Infrastructure as Code (Terraform)", level: "Intermediate", importance: "Must-Have", reason: "Industry standard for version-controlled, reproducible cloud provisioning." },
      { name: "Kubernetes Fundamentals", level: "Working Knowledge", importance: "High", reason: "Pods, Deployments, Services, Ingress, and ConfigMaps for microservice clusters." },
      { name: "Networking (DNS, HTTP/S, TCP/IP, VPC)", level: "Intermediate", importance: "Must-Have", reason: "Crucial for routing traffic securely and resolving latency bottlenecks." },
      { name: "Monitoring (Prometheus & Grafana)", level: "Working Knowledge", importance: "High", reason: "Setting up alerts, metrics scraping, and observability dashboards." }
    ],

    requiredSoftSkills: [
      { name: "Calm Under Pressure", description: "When a production service goes down, you must methodically troubleshoot without panicking." },
      { name: "Paranoid Security Mindset", description: "Never hardcoding secrets, restricting IAM least-privilege, and ensuring ports aren't open to 0.0.0.0/0." },
      { name: "Blameless Communication", description: "Conducting post-mortems focused on fixing systemic flaws rather than blaming individuals." },
      { name: "Process Automation Obsession", description: "If you have to do a task manually more than twice, write an automated script for it." }
    ],

    entryLevelResponsibilities: [
      { phase: "Days 1 - 30", title: "Access & Tooling Setup", description: "Audit IAM access, get comfortable with AWS CLI/Terraform workspaces, and observe deployments." },
      { phase: "Days 31 - 60", title: "Pipeline Optimization", description: "Optimize build times, set up automated linting and security scanning in pull requests." },
      { phase: "Days 61 - 90", title: "Infrastructure Provisioning & Staging", description: "Deploy an isolated staging environment using Terraform and configure alerting triggers." }
    ],

    commonInterviewTopics: [
      { topic: "Linux Troubleshooting", question: "A server has 100% CPU usage and commands are unresponsive. How do you identify the offending process and diagnose memory leaks?" },
      { topic: "Docker Layer Caching", question: "Why do we place `npm install` or `pip install` before `COPY . .` in a Dockerfile?" },
      { topic: "Terraform State Management", question: "What is the terraform.tfstate file, why should it never be committed to Git, and how does state locking work?" },
      { topic: "DNS & TLS Handshake", question: "Walk through step-by-step what happens from the moment a user types https://google.com until TCP connection establishment." },
      { topic: "Zero Downtime Deployments", question: "Explain the difference between Blue-Green deployments, Canary releases, and Rolling updates." }
    ],

    readinessChecklist: [
      { id: "cd1", category: "Linux & Bash", text: "Can comfortably navigate directories, manage processes (systemd, ps, kill), and write Bash scripts" },
      { id: "cd2", category: "Containers", text: "Written multi-stage Dockerfiles that reduce image sizes from 1GB to under 100MB" },
      { id: "cd3", category: "Cloud & IAM", text: "Configured VPCs, subnets, route tables, and strict least-privilege IAM policies in AWS/GCP" },
      { id: "cd4", category: "IaC", text: "Provisioned real cloud resources using Terraform modules with remote S3 backend state" },
      { id: "cd5", category: "CI/CD", text: "Created an end-to-end GitHub Actions pipeline that builds, tests, and deploys code automatically" },
      { id: "cd6", category: "Observability", text: "Set up basic logging and metric alerting for high CPU or 5xx server error spikes" }
    ]
  },

  {
    id: "data-scientist-analyst",
    title: "Data Scientist / Business Analyst",
    badge: "High Impact",
    category: "Data & Analytics",
    avgSalary: "₹7 - ₹18 LPA",
    experienceLevel: "Entry to Junior (0-2 yrs)",
    workLifeBalance: "8.2 / 10",
    remoteAvailability: "Very High (80% remote)",
    stressFactor: "Low to Moderate (Stakeholder deadlines, executive presentations)",
    tagline: "Translating ambiguous business questions into actionable statistical models and executive dashboards.",

    mythsVsReality: [
      {
        myth: "Data science is purely about building predictive AI models.",
        reality: "Most company value comes from clean exploratory data analysis, funnel conversion optimization, and clear executive reporting."
      },
      {
        myth: "Basic SQL knowledge is enough; Python is all that matters.",
        reality: "SQL is used every single day. If you cannot write window functions, CTEs, and cohort retention queries, you will struggle in interviews."
      },
      {
        myth: "Showing a 99% accuracy score impresses senior executives.",
        reality: "Executives care about revenue, customer churn reduction, and CAC. You must translate p-values into rupee/dollar business outcomes."
      }
    ],

    dayInTheLife: [
      { time: "09:30 AM", task: "Daily Metrics & Anomaly Check", detail: "Review morning KPIs (DAU, churn, conversion rates) across automated dashboards." },
      { time: "10:30 AM", task: "SQL Data Extraction & Cleansing", detail: "Writing complex multi-table SQL queries in Snowflake/BigQuery to extract user event logs." },
      { time: "01:00 PM", task: "Lunch & Peer Sync", detail: "Informal chat with product managers regarding upcoming experiment metrics." },
      { time: "02:00 PM", task: "Statistical Hypothesis Testing", detail: "Analyzing A/B test results in Python/Jupyter notebook using two-sample t-tests and p-values." },
      { time: "04:00 PM", task: "Dashboard Building & Storytelling", detail: "Creating interactive drill-down charts in PowerBI or Tableau for marketing stakeholders." },
      { time: "05:30 PM", task: "Stakeholder Presentation Prep", detail: "Summarizing findings into a 4-slide crisp executive summary with concrete recommendations." }
    ],

    requiredTechSkills: [
      { name: "Advanced SQL (Window Functions, CTEs)", level: "Advanced", importance: "Must-Have", reason: "The primary language used to pull data from company warehouses." },
      { name: "Python (Pandas, NumPy, Seaborn)", level: "Advanced", importance: "Must-Have", reason: "Standard toolkit for exploratory data analysis, cleaning, and statistics." },
      { name: "Data Visualization (Tableau / PowerBI)", level: "Intermediate", importance: "Must-Have", reason: "Non-technical stakeholders consume your findings through interactive dashboards." },
      { name: "Probability & Inferential Statistics", level: "Intermediate", importance: "Must-Have", reason: "Hypothesis testing, p-values, confidence intervals, sample size calculations." },
      { name: "Excel & Google Sheets (Advanced)", level: "Intermediate", importance: "High", reason: "Quick ad-hoc calculations, VLOOKUP/XLOOKUP, and pivot tables are still ubiquitous." },
      { name: "Scikit-Learn Machine Learning", level: "Working Knowledge", importance: "High", reason: "Linear regression, logistic regression, decision trees for churn & sales forecasting." },
      { name: "Data Storytelling & Presentation", level: "Advanced", importance: "Must-Have", reason: "The best analysis is useless if decision-makers cannot understand the actionable takeaway." }
    ],

    requiredSoftSkills: [
      { name: "Business Acumen", description: "Understanding how the company actually makes money, what customer acquisition costs (CAC) mean, and LTV." },
      { name: "Skepticism & Data Validation", description: "Always questioning whether sudden metric spikes are real growth or duplicate event logging bugs." },
      { name: "Active Listening", description: "Uncovering the real business question behind vague requests like 'can you give me user data?'" },
      { name: "Executive Brevity", description: "Explaining complex statistical distributions in simple, clear business language." }
    ],

    entryLevelResponsibilities: [
      { phase: "Days 1 - 30", title: "Warehouse Schemas & Query Audits", description: "Map out data tables, understand event tracking nomenclature, and run data reconciliation queries." },
      { phase: "Days 31 - 60", title: "Ad-Hoc Analysis & Dashboards", description: "Build automated weekly KPI dashboards and answer ad-hoc queries for sales and marketing teams." },
      { phase: "Days 61 - 90", title: "A/B Testing & Predictive Modeling", description: "Design experiment sample sizes, analyze A/B test split results, and build a customer churn classifier." }
    ],

    commonInterviewTopics: [
      { topic: "SQL Window Functions", question: "Write a query to find the 2nd highest salary in each department using DENSE_RANK() vs ROW_NUMBER()." },
      { topic: "A/B Testing & p-values", question: "What does a p-value of 0.03 mean in an experiment? What is Type I vs Type II error, and how do you determine sample size?" },
      { topic: "Simpson's Paradox", question: "Explain how a trend can appear in different groups of data but disappear or reverse when the groups are combined." },
      { topic: "Handling Missing & Outlier Data", question: "When do you impute missing values with median vs mean, and when is it better to flag them as a distinct category?" },
      { topic: "Business Case Scenario", question: "User engagement dropped 12% in the last 7 days. How would you systematically investigate the root cause?" }
    ],

    readinessChecklist: [
      { id: "ds1", category: "SQL Mastery", text: "Can write complex SQL queries using CTEs, window functions (LEAD, LAG, RANK), and joins without syntax help" },
      { id: "ds2", category: "Python Data Analysis", text: "Completed end-to-end EDA on raw datasets: cleaning nulls, handling datetime, plotting distributions" },
      { id: "ds3", category: "Dashboard Portfolio", text: "Published a public Tableau Public or PowerBI report with interactive filters and clear business KPIs" },
      { id: "ds4", category: "Statistics", text: "Can calculate sample size for experiments, perform hypothesis tests, and explain confidence intervals" },
      { id: "ds5", category: "Predictive Analytics", text: "Built a classification or regression model with proper training/test splits and evaluated ROC-AUC" }
    ]
  },

  {
    id: "cybersecurity-analyst",
    title: "Cybersecurity & SOC Analyst",
    badge: "Mission Critical",
    category: "Information Security",
    avgSalary: "₹7 - ₹19 LPA",
    experienceLevel: "Entry to Junior (0-2 yrs)",
    workLifeBalance: "6.8 / 10",
    remoteAvailability: "Moderate (Shift rotations in SOC)",
    stressFactor: "High during incidents / Active breach investigations",
    tagline: "Monitoring network traffic, defending endpoints, analyzing threats, and enforcing zero-trust policies.",

    mythsVsReality: [
      {
        myth: "Cybersecurity is like the movies where you wear a hoodie and type green commands to hack into satellites.",
        reality: "85% of defensive security is analyzing SIEM log alerts, writing firewall rules, checking phishing emails, and managing patch compliance."
      },
      {
        myth: "You can skip computer networking and jump straight into ethical hacking tools like Metasploit.",
        reality: "If you don't understand TCP/IP flags, subnetting, DNS resolution, and HTTP headers, you will never be able to detect real attacks."
      },
      {
        myth: "Having a CEH certification guarantees you a top security job.",
        reality: "Hiring managers look for hands-on experience on platforms like TryHackMe, HackTheBox, and practical familiarity with tools like Wireshark and Splunk."
      }
    ],

    dayInTheLife: [
      { time: "09:00 AM", task: "Shift Handover & Alert Triage", detail: "Review overnight security alerts flagged by SIEM (Splunk/Wazuh); verify false positives." },
      { time: "10:30 AM", task: "Phishing Incident Analysis", detail: "Isolate a suspicious email attachment in a malware sandbox; analyze headers and malicious URLs." },
      { time: "01:00 PM", task: "Lunch & Threat Intel", detail: "Review CISA advisories and CVE databases for newly released zero-day exploits." },
      { time: "02:00 PM", task: "Vulnerability Scanning", detail: "Run automated Nessus scans against internal server subnets to detect unpatched OpenSSL or Apache bugs." },
      { time: "04:00 PM", task: "Firewall & Endpoint Policy Updates", detail: "Update CrowdStrike / SentinelOne endpoint protection rules and block suspicious IP ranges." },
      { time: "05:30 PM", task: "Incident Documentation", detail: "Write up incident tickets adhering to ISO 27001 / NIST cybersecurity framework standards." }
    ],

    requiredTechSkills: [
      { name: "Computer Networking (TCP/IP, OSI, Subnetting)", level: "Advanced", importance: "Must-Have", reason: "Every cyber attack traverses a network. You must understand packet structures intimately." },
      { name: "SIEM & Log Analysis (Splunk, Elastic)", level: "Intermediate", importance: "Must-Have", reason: "Central hub where all security logs, logins, and threat alerts are correlated." },
      { name: "Linux & Command Line Fundamentals", level: "Advanced", importance: "Must-Have", reason: "Investigating server logs, checking active connections (netstat, lsof), and shell permissions." },
      { name: "Wireshark Packet Analysis", level: "Intermediate", importance: "Must-Have", reason: "Inspecting PCAP files for anomalies, port scans, and cleartext credential leakage." },
      { name: "Vulnerability Assessment (Nessus / Nmap)", level: "Intermediate", importance: "Must-Have", reason: "Scanning networks to discover open ports, outdated software, and misconfigured services." },
      { name: "Python / Bash Scripting", level: "Intermediate", importance: "High", reason: "Automating repetitive log parsing, threat intelligence lookups, and incident reports." },
      { name: "OWASP Top 10 Web Vulnerabilities", level: "Intermediate", importance: "Must-Have", reason: "Understanding SQLi, XSS, CSRF, SSRF, and broken access controls." }
    ],

    requiredSoftSkills: [
      { name: "Attention to Detail", description: "A single unusual port connection or encoded PowerShell command can be the difference between safety and ransomware." },
      { name: "Ethical Integrity", description: "Security professionals handle sensitive data, passwords, and executive communications with absolute trust." },
      { name: "Methodical Investigative Instinct", description: "Treating every anomalous alert like a forensic detective rather than clicking 'ignore'." },
      { name: "Communication Under Incident Pressure", description: "Quickly alerting executives without causing unnecessary panic during containment." }
    ],

    entryLevelResponsibilities: [
      { phase: "Days 1 - 30", title: "SOC Protocol & Tool Familiarity", description: "Learn internal escalation procedures, shadow senior analysts, triage low-severity SIEM alerts." },
      { phase: "Days 31 - 60", title: "Phishing & Endpoint Investigations", description: "Take ownership of reported phishing incidents, isolate infected laptops, and update endpoint blocklists." },
      { phase: "Days 61 - 90", title: "Vulnerability Scanning & Hardening", description: "Run weekly vulnerability assessments across server clusters and assist system admins with patch prioritization." }
    ],

    commonInterviewTopics: [
      { topic: "The 3-Way Handshake & SYN Flooding", question: "Explain SYN, SYN-ACK, ACK. What happens during a SYN flood DoS attack, and how do SYN cookies mitigate it?" },
      { topic: "CIA Triad & Defense-in-Depth", question: "Define Confidentiality, Integrity, Availability with practical examples, and explain what Defense-in-Depth means." },
      { topic: "SQL Injection vs XSS", question: "How does stored XSS differ from reflected XSS? What is the single best architectural defense against SQL Injection?" },
      { topic: "Symmetric vs Asymmetric Encryption", question: "Why does HTTPS use both asymmetric (RSA/ECC) and symmetric (AES) cryptography during a session?" },
      { topic: "Incident Response Lifecycle", question: "Walk through the NIST Incident Response steps: Preparation -> Detection -> Containment -> Eradication -> Recovery -> Lessons Learned." }
    ],

    readinessChecklist: [
      { id: "cs1", category: "Networking", text: "Can explain every layer of the OSI model and analyze a PCAP file in Wireshark" },
      { id: "cs2", category: "Practical Labs", text: "Completed basic rooms on TryHackMe (Pre-Security, Complete Beginner, SOC Level 1)" },
      { id: "cs3", category: "Web Security", text: "Can explain and demonstrate the OWASP Top 10 vulnerabilities (SQLi, XSS, IDOR)" },
      { id: "cs4", category: "Tooling", text: "Used Nmap for network scanning, Nessus for vulnerability scans, and analyzed logs in Splunk" },
      { id: "cs5", category: "Scripting", text: "Written Python/Bash scripts to parse log files and extract IP addresses with regex" }
    ]
  }
];
