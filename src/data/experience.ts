export interface ExperienceItem {
  role: string
  org: string
  location: string
  period: string
  points: string[]
  links?: { label: string; url: string }[]
}

export const experience: ExperienceItem[] = [
  {
    role: 'Frontend Engineer',
    org: 'DGICT',
    location: 'Abuja, Nigeria',
    period: 'Feb 2024 – Apr 2025',
    points: [
      'Collaborated with a cross-functional team of 6 to transform Figma designs into production-ready React applications.',
      'Integrated REST APIs to enhance data flow and improve application performance, reducing page load time by 35%.',
      'Structured scalable frontend architecture using modern React practices and Git-based workflows.',
      'Improved user experience through responsive design and efficient state management.',
    ],
    links: [
      { label: 'Wealth System', url: 'https://www.wealthsystem.net' },
      { label: 'QuizLead', url: 'https://quizlead.netlify.app/' },
      { label: 'ICOMAA', url: 'https://icomaa.ca/' },
    ],
  },
  {
    role: 'Frontend Developer (Freelance)',
    org: 'Fiverr',
    location: 'Remote',
    period: 'Dec 2022 – Present',
    points: [
      'Designed and deployed responsive web applications for clients, improving user engagement and usability.',
      'Built full-stack blog platforms with authentication and CRUD functionality.',
      'Delivered client-focused solutions with attention to performance, accessibility, and clean UI.',
    ],
  },
  {
    role: 'Frontend Developer Intern',
    org: 'Gtech',
    location: 'Oyo, Ibadan',
    period: '2018 – 2019',
    points: [
      'Translated UI/UX concepts into reusable and scalable frontend components using React.',
      'Supported frontend development workflows involving API integration, state management, and responsive application design.',
      'Contributed to frontend development tasks in a team environment.',
    ],
  },
]

export const education = {
  school: 'University of Ibadan',
  degree: 'B.Sc. Physics',
  period: '2021 – 2025',
}

export const skills = {
  Languages: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'],
  'Frameworks & Libraries': ['React.js', 'Next.js', 'Vite', 'Tailwind CSS', 'ShadCN UI'],
  'Tools & Backend': ['Firebase', 'REST APIs', 'Git/GitHub', 'CI/CD', 'Node.js'],
  'Core Skills': [
    'Responsive Design',
    'Performance Optimization',
    'State Management',
    'UI/UX Implementation',
  ],
}
