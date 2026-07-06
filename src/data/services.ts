export interface Service {
  title: string
  description: string
  icon:
    | 'layout'
    | 'code'
    | 'zap'
    | 'smartphone'
    | 'plug'
    | 'git-branch'
    | 'gauge'
    | 'layers'
}

export const services: Service[] = [
  {
    title: 'Website & web app development',
    description:
      'End-to-end builds with React and Next.js — from a single landing page to a full multi-page product.',
    icon: 'code',
  },
  {
    title: 'Responsive UI implementation',
    description:
      'Pixel-close translation of Figma designs into clean, reusable components that hold up on every screen size.',
    icon: 'layout',
  },
  {
    title: 'API & backend integration',
    description:
      'Connecting frontends to REST APIs and Firebase — auth, data fetching, and real-time updates handled cleanly.',
    icon: 'plug',
  },
  {
    title: 'Performance optimization',
    description:
      'Auditing and improving load times, bundle size, and rendering performance for a faster user experience.',
    icon: 'gauge',
  },
  {
    title: 'State management architecture',
    description:
      'Structuring app state with tools like Zustand and Context so complex UIs stay predictable and easy to extend.',
    icon: 'layers',
  },
  {
    title: 'Mobile-first & accessible design',
    description:
      'Interfaces built to work well on any device, with attention to accessibility and usability from the start.',
    icon: 'smartphone',
  },
  {
    title: 'Git-based team workflows',
    description:
      'Comfortable collaborating in cross-functional teams with Git/GitHub, code review, and CI/CD pipelines.',
    icon: 'git-branch',
  },
  {
    title: 'Landing pages & portfolio sites',
    description:
      'Fast, animated, conversion-focused single pages for personal brands, products, and small businesses.',
    icon: 'zap',
  },
]
