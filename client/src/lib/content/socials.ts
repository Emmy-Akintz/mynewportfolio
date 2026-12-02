export const socialLinks = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ayomideakintan/',
  },
  {
    id: 'x',
    label: 'X',
    href: 'https://twitter.com/emmy_ak7',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Emmy-Akintz/',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/emmy_akintz/',
  },
  {
    id: 'medium',
    label: 'Medium',
    href: 'https://medium.com/@emzyakints2005',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://web.facebook.com/ayomide.akintan.357/',
  },
] as const

export type SocialId = (typeof socialLinks)[number]['id']
