export function MusicLogo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="8" y="14" width="10" height="36" rx="2" fill="currentColor" opacity="0.95" />
      <rect x="20" y="14" width="8" height="36" rx="1.5" fill="currentColor" opacity="0.35" />
      <rect x="30" y="14" width="10" height="36" rx="2" fill="currentColor" opacity="0.95" />
      <rect x="42" y="14" width="8" height="36" rx="1.5" fill="currentColor" opacity="0.35" />
      <rect x="52" y="14" width="4" height="36" rx="1" fill="currentColor" opacity="0.95" />
      <circle cx="46" cy="48" r="7" stroke="currentColor" strokeWidth="2.5" fill="none" />
      <path
        d="M46 41V22h8"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
