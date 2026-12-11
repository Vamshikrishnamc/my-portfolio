export interface SkillItem {
  id: string;
  name: string;
  descriptor: string;
  icon: string;
  accent: 'primary' | 'secondary' | 'tertiary' | 'neutral';
  category: 'technical' | 'computer' | 'personal';
  focusArea: string;
  experienceNote: string;
  sampleTopics: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'AI & ML' | 'Systems & SQL' | 'Algorithms & Web';
  year: string;
  stack: string[];
  summary: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  architectureNote: string;
  codeSnippet: string;
  codeFilename: string;
  metrics: { label: string; value: string }[];
}

export const CONTACT_EMAIL = 'vamshikrishnamcv@gmail.com';
export const GITHUB_URL = 'https://github.com/vamshikrishna-aiml';
export const LINKEDIN_URL = 'https://linkedin.com/in/vamshikrishna-aiml';

export const IDE_TABS = [
  {
    id: 'profile',
    filename: 'vamshi_profile.ts',
    language: 'TypeScript',
    lines: [
      { tokens: [{ text: 'const ', cls: 'text-secondary-fixed font-semibold' }, { text: 'student', cls: 'text-primary-container' }, { text: ': ', cls: 'text-on-surface-variant' }, { text: 'Engineer', cls: 'text-tertiary' }, { text: ' = {', cls: 'text-on-surface' }] },
      { tokens: [{ text: '  name', cls: 'text-on-surface-variant' }, { text: ': ', cls: 'text-on-surface' }, { text: '"Vamshi Krishna"', cls: 'text-primary' }, { text: ',', cls: 'text-on-surface' }] },
      { tokens: [{ text: '  year', cls: 'text-on-surface-variant' }, { text: ': ', cls: 'text-on-surface' }, { text: '"Second-Year B.Tech"', cls: 'text-primary' }, { text: ',', cls: 'text-on-surface' }] },
      { tokens: [{ text: '  major', cls: 'text-on-surface-variant' }, { text: ': ', cls: 'text-on-surface' }, { text: '"CSE (AI & ML)"', cls: 'text-primary' }, { text: ',', cls: 'text-on-surface' }] },
      { tokens: [{ text: '  status', cls: 'text-on-surface-variant' }, { text: ': ', cls: 'text-on-surface' }, { text: '"Exploring & Building"', cls: 'text-secondary' }, { text: ',', cls: 'text-on-surface' }] },
      { tokens: [{ text: '  passions', cls: 'text-on-surface-variant' }, { text: ': [', cls: 'text-on-surface' }] },
      { tokens: [{ text: '    "Artificial Intelligence"', cls: 'text-primary' }, { text: ',', cls: 'text-on-surface' }] },
      { tokens: [{ text: '    "Machine Learning"', cls: 'text-primary' }, { text: ',', cls: 'text-on-surface' }] },
      { tokens: [{ text: '    "Full Stack Web"', cls: 'text-primary' }, { text: ',', cls: 'text-on-surface' }] },
      { tokens: [{ text: '    "Problem Solving"', cls: 'text-primary' }] },
      { tokens: [{ text: '  ]', cls: 'text-on-surface' }] },
      { tokens: [{ text: '};', cls: 'text-on-surface' }] },
    ],
    rawText: `const student: Engineer = {
  name: "Vamshi Krishna",
  year: "Second-Year B.Tech",
  major: "CSE (AI & ML)",
  status: "Exploring & Building",
  passions: [
    "Artificial Intelligence",
    "Machine Learning",
    "Full Stack Web",
    "Problem Solving"
  ]
};`,
  },
  {
    id: 'roadmap',
    filename: 'learning_focus.py',
    language: 'Python',
    lines: [
      { tokens: [{ text: 'focus_areas', cls: 'text-primary-container' }, { text: ' = {', cls: 'text-on-surface' }] },
      { tokens: [{ text: '    "foundations"', cls: 'text-primary' }, { text: ': [', cls: 'text-on-surface' }, { text: '"C"', cls: 'text-secondary' }, { text: ', ', cls: 'text-on-surface' }, { text: '"Python"', cls: 'text-secondary' }, { text: ', ', cls: 'text-on-surface' }, { text: '"DBMS"', cls: 'text-secondary' }, { text: '],', cls: 'text-on-surface' }] },
      { tokens: [{ text: '    "web_stack"', cls: 'text-primary' }, { text: ': [', cls: 'text-on-surface' }, { text: '"HTML/CSS"', cls: 'text-secondary' }, { text: ', ', cls: 'text-on-surface' }, { text: '"JavaScript"', cls: 'text-secondary' }, { text: ', ', cls: 'text-on-surface' }, { text: '"React"', cls: 'text-secondary' }, { text: '],', cls: 'text-on-surface' }] },
      { tokens: [{ text: '    "intelligence"', cls: 'text-primary' }, { text: ': [', cls: 'text-on-surface' }, { text: '"Linear Algebra"', cls: 'text-tertiary' }, { text: ', ', cls: 'text-on-surface' }, { text: '"ML Basics"', cls: 'text-tertiary' }, { text: '],', cls: 'text-on-surface' }] },
      { tokens: [{ text: '    "collaborative"', cls: 'text-primary' }, { text: ': ', cls: 'text-on-surface' }, { text: 'True', cls: 'text-secondary-fixed font-semibold' }] },
      { tokens: [{ text: '}', cls: 'text-on-surface' }] },
      { tokens: [{ text: '', cls: 'text-on-surface' }] },
      { tokens: [{ text: 'def ', cls: 'text-secondary-fixed font-semibold' }, { text: 'build_next', cls: 'text-primary-container' }, { text: '(idea: str) -> str:', cls: 'text-on-surface' }] },
      { tokens: [{ text: '    return ', cls: 'text-secondary-fixed font-semibold' }, { text: 'f"Prototype & iterate on {idea}"', cls: 'text-primary' }] },
    ],
    rawText: `focus_areas = {
    "foundations": ["C", "Python", "DBMS"],
    "web_stack": ["HTML/CSS", "JavaScript", "React"],
    "intelligence": ["Linear Algebra", "ML Basics"],
    "collaborative": True
}

def build_next(idea: str) -> str:
    return f"Prototype & iterate on {idea}"`,
  },
];

export const TECHNICAL_SKILLS: SkillItem[] = [
  {
    id: 'c-prog',
    name: 'C Programming',
    descriptor: 'Core Logic',
    icon: 'terminal',
    accent: 'primary',
    category: 'technical',
    focusArea: 'Structured programming & memory fundamentals',
    experienceNote: 'Building algorithmic exercises with loops, arrays, pointers, recursion, and file handling.',
    sampleTopics: ['Pointers & Arrays', 'Control Flow', 'Sorting Algorithms', 'File I/O'],
  },
  {
    id: 'python-prog',
    name: 'Python Programming',
    descriptor: 'Scripting',
    icon: 'data_object',
    accent: 'secondary',
    category: 'technical',
    focusArea: 'Problem solving & AI/ML foundations',
    experienceNote: 'Writing clean Python scripts for data manipulation, automation, and introductory ML models.',
    sampleTopics: ['Data Structures', 'NumPy Basics', 'List Comprehensions', 'Functions & Modules'],
  },
  {
    id: 'html-css',
    name: 'HTML & CSS',
    descriptor: 'Styling',
    icon: 'code',
    accent: 'primary',
    category: 'technical',
    focusArea: 'Semantic markup & responsive layout',
    experienceNote: 'Structuring accessible web pages using Flexbox, CSS Grid, and responsive design tokens.',
    sampleTopics: ['Semantic HTML5', 'Flexbox & Grid', 'Responsive Breakpoints', 'CSS Variables'],
  },
  {
    id: 'js-basics',
    name: 'JavaScript Basics',
    descriptor: 'DOM / ES6',
    icon: 'braces',
    accent: 'secondary',
    category: 'technical',
    focusArea: 'Client-side interactivity & logic',
    experienceNote: 'Manipulating DOM state, handling browser events, and working with modern ES6 syntax.',
    sampleTopics: ['DOM Events', 'Array Methods', 'Async Basics', 'Form Validation'],
  },
  {
    id: 'mysql-dbms',
    name: 'MySQL & DBMS',
    descriptor: 'Relational',
    icon: 'database',
    accent: 'primary',
    category: 'technical',
    focusArea: 'Structured data & relational queries',
    experienceNote: 'Designing normalized tables, writing JOIN queries, and enforcing primary/foreign key constraints.',
    sampleTopics: ['SQL Queries', 'Normalization (1NF-3NF)', 'Joins & Aggregations', 'Schema Design'],
  },
  {
    id: 'react-basic',
    name: 'Basic React.js',
    descriptor: 'Components',
    icon: 'layers',
    accent: 'primary',
    category: 'technical',
    focusArea: 'Modular UI & component state',
    experienceNote: 'Building reusable functional components with props, hooks (`useState`), and clean state flows.',
    sampleTopics: ['JSX & Props', 'useState Hook', 'Conditional Rendering', 'Component Composition'],
  },
  {
    id: 'aiml-fundamentals',
    name: 'AI & ML Fundamentals',
    descriptor: 'Specialization',
    icon: 'cpu',
    accent: 'tertiary',
    category: 'technical',
    focusArea: 'Core B.Tech CSE specialization',
    experienceNote: 'Studying supervised vs. unsupervised learning, linear regression, classification, and model evaluation.',
    sampleTopics: ['Linear Regression', 'k-NN Classification', 'Train/Test Splits', 'Feature Scaling'],
  },
];

export const COMPUTER_SKILLS: SkillItem[] = [
  {
    id: 'ms-word',
    name: 'Microsoft Word',
    descriptor: 'Documentation',
    icon: 'file-text',
    accent: 'secondary',
    category: 'computer',
    focusArea: 'Academic reports & technical write-ups',
    experienceNote: 'Formatting structured lab records, project documentation, and clean multi-section reports.',
    sampleTopics: ['Lab Documentation', 'Formatting & Styles', 'Academic Reports'],
  },
  {
    id: 'ms-ppt',
    name: 'Microsoft PowerPoint',
    descriptor: 'Presentations',
    icon: 'presentation',
    accent: 'primary',
    category: 'computer',
    focusArea: 'Visual storytelling & project demos',
    experienceNote: 'Creating clear slide decks for seminar presentations and team project walkthroughs.',
    sampleTopics: ['Technical Seminars', 'Architecture Slides', 'Visual Clarity'],
  },
  {
    id: 'ms-excel',
    name: 'Microsoft Excel',
    descriptor: 'Spreadsheets',
    icon: 'table',
    accent: 'primary',
    category: 'computer',
    focusArea: 'Data organization & quick analysis',
    experienceNote: 'Using formulas, pivot summaries, and charts to inspect datasets before modeling.',
    sampleTopics: ['Formulas & Functions', 'Data Cleaning', 'Chart Visualization'],
  },
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    descriptor: 'Primary IDE',
    icon: 'terminal-square',
    accent: 'primary',
    category: 'computer',
    focusArea: 'Daily coding & debugging environment',
    experienceNote: 'Configured with language extensions, integrated terminal workflows, and linting shortcuts.',
    sampleTopics: ['Integrated Terminal', 'Debugger Breakpoints', 'Workspace Extensions'],
  },
  {
    id: 'git-github',
    name: 'Git & GitHub',
    descriptor: 'Version Control',
    icon: 'git-branch',
    accent: 'secondary',
    category: 'computer',
    focusArea: 'Branching, commits & collaboration',
    experienceNote: 'Tracking project history, managing feature branches, and collaborating via repositories.',
    sampleTopics: ['Commit History', 'Branch & Merge', 'Pull Requests'],
  },
];

export const PERSONAL_SKILLS: SkillItem[] = [
  {
    id: 'problem-solving',
    name: 'Problem-Solving',
    descriptor: 'Analytical',
    icon: 'check-circle',
    accent: 'primary',
    category: 'personal',
    focusArea: 'Breaking down complex challenges',
    experienceNote: 'Decomposing programming tasks into verifiable sub-problems and tracing edge cases systematically.',
    sampleTopics: ['Logical Decomposition', 'Edge-Case Tracing', 'Debugging'],
  },
  {
    id: 'quick-learning',
    name: 'Quick Learning',
    descriptor: 'Adaptive',
    icon: 'zap',
    accent: 'secondary',
    category: 'personal',
    focusArea: 'Rapidly picking up new frameworks',
    experienceNote: 'Reading documentation effectively and turning unfamiliar concepts into working mini-prototypes.',
    sampleTopics: ['Self-Directed Study', 'Rapid Prototyping', 'Curiosity'],
  },
  {
    id: 'teamwork',
    name: 'Teamwork & Collab',
    descriptor: 'Cooperative',
    icon: 'users',
    accent: 'tertiary',
    category: 'personal',
    focusArea: 'Building alongside peers',
    experienceNote: 'Collaborating in study groups and lab teams with clear ownership and mutual code reviews.',
    sampleTopics: ['Peer Collaboration', 'Shared Ownership', 'Active Listening'],
  },
  {
    id: 'communication',
    name: 'Communication Skills',
    descriptor: 'Clear',
    icon: 'message-square',
    accent: 'neutral',
    category: 'personal',
    focusArea: 'Explaining technical ideas clearly',
    experienceNote: 'Articulating problem statements, algorithmic logic, and project goals concisely to peers and mentors.',
    sampleTopics: ['Technical Explanations', 'Written Clarity', 'Presentations'],
  },
  {
    id: 'time-management',
    name: 'Time Management',
    descriptor: 'Disciplined',
    icon: 'clock',
    accent: 'neutral',
    category: 'personal',
    focusArea: 'Balancing academics & hands-on building',
    experienceNote: 'Structuring weekly study blocks to balance B.Tech coursework with self-paced coding practice.',
    sampleTopics: ['Milestone Planning', 'Consistent Practice', 'Deadline Focus'],
  },
  {
    id: 'adaptability',
    name: 'Adaptability',
    descriptor: 'Flexible',
    icon: 'refresh-cw',
    accent: 'neutral',
    category: 'personal',
    focusArea: 'Navigating changing requirements',
    experienceNote: 'Adjusting approaches quickly when encountering unfamiliar languages, tools, or project constraints.',
    sampleTopics: ['Iterative Feedback', 'Tool Switching', 'Resilience'],
  },
  {
    id: 'creativity-leadership',
    name: 'Creativity & Leadership',
    descriptor: 'Initiative',
    icon: 'lightbulb',
    accent: 'tertiary',
    category: 'personal',
    focusArea: 'Taking ownership of new ideas',
    experienceNote: 'Proposing fresh project angles and helping coordinate team tasks from ideation to delivery.',
    sampleTopics: ['Project Ideation', 'Team Coordination', 'Initiative'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'neural-classifier',
    title: 'Iris & Pattern Classifier Lab',
    category: 'AI & ML',
    year: '2026',
    stack: ['Python', 'NumPy', 'Scikit-learn'],
    summary:
      'An interactive supervised classification study exploring k-Nearest Neighbors and decision boundaries across multi-dimensional feature spaces.',
    image: '/src/assets/images/project_neural_iris_1796959853285.jpg',
    imageAlt: 'Visualization of neural decision boundaries and clustered data points',
    highlights: [
      'Implemented feature normalization and stratified train/test splitting in Python.',
      'Evaluated k-NN accuracy across k = 1 to 15 to balance bias and variance.',
      'Visualized non-linear decision contours and confusion matrices for model diagnostics.',
    ],
    architectureNote:
      'Built as a modular Python notebook and CLI evaluation script separating preprocessing, distance computation, and metric reporting.',
    codeFilename: 'knn_evaluator.py',
    codeSnippet: `def evaluate_knn(X_train, y_train, X_test, y_test, k=5):
    model = KNeighborsClassifier(n_neighbors=k, metric="euclidean")
    model.fit(X_train, y_train)
    preds = model.predict(X_test)
    accuracy = (preds == y_test).mean()
    return round(float(accuracy) * 100, 2)`,
    metrics: [
      { label: 'Peak Accuracy', value: '96.7%' },
      { label: 'Optimal Neighbors', value: 'k = 5' },
      { label: 'Features', value: '4 dims' },
    ],
  },
  {
    id: 'student-dbms',
    title: 'Academic Records Relational DBMS',
    category: 'Systems & SQL',
    year: '2026',
    stack: ['MySQL', 'DBMS', 'Python'],
    summary:
      'A normalized relational database schema and query toolkit managing student enrollments, course credits, and semester grade transcripts.',
    image: '/src/assets/images/project_dbms_architecture_1796959854062.jpg',
    imageAlt: 'Isometric layered relational database architecture diagram',
    highlights: [
      'Normalized tables to 3NF with strict foreign key and check constraints.',
      'Authored multi-table JOIN and GROUP BY queries for GPA and attendance summaries.',
      'Automated CSV batch ingestion and query verification using Python scripts.',
    ],
    architectureNote:
      'Structured around four core entities (Students, Courses, Enrollments, Assessments) to eliminate update anomalies and preserve referential integrity.',
    codeFilename: 'transcript_query.sql',
    codeSnippet: `SELECT s.roll_no, s.full_name,
       ROUND(AVG(e.grade_points), 2) AS sgpa,
       COUNT(e.course_id) AS courses_completed
FROM students s
JOIN enrollments e ON s.student_id = e.student_id
GROUP BY s.student_id
ORDER BY sgpa DESC;`,
    metrics: [
      { label: 'Schema Form', value: '3NF' },
      { label: 'Core Tables', value: '4 entities' },
      { label: 'Integrity', value: 'FK + Check' },
    ],
  },
  {
    id: 'algo-visualizer',
    title: 'Algorithm & Complexity Explorer',
    category: 'Algorithms & Web',
    year: '2026',
    stack: ['C', 'JavaScript', 'HTML/CSS'],
    summary:
      'A visual workbench pairing C algorithm implementations with an interactive browser step-tracer for sorting and graph traversal.',
    image: '/src/assets/images/project_algo_matrix_1796959854106.jpg',
    imageAlt: 'Geometric graph traversal paths and sorting bars visualization',
    highlights: [
      'Implemented Bubble, Insertion, Merge Sort, and BFS in C for time-complexity benchmarking.',
      'Built a clean DOM-based step animator in JavaScript to inspect swaps and comparisons.',
      'Added operation counters to compare O(n^2) vs. O(n log n) growth empirically.',
    ],
    architectureNote:
      'Separates deterministic algorithm state snapshots from the rendering loop so users can step forward through each comparison.',
    codeFilename: 'merge_sort.c',
    codeSnippet: `void mergeSort(int arr[], int left, int right) {
    if (left >= right) return;
    int mid = left + (right - left) / 2;
    mergeSort(arr, left, mid);
    mergeSort(arr, mid + 1, right);
    merge(arr, left, mid, right);
}`,
    metrics: [
      { label: 'Algorithms', value: '6 core' },
      { label: 'Complexity', value: 'O(n log n)' },
      { label: 'Languages', value: 'C + ES6' },
    ],
  },
];
