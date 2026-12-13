export const sampleProjects = [
  {
    id: "sample-mern-store",
    name: "cloud-mern-ecommerce",
    fullName: "alexstudent/cloud-mern-ecommerce",
    description: "Production-ready full stack e-commerce web application with Stripe payments, Redux state, JWT authentication, and Docker deployment.",
    stars: 42,
    forks: 14,
    openIssues: 3,
    defaultBranch: "main",
    license: "MIT",
    topics: ["react", "nodejs", "express", "mongodb", "redux-toolkit", "stripe", "docker"],
    languages: {
      "TypeScript": 48200,
      "JavaScript": 35400,
      "CSS": 12800,
      "HTML": 4500,
      "Dockerfile": 1200
    },
    readmeContent: `# Cloud MERN E-Commerce Platform

[![CI/CD Status](https://img.shields.io/badge/build-passing-brightgreen)]()
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A scalable full-stack e-commerce marketplace built with React, Node.js, Express, and MongoDB.

## Features
- Complete user authentication with JWT and bcrypt
- Stripe payment intent integration with webhooks
- Product filtering by category, price, and ratings
- Redux Toolkit cart persistence and optimistic UI updates
- Docker Compose multi-container setup (Client, API, Mongo)

## Live Demo
Check out the live deployment on Vercel & Render: https://cloud-mern-store.vercel.app

## Architecture Diagram
Frontend (React + Redux) -> Node.js / Express REST API -> MongoDB Atlas -> Stripe Gateway

## Installation & Setup
\`\`\`bash
git clone https://github.com/alexstudent/cloud-mern-ecommerce.git
cd cloud-mern-ecommerce
npm install
npm run dev
\`\`\`
`,
    skillsDemonstrated: [
      { skill: "Full-Stack Web Architecture", score: 92, evidence: "Separation of concerns between Express controllers, React hooks, and MongoDB models." },
      { skill: "Payment Processing & Webhooks", score: 88, evidence: "Stripe API checkout session handling and webhook event verification." },
      { skill: "State Management & Persistence", score: 90, evidence: "Redux Toolkit slices with localStorage cart synchronization." },
      { skill: "Containerization & DevOps", score: 78, evidence: "Dockerfile multi-stage build and docker-compose.yml configuration." }
    ],
    careerAlignments: [
      { career: "Full Stack Software Engineer", match: 94, reason: "Comprehensive frontend, backend, database, and payment integration." },
      { career: "Cloud & DevOps Engineer", match: 65, reason: "Has Docker setup and basic build scripts, but lacks cloud IaC or K8s." },
      { career: "Data Scientist / Analyst", match: 35, reason: "Standard transactional database schema; no statistical analytics." }
    ],
    improvements: [
      { type: "Testing", priority: "High", text: "Add unit & integration tests using Vitest or Jest; currently 0 test files detected." },
      { type: "Documentation", priority: "Medium", text: "Add an API endpoints specification table in README (e.g. GET /api/products, POST /api/checkout)." },
      { type: "Security", priority: "High", text: "Implement rate-limiting middleware (express-rate-limit) and helmet headers on Express." }
    ]
  },

  {
    id: "sample-ai-lung",
    name: "deep-lung-disease-detector",
    fullName: "priyacodes/deep-lung-disease-detector",
    description: "Deep learning computer vision application classifying chest X-rays into Pneumonia, COVID-19, and Normal using PyTorch and FastAPI.",
    stars: 68,
    forks: 21,
    openIssues: 1,
    defaultBranch: "main",
    license: "Apache-2.0",
    topics: ["pytorch", "deep-learning", "computer-vision", "fastapi", "cnn", "transfer-learning"],
    languages: {
      "Python": 64200,
      "HTML": 3200,
      "Shell": 1800,
      "Dockerfile": 900
    },
    readmeContent: `# Deep Lung Disease Detection from Chest X-Rays

A PyTorch-powered medical image classification system achieving 96.4% test accuracy across 5,800+ validation images.

## Model Details
- Fine-tuned ResNet-50 and EfficientNet-B4 architectures
- Transfer learning with ImageNet pre-trained weights
- Data augmentations: random affine, horizontal flips, Gaussian blur
- Deployed with FastAPI with sub-120ms inference latency

## Evaluation Metrics
- Accuracy: 96.4%
- Precision: 95.8%
- Recall: 97.1%
- ROC-AUC: 0.982

## Quickstart
\`\`\`bash
pip install -r requirements.txt
python train.py --epochs 25 --batch-size 32
uvicorn app.main:app --reload
\`\`\`
`,
    skillsDemonstrated: [
      { skill: "Computer Vision & PyTorch", score: 95, evidence: "Transfer learning with ResNet-50, custom loss function, and PyTorch dataset loaders." },
      { skill: "Statistical Evaluation", score: 92, evidence: "Detailed ROC-AUC curves, precision-recall tradeoffs, and confusion matrix." },
      { skill: "Model Deployment & API", score: 85, evidence: "FastAPI REST endpoint receiving multipart image uploads with validation." }
    ],
    careerAlignments: [
      { career: "AI / ML Engineer", match: 96, reason: "Excellent demonstration of deep learning pipeline, data augmentations, and API serving." },
      { career: "Data Scientist / Analyst", match: 86, reason: "Strong statistical evaluation and exploratory metric analysis." },
      { career: "Full Stack Software Engineer", match: 48, reason: "Lightweight API wrapper; lacks full web frontend and database persistence." }
    ],
    improvements: [
      { type: "Deployment", priority: "High", text: "Create a live demo UI on HuggingFace Spaces or Streamlit Community Cloud so recruiters can test with 1-click." },
      { type: "MLOps", priority: "Medium", text: "Add Weights & Biases or MLflow experiment tracking logs to document training runs." },
      { type: "Documentation", priority: "Low", text: "Include a sample input X-ray image and visual prediction output in the README." }
    ]
  },

  {
    id: "sample-devops-pipeline",
    name: "microservices-k8s-gitops",
    fullName: "rahul-ops/microservices-k8s-gitops",
    description: "Automated GitOps deployment pipeline using Kubernetes, Terraform, ArgoCD, and Prometheus monitoring on AWS EKS.",
    stars: 84,
    forks: 32,
    openIssues: 2,
    defaultBranch: "main",
    license: "MIT",
    topics: ["kubernetes", "terraform", "argocd", "aws", "prometheus", "grafana", "gitops"],
    languages: {
      "HCL": 42100,
      "Shell": 18200,
      "Python": 8400,
      "Dockerfile": 2100
    },
    readmeContent: `# Microservices GitOps on AWS EKS

Production-grade automated infrastructure and continuous delivery for microservices using Terraform and ArgoCD.

## Tech Stack
- AWS EKS (Elastic Kubernetes Service)
- Terraform IaC with remote S3 backend and DynamoDB locking
- ArgoCD declarative GitOps controller
- Prometheus and Grafana metrics scraping and dashboards
`,
    skillsDemonstrated: [
      { skill: "Infrastructure as Code", score: 94, evidence: "Modular Terraform scripts for VPC, EKS cluster, node groups, and IAM roles." },
      { skill: "Kubernetes & GitOps", score: 92, evidence: "ArgoCD Application manifests, helm charts, and ingress routing." },
      { skill: "Observability & Alerting", score: 88, evidence: "Prometheus custom metrics scraping and alertmanager triggers." }
    ],
    careerAlignments: [
      { career: "Cloud & DevOps Engineer", match: 98, reason: "Directly matches modern cloud-native production infrastructure practices." },
      { career: "Full Stack Software Engineer", match: 62, reason: "Understands deployment environments, but lacks frontend/app logic." },
      { career: "AI / ML Engineer", match: 45, reason: "Can deploy containers, but lacks model training and mathematical foundations." }
    ],
    improvements: [
      { type: "Cost Optimization", priority: "Medium", text: "Add Karpenter or AWS Cluster Autoscaler configs for spot instance cost savings." },
      { type: "Security", priority: "High", text: "Include Checkov or tfsec security scanning in GitHub Actions pull requests." },
      { type: "Architecture Visual", priority: "Medium", text: "Add a clear visual architecture diagram of the AWS VPC and EKS cluster layout." }
    ]
  }
];

// Helper to audit a repository
export function auditRepositoryData({ repoName, description, stars, languages, readmeContent, topics = [] }) {
  const languageNames = Object.keys(languages || {});
  const totalBytes = Object.values(languages || {}).reduce((a, b) => a + b, 0) || 1;
  
  // Calculate language percentages
  const languagePercentages = languageNames.map(lang => ({
    name: lang,
    bytes: languages[lang],
    percent: Math.round((languages[lang] / totalBytes) * 100)
  })).sort((a, b) => b.percent - a.percent);

  // Documentation Score calculation (0 - 100)
  let docScore = 20; // base score for existing
  const checks = [];

  const readmeLower = (readmeContent || "").toLowerCase();
  
  // Check 1: Description
  if (description && description.length > 25) {
    docScore += 10;
    checks.push({ name: "Repository Description", passed: true, detail: "Clean summary in repository header." });
  } else {
    checks.push({ name: "Repository Description", passed: false, detail: "Description is missing or too brief (<25 chars)." });
  }

  // Check 2: README Length
  if (readmeContent && readmeContent.length > 400) {
    docScore += 15;
    checks.push({ name: "Detailed README Content", passed: true, detail: "README contains substantive documentation." });
  } else {
    checks.push({ name: "Detailed README Content", passed: false, detail: "README is missing or too short to explain architecture." });
  }

  // Check 3: Installation & Quickstart
  if (readmeLower.includes("install") || readmeLower.includes("setup") || readmeLower.includes("getting started") || readmeLower.includes("quickstart")) {
    docScore += 15;
    checks.push({ name: "Setup / Installation Commands", passed: true, detail: "Clear step-by-step instructions for local execution." });
  } else {
    checks.push({ name: "Setup / Installation Commands", passed: false, detail: "Add clear installation commands (e.g. `npm install`, `pip install`)." });
  }

  // Check 4: Demo / Screenshots
  if (readmeLower.includes("demo") || readmeLower.includes("http") || readmeLower.includes("screenshot") || readmeLower.includes(".png") || readmeLower.includes(".gif")) {
    docScore += 15;
    checks.push({ name: "Live Demo / Screenshots", passed: true, detail: "Recruiters can immediately view the live application." });
  } else {
    checks.push({ name: "Live Demo / Screenshots", passed: false, detail: "Missing live deployment link or visual GIF/screenshot demo." });
  }

  // Check 5: Badges & License
  if (readmeLower.includes("license") || readmeLower.includes("shields.io") || readmeLower.includes("badge")) {
    docScore += 15;
    checks.push({ name: "Status Badges & License", passed: true, detail: "Shows open-source license and build/version status." });
  } else {
    checks.push({ name: "Status Badges & License", passed: false, detail: "Add status badges (CI/CD, license, version) for professional polish." });
  }

  // Check 6: Topics / Tags
  if (topics.length >= 3) {
    docScore += 10;
    checks.push({ name: "GitHub Topics / Tags", passed: true, detail: `Tagged with ${topics.length} relevant technologies.` });
  } else {
    checks.push({ name: "GitHub Topics / Tags", passed: false, detail: "Add at least 4-5 topics to improve discoverability." });
  }

  docScore = Math.min(100, Math.max(30, docScore));

  // Infer Skills from Tech
  const detectedSkills = [];
  const primaryLang = languageNames[0] || "JavaScript";

  if (languageNames.includes("TypeScript") || languageNames.includes("JavaScript")) {
    detectedSkills.push({ skill: "Frontend & Full-Stack JS", score: 88, evidence: `Core codebase built in ${primaryLang} with component modularity.` });
  }
  if (languageNames.includes("Python")) {
    detectedSkills.push({ skill: "Python Scripting & Data", score: 90, evidence: "Leveraging Python standard libraries, data manipulation, and automation." });
  }
  if (topics.includes("docker") || languageNames.includes("Dockerfile") || readmeLower.includes("docker")) {
    detectedSkills.push({ skill: "Containerization & DevOps", score: 85, evidence: "Contains Dockerfile and container configuration." });
  }
  if (topics.includes("api") || topics.includes("express") || topics.includes("fastapi") || readmeLower.includes("api")) {
    detectedSkills.push({ skill: "REST API & Microservices", score: 86, evidence: "Designs client-server endpoints with structured request/response cycles." });
  }
  if (topics.includes("mongodb") || topics.includes("postgresql") || topics.includes("sql") || readmeLower.includes("database")) {
    detectedSkills.push({ skill: "Database Integration", score: 84, evidence: "Persisting data models with relational or NoSQL storage." });
  }

  if (detectedSkills.length === 0) {
    detectedSkills.push({ skill: "Core Programming Fundamentals", score: 80, evidence: `Clean implementation using ${primaryLang}.` });
  }

  // Career Alignments
  let fullStackScore = 50;
  let aiMlScore = 30;
  let devOpsScore = 35;
  let dataScore = 30;

  if (languageNames.includes("JavaScript") || languageNames.includes("TypeScript") || topics.includes("react")) fullStackScore += 35;
  if (languageNames.includes("HTML") || languageNames.includes("CSS")) fullStackScore += 10;
  if (languageNames.includes("Python") || topics.includes("pytorch") || topics.includes("machine-learning")) aiMlScore += 55;
  if (topics.includes("docker") || topics.includes("kubernetes") || languageNames.includes("HCL")) devOpsScore += 50;
  if (topics.includes("sql") || languageNames.includes("Jupyter Notebook")) dataScore += 45;

  const careerAlignments = [
    { career: "Full Stack Software Engineer", match: Math.min(96, fullStackScore), reason: "Frontend + Backend languages and web application components." },
    { career: "AI / ML Engineer", match: Math.min(96, aiMlScore), reason: "Mathematical, algorithmic, and data modeling frameworks." },
    { career: "Cloud & DevOps Engineer", match: Math.min(96, devOpsScore), reason: "Infrastructure automation, containerization, and configuration." },
    { career: "Data Scientist / Analyst", match: Math.min(96, dataScore), reason: "Data querying, statistical analysis, and dashboarding capabilities." }
  ].sort((a, b) => b.match - a.match);

  // Suggested Improvements
  const improvements = [];
  if (!readmeLower.includes("test") && !topics.includes("testing")) {
    improvements.push({ type: "Quality Assurance", priority: "High", text: "Add automated unit tests (e.g. Jest, PyTest) and display a test passing badge." });
  }
  if (!readmeLower.includes("http") && !readmeLower.includes("demo")) {
    improvements.push({ type: "Recruiter Showcase", priority: "High", text: "Deploy your project to a free cloud host (Vercel, Render, HuggingFace) and put the live URL at the very top of your README." });
  }
  if (!readmeLower.includes("architecture") && !readmeLower.includes("diagram")) {
    improvements.push({ type: "System Design", priority: "Medium", text: "Include an ASCII or visual Mermaid architecture diagram explaining data flow." });
  }
  if (!readmeLower.includes("license")) {
    improvements.push({ type: "Open Source Polish", priority: "Medium", text: "Add an explicit open-source license (such as MIT or Apache-2.0) to your repository." });
  }

  // Project recommendations tailored to their highest career match
  const topCareer = careerAlignments[0].career;
  const recommendedNextProjects = getRecommendedProjectsForCareer(topCareer);

  return {
    docScore,
    checks,
    languagePercentages,
    detectedSkills,
    careerAlignments,
    improvements,
    recommendedNextProjects
  };
}

export function getRecommendedProjectsForCareer(career) {
  switch (career) {
    case "AI / ML Engineer":
      return [
        { title: "RAG Knowledge Base with LangChain & Pinecone", difficulty: "Intermediate", impact: "Very High", tech: ["Python", "FastAPI", "Vector DB", "LLM APIs"] },
        { title: "Real-Time Object Detection / Video Pipeline", difficulty: "Advanced", impact: "High", tech: ["PyTorch", "YOLOv8", "OpenCV", "Docker"] },
        { title: "Financial Time-Series Forecasting Microservice", difficulty: "Intermediate", impact: "High", tech: ["Scikit-Learn", "XGBoost", "FastAPI", "MLflow"] }
      ];
    case "Cloud & DevOps Engineer":
      return [
        { title: "Multi-Environment EKS Cluster with Terraform", difficulty: "Advanced", impact: "Very High", tech: ["AWS", "Terraform", "Kubernetes", "Helm"] },
        { title: "Zero-Downtime Blue-Green Deployment Pipeline", difficulty: "Intermediate", impact: "High", tech: ["GitHub Actions", "Docker", "AWS ECS", "Bash"] },
        { title: "Distributed System Monitoring with Prometheus & Grafana", difficulty: "Intermediate", impact: "High", tech: ["Prometheus", "Grafana", "Node Exporter", "AlertManager"] }
      ];
    case "Data Scientist / Analyst":
      return [
        { title: "End-to-End Customer Churn & LTV Analytics", difficulty: "Intermediate", impact: "Very High", tech: ["Python", "Pandas", "PostgreSQL", "Tableau"] },
        { title: "Automated ETL Pipeline on Snowflake / BigQuery", difficulty: "Intermediate", impact: "High", tech: ["SQL", "dbt", "Airflow", "Python"] },
        { title: "Public Interactive COVID/Economic Impact Dashboard", difficulty: "Beginner-Intermediate", impact: "High", tech: ["PowerBI", "SQL", "Seaborn"] }
      ];
    default:
      return [
        { title: "SaaS Workflow Platform with Multi-Tenant Auth & Billing", difficulty: "Intermediate-Advanced", impact: "Very High", tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "Stripe"] },
        { title: "Real-Time Collaborative Document Editor", difficulty: "Advanced", impact: "Very High", tech: ["WebSockets", "React", "Redis", "Docker"] },
        { title: "Developer API Gateway with Rate-Limiting & JWT", difficulty: "Intermediate", impact: "High", tech: ["Node.js", "Express", "Redis", "Swagger"] }
      ];
  }
}
