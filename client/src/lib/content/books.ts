import { readFileSync } from 'node:fs'
import { join } from 'node:path'

export type Book = {
  title: string
  author: string
}

/** Parse lines like `Title — Author` or `Title - Author` from books.md */
export function parseBooksMarkdown(raw: string): Book[] {
  const books: Book[] = []

  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    if (trimmed.startsWith('(') || trimmed.startsWith('One book')) continue

    const em = trimmed.split(/\s+—\s+/)
    if (em.length >= 2) {
      books.push({ title: em[0].trim(), author: em.slice(1).join(' — ').trim() })
      continue
    }

    const hyphen = trimmed.split(/\s+-\s+/)
    if (hyphen.length >= 2) {
      books.push({
        title: hyphen[0].trim(),
        author: hyphen.slice(1).join(' - ').trim(),
      })
    }
  }

  return books
}

/** Server-only: read the editable markdown list. */
export function loadBooks(): Book[] {
  const path = join(process.cwd(), 'src/lib/content/books.md')
  const raw = readFileSync(path, 'utf8')
  return parseBooksMarkdown(raw)
}
