export type EducationItem = {
  kind: 'degree' | 'certification' | 'school'
  title: string
  org: string
  period: string
  details: string
  link?: { href: string; label: string }
}

export const educationItems: EducationItem[] = [
  {
    kind: 'degree',
    title: 'B.Sc. Computer Science',
    org: 'Landmark University, Omu-Aran, Kwara State',
    period: 'Dec 2022 – Nov 2026',
    details:
      'Second Class Honors (Upper Division). Convocation: November 2026.',
  },
  {
    kind: 'certification',
    title: 'Mobile Application Development',
    org: 'JIT Solutions, Akure',
    period: 'Issued Jan 2025',
    details: 'React Native and cross-platform mobile development.',
    link: { href: 'https://jitsolutionsng.com', label: 'JIT Solutions' },
  },
  {
    kind: 'certification',
    title: 'Full-Stack Web Development (PHP & MySQL)',
    org: 'JIT Solutions, Akure',
    period: 'Issued Dec 2022',
    details: 'Fullstack web development training with PHP and MySQL.',
    link: {
      href: 'https://jitsolutionsng.com/verification.php?id=635',
      label: 'View certification',
    },
  },
  {
    kind: 'certification',
    title: 'Microsoft Office Certificate',
    org: 'CCT Ltd, Akure',
    period: 'Issued',
    details: 'Microsoft Office productivity certification.',
  },
  {
    kind: 'school',
    title: 'High School Secondary Education',
    org: 'Nigerian Navy Secondary School, Imeri',
    period: 'Secondary',
    details:
      'Favourite subjects: mathematics, physics, further mathematics, and technical drawing.',
    link: { href: 'https://www.nnssimeri.com/', label: 'NNSS Imeri' },
  },
]
