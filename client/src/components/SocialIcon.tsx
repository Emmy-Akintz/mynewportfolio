import type { SocialId } from '@/lib/content/socials'

export function SocialIcon({ id }: { id: SocialId }) {
  const common = {
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    'aria-hidden': true as const,
  }

  switch (id) {
    case 'linkedin':
      return (
        <svg {...common}>
          <path
            d="M6.5 9.5V18M6.5 6.8v.2M11 18v-5.2c0-1.5.9-2.5 2.3-2.5 1.2 0 2.2.8 2.2 2.4V18M17.5 18v-5.5c0-2.7-1.5-4-3.6-4-1.2 0-2.1.5-2.7 1.4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )
    case 'x':
      return (
        <svg {...common} viewBox="0 0 24 24">
          <path
            d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
            fill="currentColor"
          />
        </svg>
      )
    case 'github':
      return (
        <svg {...common}>
          <path
            d="M9 19c-4 1.5-4-2-6-2m12 4v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6A4.4 4.4 0 0 0 18 5.8 4.1 4.1 0 0 0 17.9 3S16.7 2.7 14 4.5a12 12 0 0 0-4 0C7.3 2.7 6.1 3 6.1 3A4.1 4.1 0 0 0 6 5.8 4.4 4.4 0 0 0 4.8 9c0 4.7 2.8 5.7 5.5 6a3 3 0 0 0-.8 2.2V21"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'instagram':
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
        </svg>
      )
    case 'medium':
      return (
        <svg {...common}>
          <path
            d="M4 7.5c1.8 0 3.2 3.8 3.2 8.5S5.8 24.5 4 24.5M10.5 8.5c2.2 0 4 3.6 4 8s-1.8 8-4 8-4-3.6-4-8 1.8-8 4-8ZM18.5 9.5c1.4 0 2.5 3.1 2.5 7s-1.1 7-2.5 7-2.5-3.1-2.5-7 1.1-7 2.5-7Z"
            transform="translate(0 -3)"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'facebook':
      return (
        <svg {...common}>
          <path
            d="M14 9h2.5V6H14c-2.2 0-3.5 1.4-3.5 3.6V12H8.5v3H10.5v7H14v-7h2.3l.7-3H14V9.8c0-.5.2-.8.8-.8Z"
            fill="currentColor"
          />
        </svg>
      )
    default:
      return null
  }
}
