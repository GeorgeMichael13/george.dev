export interface Project {
  title: string
  tagline: string
  description: string
  image: string
  stack: string[]
  live?: string
  code?: { label: string; url: string }[]
}

export const projects: Project[] = [
  {
    title: 'PurpleChat-Neural',
    tagline: 'AI chatbot platform',
    description:
      'An AI-driven chat application with real-time messaging, a responsive interface, and efficient state management for dynamic, streaming-style responses.',
    image: '/purple.png',
    stack: ['React', 'TypeScript', 'Next.js', 'Zustand', 'Tailwind CSS', 'Firebase', 'Node.js'],
    live: 'https://purplechatneural.netlify.app',
    code: [{ label: 'GitHub', url: 'https://github.com/GeorgeMichael13/Purplechat' }],
  },
  {
    title: 'VeloCall',
    tagline: 'Real-time conferencing app',
    description:
      'A real-time voice and video communication platform with low-latency features, deployed with high availability and a performance-focused, responsive UI.',
    image: '/velo.png',
    stack: ['React.js', 'WebRTC', 'Socket.io', 'LiveKit', 'Next.js', 'TypeScript', 'Firebase'],
    live: 'https://velocall.netlify.app',
    code: [
      { label: 'Frontend', url: 'https://github.com/GeorgeMichael13/velocall-frontend' },
      { label: 'Backend', url: 'https://github.com/GeorgeMichael13/velocall-backend' },
    ],
  },
  {
    title: 'lendsqr',
    tagline: 'Fintech Style web App',
    description:
      'A Fintech platform with Athentication, Saas Dashboard, and detailed info per user— built with React and component-scoped SCSS.',
    image: '/lendsqr.png',
    stack: ['React', 'CSS Modules'],
    live: 'https://georgemichael13-lendsqr-fe-test.netlify.app/',
    code: [
      { label: 'GitHub', url: 'https://github.com/GeorgeMichael13/lendsqr_as' },
    ],
  },
  {
    title: 'Manifest',
    tagline: 'Ecommerce ops dashboard',
    description:
      'A SaaS-style analytics dashboard for ecommerce operations — revenue trends, inventory, orders, and customers, with a distinct shipping-manifest visual identity.',
    image: '/manifest.png',
    stack: ['React', 'React Router', 'Tailwind CSS', 'Recharts'],
    live: 'https://manifeststore.netlify.app/',
    code: [{ label: 'GitHub', url: 'https://github.com/GeorgeMichael13/Manifest-Saas-Dasboard' }],
  },
  {
    title: 'Opay Redesign',
    tagline: 'Fintech homepage UI redesign',
    description:
      'A homepage redesign for Opay, built to improve on the original interface\u2019s clarity, visual hierarchy, and overall user experience.',
    image: '/opay.png',
    stack: ['React', 'Tailwind CSS'],
    live: 'https://opayredesign.netlify.app/',
    code: [{ label: 'GitHub', url: 'https://github.com/GeorgeMichael13/Opay_RE' }]
  },
]
