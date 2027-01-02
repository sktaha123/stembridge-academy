// Program facts, taken only from the academy's brochures and content brief.

export type ProgramSummary = {
  slug: string;
  name: string;
  audience: string;
  short: string;
  meta: string;
  tag: string;
  bg: string;
};

export const PROGRAMS: ProgramSummary[] = [
  {
    slug: 'foundation',
    name: 'Foundation Program',
    audience: 'Grades 4–7',
    short: 'Science and Maths with strong concepts and confident problem-solving.',
    meta: '5 months · 11 classes per month per subject',
    tag: 'Grades 4–7 · Winter 2027',
    bg: 'linear-gradient(150deg,#FFE9D1,#FFCFA8)',
  },
  {
    slug: 'advanced',
    name: 'Advanced Program',
    audience: 'Standards 8–12',
    short: 'Biology, Chemistry, Physics and Maths, matched to each standard.',
    meta: '11 classes per month per subject',
    tag: 'Std 8–12 · Winter 2027',
    bg: 'linear-gradient(150deg,#E6E1FB,#C8BDF3)',
  },
  {
    slug: 'personalized',
    name: 'Personalised 1:1',
    audience: 'Grade 4 to university',
    short: 'Your curiosity, your goals. Choose any STEM topic; we build the plan.',
    meta: 'One-on-one · flexible schedule',
    tag: 'Grade 4 → University',
    bg: 'radial-gradient(circle at 50% 60%,#3A3350,#1F1D28)',
  },
  {
    slug: 'competitive-exams',
    name: 'Competitive Exams',
    audience: 'NEET revision · more exams soon',
    short: 'NEET Revision Batch in Biology and Chemistry. More exams launching soon.',
    meta: 'Live online · small groups',
    tag: 'NEET Revision · Now open',
    bg: 'linear-gradient(150deg,#DCE8E1,#9BB0A5)',
  },
  {
    slug: 'academic-counselling',
    name: 'Academic Counselling',
    audience: 'Students and parents',
    short: 'Private 1:1 guidance with us for students and parents.',
    meta: 'Online · by appointment',
    tag: 'Students and parents',
    bg: 'linear-gradient(150deg,#F5E6F0,#E4C6DA)',
  },
];

export const PROGRAM_OPTIONS = [
  'Foundation Program (Grades 4–7)',
  'Advanced Program (Std 8–12)',
  'Personalised 1:1 Learning',
  'Competitive Exams (NEET-UG)',
  'Academic Counselling',
  'Homeschooling support',
  'Not sure yet',
];

// ---- Advanced Program (Standards 8–12) ----
export const ADV_SUBJECTS = [
  { name: 'Biology', text: 'Cells, body systems, genetics, plants, ecology and applied biology.', obj: 'dna' },
  { name: 'Chemistry', text: 'Atoms, bonding, acids and bases, carbon chemistry and practical skills.', obj: 'flask' },
  { name: 'Physics', text: 'Motion, forces, energy, light, sound, electricity and magnetism.', obj: 'atom' },
  { name: 'Maths', text: 'Algebra, equations, geometry, trigonometry, statistics and calculus foundations.', obj: 'pi' },
] as const;

export const ADV_MONTHS: { bio: [string, string]; chem: [string, string]; phy: [string, string]; math: [string, string] }[] = [
  {
    bio: ['Cell Biology and the Living World', 'Clear cell concepts, accurate diagrams and confident use of biological vocabulary.'],
    chem: ['Matter, Atoms and the Periodic Table', 'Understand the structure of matter and use the periodic table with confidence.'],
    phy: ['Measurement and Motion', 'Describe motion with graphs and equations and solve numerical problems accurately.'],
    math: ['Number Systems and Algebra', 'Work fluently with numbers and algebraic expressions as a base for all later topics.'],
  },
  {
    bio: ['Human Biology and Body Systems', 'Explain how body systems work together and answer application-based questions.'],
    chem: ['Chemical Bonding and Reactions', 'Write formulae, balance equations and explain how and why reactions happen.'],
    phy: ['Force, Laws of Motion and Gravitation', "Explain everyday motion using Newton's laws and apply them to numerical problems."],
    math: ['Equations and Progressions', 'Form and solve equations from real situations and recognise number patterns.'],
  },
  {
    bio: ['Genetics, Reproduction and Heredity', 'Solve simple genetic crosses and explain how traits are inherited.'],
    chem: ['Acids, Bases, Salts and Solutions', 'Predict acid-base behaviour and work confidently with solutions and concentration.'],
    phy: ['Work, Energy and Heat', 'Apply energy conservation and explain heat transfer in real situations.'],
    math: ['Geometry and Coordinate Geometry', 'Reason visually, write clear geometric proofs and connect geometry to algebra.'],
  },
  {
    bio: ['Plant Physiology, Ecology and Environment', 'Interpret experiments on plants and connect ecology to real environmental issues.'],
    chem: ['Carbon Chemistry and Materials', 'Recognise carbon compounds and connect chemistry to everyday materials.'],
    phy: ['Light and Sound', 'Draw accurate ray diagrams and use wave relationships to solve problems.'],
    math: ['Mensuration and Trigonometry', 'Calculate areas and volumes confidently and apply trigonometry to real problems.'],
  },
  {
    bio: ['Applied Biology and Scientific Thinking', 'Apply biology to unfamiliar case-based questions and interpret scientific data.'],
    chem: ['Practical Chemistry and Applications', 'Handle practical work safely and interpret experimental data accurately.'],
    phy: ['Electricity, Magnetism and Energy', 'Solve circuit problems and explain how electricity and magnetism work together.'],
    math: ['Statistics, Probability and Calculus Foundations', 'Interpret data, reason about chance and build readiness for higher mathematics.'],
  },
];

export const ADV_DEPTH = [
  { std: '8', text: 'Cells and microorganisms' },
  { std: '9', text: 'Organelles and their functions' },
  { std: '10', text: 'Diffusion and osmosis' },
  { std: '11', text: 'Structure and function in depth' },
  { std: '12', text: 'Cell cycle and division' },
];

export const ADV_BY_STANDARD = [
  { std: '8', text: 'Bridge from middle school: clear basics, vocabulary and confidence.' },
  { std: '9', text: 'Build clear concepts and confidence with diagrams, examples and numericals.' },
  { std: '10', text: 'Conceptual mastery, board-exam readiness and application-based problems.' },
  { std: '11', text: 'Deeper subject understanding and foundations for entrance examinations.' },
  { std: '12', text: 'Board-exam excellence with integrated, entrance-level problem solving.' },
];

export const ADV_DELIVERY: [string, string][] = [
  ['Subjects', 'Biology, Chemistry, Physics and Maths'],
  ['Classes', '11 live classes per month for each subject, 60 minutes per class'],
  ['Duration', '5 months'],
  ['Learning support', "Worksheets and practice questions tailored to each student's standard"],
  ['Assessment', 'Monthly topic-based assessments with diagram-based, numerical, data-interpretation and real-life application questions'],
  ['Revision', 'Regular revision and feedback to identify topics that need further practice'],
  ['Parent updates', 'Regular reports on learning, progress and where support is needed'],
];

export const ADV_FUN = [
  ['Demonstrations and practicals', 'Simple experiments and demonstrations that show concepts in action, not just on paper.'],
  ['Case studies and puzzles', 'Real scenarios, maths puzzles and problem challenges that make students think.'],
  ['Visual learning', 'Models, graphs and animations that bring cells, molecules, forces and functions to life.'],
  ['Quizzes and challenges', 'Short, lively quizzes in class to check understanding and keep energy high.'],
  ['Real-world connections', 'Every topic linked to health, technology, engineering, money and the environment.'],
  ['Ask anything', 'A friendly space where every question is welcome and doubts are cleared on the spot.'],
];

export const CLASS_STEPS = [
  ['Concept building', 'Clear explanation with diagrams and real examples.'],
  ['Guided practice', 'Worked questions solved step by step in a small batch.'],
  ['Application', 'Case-based and unfamiliar questions to extend thinking.'],
  ['Assessment', 'Worksheets, monthly tests and individual feedback.'],
];

export const WHY = [
  ['Concept-based learning', 'Understanding comes first, so students can handle questions they have not seen before.', 'bulb'],
  ['Small batches', 'Every student gets focused attention in every class.', 'molecule'],
  ['Learn from anywhere', 'Live online classes with no travel time.', 'globe'],
  ['Exam-ready practice', 'Worksheets, monthly tests and case-based questions for every standard.', 'pencil'],
  ['Parents stay informed', 'Clear updates on learning, progress and where support is needed.', 'cap'],
  ['Four core subjects', 'Biology, Chemistry, Physics and Maths in one connected programme.', 'books'],
] as const;

// ---- Personalised 1:1 ----
export const P11_CHOOSE = [
  ['One subject or several', 'Focus on a single subject or combine a few.'],
  ['Specific chapters or topics', 'Pick exactly the concepts you need.'],
  ['Areas you find challenging', 'Turn weak spots into strengths.'],
  ['Topics beyond your level', 'Move ahead of your current grade.'],
  ['Advanced concepts', 'Explore ideas you are curious about.'],
  ['Links to your interests', 'Academic topics tied to what you love.'],
  ['Goals and exam needs', 'Specific objectives or exam-related requirements.'],
  ['Something else?', 'Just ask. If it is STEM, we will look at how to teach it.'],
];
export const P11_EXAMPLES = ['Algebra', 'Molecular biology', 'Organic chemistry', 'Electromagnetism', 'Calculus', 'Genetics', 'Trigonometry', 'Chemical bonding', 'Quantum ideas', 'Statistics', 'Human physiology', 'Optics', 'Coordinate geometry', 'Thermodynamics', 'Biotechnology', 'Electrochemistry', 'Fractions and decimals', 'Plants and animals', 'Food chains', 'Light and shadows', 'Forces and motion', 'States of matter', 'Ratio and proportion', 'Water cycle', 'Basic geometry', 'Simple machines', 'Human body systems', 'Electricity basics'];
export const P11_FEATURES = [
  ['Individual learning roadmap', "A plan built around the student's existing knowledge, interests and objectives."],
  ['One-on-one attention', 'Dedicated live sessions focused entirely on the individual learner.'],
  ['Flexible learning pace', "Concepts explored at a pace that matches the learner's understanding and progress."],
  ['Customised resources', 'Materials, practice exercises and explanations chosen for the requested topics.'],
  ['Concept-driven teaching', 'Emphasis on understanding principles, connecting ideas and applying knowledge.'],
  ['Continuous progress monitoring', 'Regular feedback and assessments that show understanding and what needs more attention.'],
];
export const P11_STEPS = [
  ['Tell us what you want to learn', 'Share the subjects, topics or concepts you want to explore.'],
  ['Initial discussion', 'We understand your existing knowledge, learning preferences and academic expectations.'],
  ['Personalised learning plan', 'We create an individual roadmap with proposed topics, learning objectives and session structure.'],
  ['Begin your learning journey', 'Attend interactive, live one-on-one online sessions.'],
  ['Track your progress', 'Receive regular feedback and progress evaluations. The plan adapts as your understanding and goals develop.'],
];
export const P11_FORMAT: [string, string][] = [
  ['Learning mode', 'Online, live interactive sessions'],
  ['Format', 'Individual, one-on-one'],
  ['Academic level', 'Grade 4 to university, depending on the subject'],
  ['Subjects', 'Selected according to learner requirements'],
  ['Curriculum', 'Customised'],
  ['Session frequency', 'Based on mutual agreement'],
  ['Session duration', 'Based on learning requirements'],
  ['Programme duration', 'Individually determined'],
  ['Learning resources', 'Customised materials'],
  ['Assessment', 'Regular progress evaluation'],
  ['Fees', 'No fixed fee. We review your enquiry and send personalised fee details'],
  ['Fees', 'Individually quoted based on the requested learning requirements'],
];
export const P11_WHO = [
  'Students seeking individual academic attention',
  'Learners wanting to strengthen specific concepts',
  'Students exploring subjects beyond their school curriculum',
  'Homeschooling students seeking individualized learning',
  'Students interested in advanced or specialized topics',
  'Learners preparing for specific academic goals',
  'Curious individuals who want to learn something new',
];

// ---- Competitive exams ----
/** What international visitors see for Competitive Exams (the NEET Revision Batch is India only). */
export const COMPETITIVE_INTL = {
  audience: 'Launching soon',
  short: 'Preparation for competitive examinations is launching soon. Enquire to get updates.',
  meta: 'Live online · enquire for updates',
  tag: 'Launching soon',
};

export const EXAM_APPROACH = [
  ['Conceptual clarity', 'Understand the underlying principles rather than relying on memorisation.'],
  ['Subject-specific learning', 'Build strong understanding of the topics relevant to the selected examination.'],
  ['Application-based practice', 'Apply concepts to different question formats and unfamiliar problems.'],
  ['Analytical thinking', 'Interpret questions, identify relevant information and approach problems logically.'],
  ['Structured revision', 'Revisit important concepts and strengthen understanding through planned revision.'],
  ['Progress evaluation', 'Use practice and assessments to identify strengths and areas to improve.'],
];
export const EXAM_UPCOMING = [
  { part: 'A', title: 'National-level examinations', groups: [
    { group: 'Medical and life sciences', items: ['NEET-UG', 'CUET-UG science pathways', 'IISER Aptitude Test (IAT)', 'NEST'] },
    { group: 'Engineering and technology', items: ['JEE Main', 'JEE Advanced'] },
    { group: 'Science and maths Olympiads', items: ['NSEB', 'NSEC', 'NSEP', 'NSEJS', 'INBO', 'INChO', 'INPhO', 'IOQM', 'INMO'] },
    { group: 'Other countries', items: ['SAT (USA)', 'ACT (USA)', 'MCAT (USA)', 'AMC 10/12 (USA)', 'UCAT (UK)', 'UKMT Maths Challenges (UK)', 'MDCAT (Pakistan)', 'YKS (Turkey)'] },
  ] },
  { part: 'B', title: 'International STEM competitions', groups: [
    { group: 'Olympiads', items: ['IMO · Maths', 'IPhO · Physics', 'IChO · Chemistry', 'IBO · Biology', 'IJSO · Integrated science', 'IOAA · Astronomy'] },
  ] },
  { part: 'C', title: 'International qualifications', groups: [
    { group: 'Biology, Chemistry, Physics', items: ['AP', 'IB', 'IGCSE', 'A-Level'] },
  ] },
];
