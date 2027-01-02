export const personalInfo = {
  name: 'Ayomide Emmanuel Akintan',
  alias: 'Emmy_Akintz',
  title: 'Full-Stack & Mobile Developer',
  location: 'Akure, Ondo State, Nigeria',
  email: 'emzyakints2005@gmail.com',
  phone: '+234 816 765 9926',
  linkedin: 'https://www.linkedin.com/in/ayomideakintan/',
  github: 'https://github.com/Emmy-Akintz/',
  tagline:
    'I build responsive web apps and cross-platform mobile experiences — from offline-first React Native clients to full-stack Next.js platforms.',
  about:
    "Hi, I'm Ayomide Emmanuel Akintan (Emmy-Akintz). I'm a Computer Science graduate (Second Class Upper) from Landmark University — convocation November 2026 — and a software engineer who builds production-ready websites and mobile applications. I ship marketplace and productivity platforms, and I enjoy collaborating in teams where ideas are shared openly and shipped with care.",
}

export const skills = [
  'TypeScript',
  'JavaScript',
  'React',
  'Next.js',
  'React Native',
  'Expo',
  'Node.js',
  'Express',
  'MongoDB',
  'Tailwind CSS',
  'Redux Toolkit',
  'RTK Query',
  'Java',
  'MySQL',
  'PHP',
]

export const experiences = [
  {
    company: 'GE-Mart',
    role: 'Mobile Application Developer',
    period: 'Apr 2026 – Oct 2026',
    location: 'Nigeria',
    highlights: [
      'Engineered the mobile client architecture for the Ge-mart platform with responsive UI and cross-platform performance.',
      'Configured EAS-based CI/CD pipelines to automate Android builds and streamline deployment.',
      'Implemented secure API integrations and third-party authentication with encrypted keystore management.',
      'Resolved complex local environment bottlenecks by isolating Android SDK dependencies and bypassing network-level package constraints.',
    ],
  },
  {
    company: 'DotCircle Labs',
    role: 'Software Developer',
    period: 'May 2025 – Sep 2025',
    location: 'Nigeria',
    highlights: [
      'Resolved cross-platform build failures on Windows by refactoring Linux-specific file naming conventions.',
      'Debugged complex UI conflicts via Chrome DevTools, fixing scroll-freezing dropdown issues.',
      'Prototyped a React Native (Expo) estate security app with QR-code access control requirements.',
    ],
  },
  {
    company: 'Toraaah',
    role: 'Mobile Application Developer',
    period: 'Jan 2025 – Jun 2025',
    location: 'Nigeria',
    highlights: [
      'Co-developed a React Native (Expo) app for 30+ early adopters with custom component abstractions.',
      'Built an offline-first sync system with Redux Toolkit, RTK Query, Redux Persist, and AsyncStorage.',
      'Integrated the Spotify API with secure token storage via Expo SecureStore.',
    ],
  },
  {
    company: 'Toraaah',
    role: 'Front-end Web Developer',
    period: 'Apr 2024 – Jan 2025',
    location: 'Nigeria',
    highlights: [
      'Launched and overhauled the main marketing landing page for performance, responsiveness, and SEO.',
      'Built a custom responsive video player and YouTube-inspired web video editor with Next.js.',
      'Converted Figma icons into typed TypeScript SVG components for reuse across web and mobile.',
    ],
  },
]

export type Project = {
  slug: string
  title: string
  subtitle: string
  period: string
  description: string
  about: string
  tech: string[]
  liveUrl: string | null
  githubUrl: string | null
  previewImage: string | null
  socialLinks?: { label: string; handle: string; href: string }[]
}

export const projects: Project[] = [
  // Jonjer hidden 2026-12-31: not deployed yet (no live URL). Uncomment when it ships.
  // {
  //   slug: 'jonjer',
  //   title: 'Jonjer',
  //   subtitle: 'Full-Stack Job Service Marketplace',
  //   period: 'Apr 2026 – Present',
  //   description:
  //     'A service-based marketplace connecting employers and artisans with weighted matching, KYC credit scoring, and Squad payment settlements.',
  //   about:
  //     'Jonjer is a comprehensive service marketplace built from scratch. It features role-based dashboards, a weighted matching engine based on skills, geography, and compensation, plus an alternative credit-scoring layer derived from profile depth, KYC verification, and transaction history. Financial settlements run through Squad.',
  //   tech: ['Next.js', 'MongoDB', 'Tailwind CSS', 'Node.js', 'Express'],
  //   liveUrl: null,
  //   githubUrl: null,
  //   previewImage: null,
  // },
  {
    slug: 'taskipline',
    title: 'Taskipline',
    subtitle: 'Goal-Driven Productivity Platform',
    period: 'Jun 2025 – Present',
    description:
      'Full-stack productivity app with JWT auth, nested task groups, progress tracking, and automated reminders.',
    about:
      'Taskipline is a goal-driven productivity platform with short-lived access tokens and refresh tokens for secure sessions. The REST API follows MVC architecture. Users create nested task groups, standalone tasks, and overarching goals with dynamic progress tracking and reminder logic.',
    tech: ['Next.js', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    liveUrl: 'https://taskipline.com.ng',
    githubUrl: null,
    previewImage: '/projects/taskipline.svg',
    socialLinks: [
      { label: 'Instagram', handle: '@taskipline', href: 'https://www.instagram.com/taskipline/' },
      { label: 'Threads', handle: '@taskipline', href: 'https://www.threads.com/@taskipline' },
      { label: 'X', handle: '@taskipline', href: 'https://x.com/taskipline' },
      { label: 'LinkedIn', handle: 'Taskipline', href: 'https://www.linkedin.com/company/taskipline' },
    ],
  },
  {
    slug: 'toraaah',
    title: 'Toraaah',
    subtitle: 'Spiritual Growth Platform — Live (Web & Mobile)',
    period: 'Apr 2024 – Jun 2025',
    description:
      'Live spiritual growth platform: marketing site, sermons, Bible study, prayer tracking, and a React Native mobile app with offline-first architecture.',
    about:
      "I built and maintained Toraaah's web and mobile presence for over a year: responsive marketing pages, a custom video player and editor, typed SVG design system assets, Spotify integrations, and an offline-first React Native client with optimistic mutation queues. The site was offline for a period, but Toraaah is live again at toraaah.com as an all-in-one spiritual growth app for sermons, Bible study, prayer consistency, streaks and rewards.",
    tech: ['Next.js', 'React Native', 'Expo', 'Redux Toolkit', 'RTK Query'],
    liveUrl: 'https://toraaah.com',
    githubUrl: null,
    previewImage: '/projects/toraaah.svg',
    socialLinks: [
      { label: 'Instagram', handle: '@get_toraaah', href: 'https://www.instagram.com/get_toraaah/' },
      { label: 'LinkedIn', handle: 'Toraaah', href: 'https://www.linkedin.com/company/toraaah' },
      { label: 'Google Play', handle: 'Toraaah app', href: 'https://play.google.com/store/apps/details?id=com.toraaah.toraaah' },
    ],
  },
  {
    slug: 'interswitch-hackathon',
    title: 'Interswitch Hackathon',
    subtitle: 'Frontend Web Application',
    period: 'Jan 2025',
    description: 'Built a performant frontend web application using Next.js during a 3-day hackathon.',
    about:
      'Engineered a frontend web application with Next.js focused on seamless UX and performance under a tight hackathon timeline.',
    tech: ['Next.js', 'React', 'Tailwind CSS'],
    liveUrl: null,
    githubUrl: null,
    previewImage: '/projects/interswitch-hackathon.svg',
  },
  {
    slug: 'alpinist-hackathon',
    title: 'Alpinist Hackathon',
    subtitle: 'AI Timetable Management — 3rd Place',
    period: 'Apr 2024',
    description:
      'Integrated AI-driven scheduling into a timetable system. Built the React (Vite) frontend and Express.js backend.',
    about:
      'Team placed 3rd in a school hackathon by integrating AI-driven scheduling algorithms into a timetable management system with a React (Vite) frontend and Express backend.',
    tech: ['React', 'Vite', 'Express.js'],
    liveUrl: null,
    githubUrl: null,
    previewImage: '/projects/alpinist-hackathon.svg',
  },
  {
    slug: 'larry-pat-foods',
    title: 'Larry-Pat Foods',
    subtitle: 'Restaurant Web App',
    period: '2023',
    description: 'A responsive restaurant ordering and showcase website.',
    about:
      'A responsive restaurant ordering and showcase website focused on clear menus, mobile-first layout, and fast load times.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://larry-pat-foods.netlify.app/',
    githubUrl: 'https://github.com/Emmy-Akintz/larry-pat-foods',
    previewImage: '/projects/larry-pat-foods.png',
  },
  {
    slug: 'mmeris-luxury',
    title: 'Mmeris Luxury',
    subtitle: 'Luxury Brand Web Experience',
    period: '2026',
    description:
      'A polished marketing site for Mmeris Luxury — elegant product presentation and a refined browsing experience.',
    about:
      'Mmeris Luxury is a luxury-brand web experience focused on clean presentation, strong visual hierarchy, and a smooth path from discovery to engagement. Built for performance and a premium feel across devices.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://mmerisluxury.netlify.app/',
    githubUrl: null,
    previewImage: '/projects/mmeris-luxury.png',
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}
