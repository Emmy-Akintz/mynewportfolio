import { personalInfo } from '@/lib/content/software'
import { socialLinks } from '@/lib/content/socials'
import { getSiteUrl } from '@/lib/site'

export function JsonLd() {
  const site = getSiteUrl()
  const sameAs = [
    ...new Set([
      ...socialLinks.map((link) => link.href),
      personalInfo.linkedin,
      personalInfo.github,
      'https://www.youtube.com/@emmyakintzmusic',
      'https://open.spotify.com/show/5tDrzpzOHib3iVfVgXpyzF',
      'https://www.instagram.com/the_emmyakintzshow/',
    ]),
  ]

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${site}/#website`,
        url: site,
        name: 'Ayomide Akintan | Emmy_Akintz',
        description:
          'Portfolio for Ayomide Akintan (Emmy_Akintz) — Software Engineer, Musician, and Podcast Host.',
        publisher: { '@id': `${site}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${site}/#person`,
        name: personalInfo.name,
        alternateName: personalInfo.alias,
        url: site,
        email: personalInfo.email,
        jobTitle: personalInfo.title,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Akure',
          addressRegion: 'Ondo State',
          addressCountry: 'NG',
        },
        sameAs,
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  )
}
