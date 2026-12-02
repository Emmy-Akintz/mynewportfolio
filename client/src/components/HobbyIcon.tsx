export function HobbyIcon({ id }: { id: string }) {
  if (id === 'reading') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 5.5C6.5 4.5 9 4.5 12 6c3-1.5 5.5-1.5 8-0.5v13c-2.5-1-5-1-8 .5-3-1.5-5.5-1.5-8-.5v-13Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M12 6.2v13" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    )
  }
  if (id === 'football') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M12 3.5 14.5 8l4.7 1-3.2 3.8.7 4.7L12 15.8 7.3 17.5l.7-4.7L4.8 9l4.7-1L12 3.5Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="7" width="18" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 20h8M12 18v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="9" cy="12.5" r="1" fill="currentColor" />
      <circle cx="15" cy="12.5" r="1" fill="currentColor" />
    </svg>
  )
}
