export const personalInfo = {
  name: 'Alok Kumar Panday',
  handle: 'Alok345',
  role: 'Backend & Full-Stack Engineer',
  tagline: 'I build and maintain PHP and MySQL applications, REST APIs, and internal dashboards.',
  bio: 'I’m a Software Development Engineer II at TestGrid, where I build backend features for codeless and scriptless test automation. My work includes audit history, project-level access control, and validation before tests run.',
  location: 'Surat, India',
  availability: 'Open to scoped freelance projects',
  github: 'https://github.com/Alok345',
  linkedin: 'https://www.linkedin.com/in/alok31/',
  stats: [
    { label: 'TestGrid features owned', value: '40+' },
    { label: 'TestGrid product modules', value: '3' },
  ],
};

export const skillCategories = [
  {
    title: 'Backend & APIs',
    description: 'Application logic, data models, and API integrations.',
    skills: ['PHP', 'CodeIgniter', 'MySQL', 'REST APIs', 'Node.js', 'NestJS'],
  },
  {
    title: 'Frontend',
    description: 'Admin dashboards and responsive web screens.',
    skills: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    title: 'Tools & Cloud',
    description: 'Version control, deployment, and cross-platform apps.',
    skills: ['Git', 'Firebase', 'Google Cloud', 'Flutter', 'Dart'],
  },
];

export const experiences = [
  {
    period: 'Mar 2026 — Present',
    title: 'Software Development Engineer II',
    organization: 'TestGrid',
    summary: 'Build PHP, MySQL, and JavaScript features for a test automation platform. Work on audit history, access control, validation, and production issue investigation.',
  },
  {
    period: 'Jun 2025 — Mar 2026',
    title: 'Software Developer',
    organization: 'AD2Click Media',
    summary: 'Built a cross-platform Flutter and Dart application for web and mobile and contributed to its Google Play release.',
  },
  {
    period: 'Jun 2024 — Jun 2025',
    title: 'Software Development Engineer',
    organization: 'Electromotion',
    summary: 'Built internal HRMS, attendance, and EV dashboards using Next.js, TypeScript, Firebase, and Google Cloud.',
  },
];

export const projects = [
  {
    "id": 1,
    "title": "HRMS and Attendance",
    "category": "Mobile",
    "description": "A Flutter and Firebase employee app with attendance, leave requests, expenses, and payroll. The admin screens support reviewing requests, managing records, and exporting attendance data.",
    "tech": [
      "Flutter",
      "Dart",
      "Firebase Auth",
      "Firestore"
    ],
    "accent": "from-cyan-500/20 to-indigo-500/20"
  },
  {
    "id": 2,
    "title": "WhatsApp Automation Dashboard",
    "category": "Automation",
    "description": "A dashboard contribution to a WhatsApp integration gateway. I updated its branding and clarified operator sign-in. The interface also gives operators a place to see session status and manage webhooks.",
    "tech": [
      "React",
      "TypeScript",
      "NestJS"
    ],
    "accent": "from-emerald-500/20 to-cyan-500/20"
  },
  {
    "id": 3,
    "title": "Studio Dashboard Starter",
    "category": "Dashboard",
    "description": "A Next.js starter with Firebase email sign-in and protected dashboard navigation. It establishes the app layout and scaffolds separate project and enquiry areas for future workflows.",
    "tech": [
      "Next.js",
      "TypeScript",
      "Firebase Auth",
      "Tailwind CSS"
    ],
    "accent": "from-violet-500/20 to-fuchsia-500/20"
  }
];
