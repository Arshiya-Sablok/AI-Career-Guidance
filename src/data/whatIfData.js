export const availableSkills = [
  // Languages
  { id: "python", name: "Python", category: "Languages", icon: "🐍", hot: true },
  { id: "javascript", name: "JavaScript", category: "Languages", icon: "⚡", hot: true },
  { id: "typescript", name: "TypeScript", category: "Languages", icon: "🔷", hot: true },
  { id: "sql", name: "SQL", category: "Languages", icon: "🗄️", hot: true },
  { id: "java", name: "Java", category: "Languages", icon: "☕" },
  { id: "cpp", name: "C++", category: "Languages", icon: "⚙️" },
  { id: "go", name: "Go (Golang)", category: "Languages", icon: "🚀" },
  { id: "rust", name: "Rust", category: "Languages", icon: "🦀" },

  // Frontend
  { id: "react", name: "React", category: "Frontend", icon: "⚛️", hot: true },
  { id: "nextjs", name: "Next.js", category: "Frontend", icon: "▲", hot: true },
  { id: "tailwind", name: "Tailwind CSS", category: "Frontend", icon: "🎨" },
  { id: "redux", name: "Redux / State Mgmt", category: "Frontend", icon: "🔄" },
  { id: "vue", name: "Vue.js", category: "Frontend", icon: "💚" },

  // Backend & APIs
  { id: "nodejs", name: "Node.js & Express", category: "Backend & APIs", icon: "🟢", hot: true },
  { id: "fastapi", name: "FastAPI", category: "Backend & APIs", icon: "⚡" },
  { id: "spring", name: "Spring Boot", category: "Backend & APIs", icon: "🍃" },
  { id: "django", name: "Django", category: "Backend & APIs", icon: "🎸" },
  { id: "rest_api", name: "REST APIs & Architecture", category: "Backend & APIs", icon: "🌐", hot: true },
  { id: "graphql", name: "GraphQL", category: "Backend & APIs", icon: "🕸️" },

  // Databases
  { id: "postgresql", name: "PostgreSQL", category: "Databases", icon: "🐘", hot: true },
  { id: "mongodb", name: "MongoDB", category: "Databases", icon: "🍃" },
  { id: "redis", name: "Redis & Caching", category: "Databases", icon: "⚡" },
  { id: "snowflake", name: "Snowflake / BigQuery", category: "Databases", icon: "❄️" },
  { id: "vector_db", name: "Vector DBs (Pinecone/Chroma)", category: "Databases", icon: "🧬" },

  // Cloud & DevOps
  { id: "docker", name: "Docker", category: "Cloud & DevOps", icon: "🐳", hot: true },
  { id: "kubernetes", name: "Kubernetes (K8s)", category: "Cloud & DevOps", icon: "☸️" },
  { id: "aws", name: "AWS Cloud Services", category: "Cloud & DevOps", icon: "☁️", hot: true },
  { id: "terraform", name: "Terraform (IaC)", category: "Cloud & DevOps", icon: "🏗️" },
  { id: "cicd", name: "CI/CD & GitHub Actions", category: "Cloud & DevOps", icon: "🔄" },
  { id: "linux", name: "Linux & Shell Scripting", category: "Cloud & DevOps", icon: "🐧" },

  // AI & Data
  { id: "pandas", name: "Pandas & Data Wrangling", category: "AI & Data", icon: "🐼", hot: true },
  { id: "scikit", name: "Scikit-Learn ML", category: "AI & Data", icon: "🧠", hot: true },
  { id: "pytorch", name: "PyTorch Deep Learning", category: "AI & Data", icon: "🔥", hot: true },
  { id: "tableau", name: "Tableau / PowerBI", category: "AI & Data", icon: "📊" },
  { id: "stats", name: "Inferential Statistics", category: "AI & Data", icon: "📈" },
  { id: "llm", name: "LLMs & RAG Architectures", category: "AI & Data", icon: "🤖", hot: true },

  // Core CS
  { id: "dsa", name: "Data Structures & Algorithms", category: "Core CS", icon: "🌳", hot: true },
  { id: "sysdesign", name: "System Design & Scalability", category: "Core CS", icon: "🏛️" },
  { id: "os_net", name: "OS & Computer Networks", category: "Core CS", icon: "🔌" },
  { id: "security", name: "Cybersecurity & OWASP", category: "Core CS", icon: "🛡️" }
];

export const simulatorPresets = [
  {
    name: "Python + SQL Starter",
    desc: "The classic pivot into Data Analytics & Backend",
    skills: ["python", "sql", "pandas", "dsa"]
  },
  {
    name: "Modern Full-Stack",
    desc: "High-demand web development stack",
    skills: ["javascript", "typescript", "react", "nodejs", "postgresql", "docker"]
  },
  {
    name: "AI / GenAI Specialist",
    desc: "Machine Learning, LLMs, and Python engineering",
    skills: ["python", "pandas", "scikit", "pytorch", "fastapi", "llm", "vector_db"]
  },
  {
    name: "Cloud Platform & DevOps",
    desc: "Containers, orchestration, and infrastructure",
    skills: ["linux", "docker", "kubernetes", "aws", "terraform", "cicd", "python"]
  }
];

export const careerRoles = [
  {
    id: "data-analyst",
    title: "Data Analyst / BI Specialist",
    category: "Analytics",
    avgSalary: "₹6 - ₹14 LPA",
    timeToReady: "3 - 5 Months",
    learningCurve: "Moderate",
    codingIntensity: "Moderate",
    mathIntensity: "Moderate",
    remoteRatio: "85%",
    hiringDemand: "Very High",
    description: "Extracts business intelligence, creates dashboards, analyzes growth trends.",
    coreSkills: ["sql", "python", "pandas", "tableau", "stats"],
    secondarySkills: ["postgresql", "snowflake", "dsa"]
  },
  {
    id: "ml-engineer",
    title: "Machine Learning / AI Engineer",
    category: "Artificial Intelligence",
    avgSalary: "₹12 - ₹24 LPA",
    timeToReady: "6 - 9 Months",
    learningCurve: "Steep",
    codingIntensity: "High",
    mathIntensity: "High",
    remoteRatio: "75%",
    hiringDemand: "Explosive",
    description: "Trains deep neural networks, engineers feature pipelines, productionizes models.",
    coreSkills: ["python", "pytorch", "scikit", "pandas", "fastapi", "dsa"],
    secondarySkills: ["docker", "vector_db", "llm", "sql", "aws"]
  },
  {
    id: "backend-developer",
    title: "Backend Software Engineer",
    category: "Software Engineering",
    avgSalary: "₹8 - ₹19 LPA",
    timeToReady: "4 - 6 Months",
    learningCurve: "Moderate to High",
    codingIntensity: "Very High",
    mathIntensity: "Low",
    remoteRatio: "80%",
    hiringDemand: "Very High",
    description: "Architects scalable server architectures, database queries, and microservices.",
    coreSkills: ["nodejs", "sql", "postgresql", "rest_api", "dsa", "docker"],
    secondarySkills: ["redis", "typescript", "python", "aws", "sysdesign", "go"]
  },
  {
    id: "fullstack-developer",
    title: "Full Stack Web Developer",
    category: "Software Engineering",
    avgSalary: "₹9 - ₹20 LPA",
    timeToReady: "5 - 7 Months",
    learningCurve: "Moderate to High",
    codingIntensity: "Very High",
    mathIntensity: "Low",
    remoteRatio: "85%",
    hiringDemand: "Highest",
    description: "Builds client-side user interfaces, backend APIs, and manages deployments.",
    coreSkills: ["javascript", "typescript", "react", "nodejs", "postgresql", "rest_api"],
    secondarySkills: ["docker", "tailwind", "nextjs", "redis", "dsa", "cicd"]
  },
  {
    id: "devops-engineer",
    title: "Cloud & DevOps Engineer",
    category: "Infrastructure",
    avgSalary: "₹9 - ₹22 LPA",
    timeToReady: "5 - 8 Months",
    learningCurve: "Steep",
    codingIntensity: "Moderate",
    mathIntensity: "Low",
    remoteRatio: "80%",
    hiringDemand: "Very High",
    description: "Automates CI/CD deployment pipelines, container orchestration, and cloud reliability.",
    coreSkills: ["docker", "kubernetes", "aws", "linux", "terraform", "cicd"],
    secondarySkills: ["python", "go", "security", "sysdesign"]
  },
  {
    id: "cybersecurity-analyst",
    title: "Cybersecurity Analyst",
    category: "Security",
    avgSalary: "₹7 - ₹18 LPA",
    timeToReady: "4 - 6 Months",
    learningCurve: "Moderate to High",
    codingIntensity: "Moderate",
    mathIntensity: "Low",
    remoteRatio: "65%",
    hiringDemand: "High",
    description: "Defends corporate networks, monitors SIEM logs, audits web application security.",
    coreSkills: ["linux", "os_net", "security", "python"],
    secondarySkills: ["aws", "docker", "dsa", "sql"]
  }
];

// Calculate compatibility score for a career given a list of selected skills
export function calculateCareerMatch(career, selectedSkillIds) {
  let matchedCore = 0;
  career.coreSkills.forEach(s => {
    if (selectedSkillIds.includes(s)) matchedCore++;
  });

  let matchedSecondary = 0;
  career.secondarySkills.forEach(s => {
    if (selectedSkillIds.includes(s)) matchedSecondary++;
  });

  const coreWeight = 0.75;
  const secondaryWeight = 0.25;

  const coreScore = (matchedCore / (career.coreSkills.length || 1)) * 100;
  const secondaryScore = (matchedSecondary / (career.secondarySkills.length || 1)) * 100;

  const rawPercent = Math.round(coreScore * coreWeight + secondaryScore * secondaryWeight);
  const percent = Math.min(98, Math.max(8, rawPercent));

  const missingCore = career.coreSkills.filter(s => !selectedSkillIds.includes(s));
  const missingSecondary = career.secondarySkills.filter(s => !selectedSkillIds.includes(s));

  return {
    career,
    percent,
    matchedCore,
    totalCore: career.coreSkills.length,
    matchedSecondary,
    missingCore,
    missingSecondary,
    isUnlocked: percent >= 65
  };
}

// Find transferable skills between two chosen roles
export function findTransferableSkills(roleAId, roleBId, selectedSkillIds) {
  const roleA = careerRoles.find(r => r.id === roleAId);
  const roleB = careerRoles.find(r => r.id === roleBId);
  if (!roleA || !roleB) return [];

  const allSkillsA = [...roleA.coreSkills, ...roleA.secondarySkills];
  const allSkillsB = [...roleB.coreSkills, ...roleB.secondarySkills];

  const commonSkills = allSkillsA.filter(s => allSkillsB.includes(s));
  
  return commonSkills.map(sId => {
    const skillObj = availableSkills.find(sk => sk.id === sId);
    return {
      id: sId,
      name: skillObj ? skillObj.name : sId,
      icon: skillObj ? skillObj.icon : "✦",
      selected: selectedSkillIds.includes(sId)
    };
  });
}
