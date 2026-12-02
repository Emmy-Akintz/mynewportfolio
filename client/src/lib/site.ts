/** Canonical public origin for sitemap, OG, and JSON-LD. */
export function getSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (raw) return raw.replace(/\/$/, '')
  return 'https://emmy-akintz.netlify.app'
}
