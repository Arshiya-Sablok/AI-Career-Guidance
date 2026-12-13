export const APPLICATION_STATUSES = [
  {
    id: 'Applied',
    label: 'Applied',
    description: 'Application submitted and awaiting response',
    badgeClass: 'status-applied'
  },
  {
    id: 'Shortlisted',
    label: 'Shortlisted',
    description: 'Shortlisted for assessment or next round',
    badgeClass: 'status-shortlisted'
  },
  {
    id: 'Interview',
    label: 'Interview',
    description: 'Technical, HR, or managerial interview stage',
    badgeClass: 'status-interview'
  },
  {
    id: 'Rejected',
    label: 'Rejected',
    description: 'Application closed or not selected',
    badgeClass: 'status-rejected'
  },
  {
    id: 'Selected',
    label: 'Selected',
    description: 'Final offer or selection confirmed',
    badgeClass: 'status-selected'
  }
];

export const APPLICATION_CATEGORIES = ['Job', 'Internship', 'Placement Drive'];

export const REMINDER_OPTIONS = [
  { id: 'none', label: 'No Reminder' },
  { id: 'follow-up-3d', label: 'Application Follow-up (In 3 Days)', type: 'Application Follow-up', daysOffset: 3 },
  { id: 'follow-up-7d', label: 'Status Check Reminder (In 7 Days)', type: 'Status Check', daysOffset: 7 },
  { id: 'interview-1d', label: '1 Day Before Interview', type: 'Interview Prep', relativeToInterview: -1 },
  { id: 'interview-2d', label: '2 Days Before Interview', type: 'Interview Prep', relativeToInterview: -2 },
  { id: 'tomorrow', label: 'Remind Me Tomorrow', type: 'Urgent Action', daysOffset: 1 },
  { id: 'custom', label: 'Custom Reminder Date & Type', type: 'Custom Reminder' }
];

export const REMINDER_TYPES = [
  'Application Follow-up',
  'Status Check',
  'Interview Prep',
  'Online Assessment',
  'Offer / Document Deadline',
  'Custom Reminder'
];

export const PRIORITY_LEVELS = ['High', 'Medium', 'Low'];

const offsetDate = (daysFromToday) => {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  return date.toISOString().slice(0, 10);
};

export const initialPlacementDrives = [
  {
    id: 'drive-1',
    company: 'TCS',
    role: 'TCS Digital / Prime Software Engineer',
    category: 'Placement Drive',
    driveMode: 'On-Campus',
    stream: 'CSE / IT / AIML',
    location: 'Pan India',
    compensation: '₹7.0 - ₹9.0 LPA',
    eligibility: '60%+ throughout academics, 0 active backlogs',
    deadline: offsetDate(5),
    tags: ['Java / Python', 'SQL', 'Aptitude', 'OOPs'],
    applyUrl: 'https://nextstep.tcs.com'
  },
  {
    id: 'drive-2',
    company: 'Infosys',
    role: 'Specialist Programmer (SP)',
    category: 'Placement Drive',
    driveMode: 'On-Campus',
    stream: 'CSE / IT / ECE',
    location: 'Bengaluru / Mysuru',
    compensation: '₹9.5 LPA',
    eligibility: 'B.Tech / B.E. 2026 & 2027 batches',
    deadline: offsetDate(7),
    tags: ['DSA', 'Dynamic Programming', 'Python', 'System Design'],
    applyUrl: 'https://www.infosys.com/careers'
  },
  {
    id: 'drive-3',
    company: 'Amazon',
    role: 'SDE Intern (6 Months)',
    category: 'Internship',
    driveMode: 'Off-Campus',
    stream: 'CSE / AIML / IT',
    location: 'Bengaluru / Hyderabad',
    compensation: '₹1,10,000 / month',
    eligibility: 'Pre-final / Final year B.Tech students',
    deadline: offsetDate(4),
    tags: ['Algorithms', 'Graphs', 'C++ / Java', 'Problem Solving'],
    applyUrl: 'https://www.amazon.jobs'
  },
  {
    id: 'drive-4',
    company: 'Razorpay',
    role: 'Backend Engineer — Fresher',
    category: 'Job',
    driveMode: 'Off-Campus',
    stream: 'CSE / IT',
    location: 'Bengaluru (Hybrid)',
    compensation: '₹14 - ₹18 LPA',
    eligibility: 'Strong REST APIs, Databases, and Go/Node/Java basics',
    deadline: offsetDate(9),
    tags: ['Node.js', 'PostgreSQL', 'Redis', 'REST APIs'],
    applyUrl: 'https://razorpay.com/jobs'
  },
  {
    id: 'drive-5',
    company: 'Capgemini',
    role: 'Software Analyst & Cloud Trainee',
    category: 'Placement Drive',
    driveMode: 'On-Campus',
    stream: 'All Branches',
    location: 'Pune / Mumbai / Hyderabad',
    compensation: '₹5.5 - ₹7.5 LPA',
    eligibility: '6.0+ CGPA, Strong communication & pseudocode skills',
    deadline: offsetDate(6),
    tags: ['Pseudocode', 'Cloud Basics', 'SQL', 'Communication'],
    applyUrl: 'https://www.capgemini.com/careers'
  },
  {
    id: 'drive-6',
    company: 'NeuroTech Labs',
    role: 'Machine Learning Intern',
    category: 'Internship',
    driveMode: 'Off-Campus',
    stream: 'AIML / Data Science',
    location: 'Bengaluru (Hybrid)',
    compensation: '₹35,000 / month',
    eligibility: 'Python, PyTorch, and 1+ end-to-end ML project',
    deadline: offsetDate(3),
    tags: ['Python', 'PyTorch', 'NLP', 'Computer Vision'],
    applyUrl: 'https://unstop.com/internships?search=Machine+Learning'
  }
];

export const initialPlacementOpportunities = [
  {
    id: 'pl-1',
    company: 'Amazon',
    role: 'SDE Intern (6 Months)',
    category: 'Internship',
    status: 'Shortlisted',
    priority: 'High',
    compensation: '₹1,10,000 / month',
    location: 'Bengaluru / Hyderabad',
    applicationDate: offsetDate(-6),
    interviewDate: offsetDate(3),
    portalUrl: 'https://www.amazon.jobs',
    tags: ['DSA', 'Graphs', 'Java / C++'],
    interviewNotes: 'Shortlisted after resume screening. Revise sliding window, trees, and Amazon Leadership Principles.',
    reminderOption: 'interview-1d',
    reminderType: 'Interview Prep',
    reminderDate: offsetDate(2),
    reminderDone: false,
    sourceId: 'drive-3'
  },
  {
    id: 'pl-2',
    company: 'TCS',
    role: 'TCS Digital / Prime Software Engineer',
    category: 'Placement Drive',
    status: 'Interview',
    priority: 'High',
    compensation: '₹7.0 - ₹9.0 LPA',
    location: 'Pan India',
    applicationDate: offsetDate(-12),
    interviewDate: offsetDate(2),
    portalUrl: 'https://nextstep.tcs.com',
    tags: ['SQL', 'OOPs', 'Projects'],
    interviewNotes: 'Cleared NQT coding test. Panel will ask DBMS normalization, SQL joins, and final-year project architecture.',
    reminderOption: 'interview-1d',
    reminderType: 'Interview Prep',
    reminderDate: offsetDate(1),
    reminderDone: false,
    sourceId: 'drive-1'
  },
  {
    id: 'pl-3',
    company: 'Infosys',
    role: 'Specialist Programmer (SP)',
    category: 'Job',
    status: 'Applied',
    priority: 'Medium',
    compensation: '₹9.5 LPA',
    location: 'Mysuru / Bengaluru',
    applicationDate: offsetDate(-3),
    interviewDate: '',
    portalUrl: 'https://www.infosys.com/careers',
    tags: ['Algorithms', 'Dynamic Programming', 'Python'],
    interviewNotes: 'Submitted application via campus portal. Awaiting shortlist mail.',
    reminderOption: 'follow-up-3d',
    reminderType: 'Application Follow-up',
    reminderDate: offsetDate(0),
    reminderDone: false,
    sourceId: 'drive-2'
  },
  {
    id: 'pl-4',
    company: 'Cognitive Works',
    role: 'Associate Software Engineer',
    category: 'Job',
    status: 'Selected',
    priority: 'High',
    compensation: '₹8 - ₹11 LPA',
    location: 'Noida / Remote',
    applicationDate: offsetDate(-20),
    interviewDate: offsetDate(-4),
    portalUrl: 'https://unstop.com/jobs?search=Software+Engineer',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    interviewNotes: 'Cleared 2 technical rounds and HR discussion. Offer confirmation received!',
    reminderOption: 'none',
    reminderType: 'Offer / Document Deadline',
    reminderDate: '',
    reminderDone: true,
    sourceId: 'job-2'
  }
];
