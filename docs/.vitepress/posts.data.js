import { createContentLoader } from 'vitepress'

// Every note under topics/ (and en/topics/) that carries a title in its
// frontmatter. The home page and the notes index both read from here, so
// adding a note is just adding the .md file — no list to keep in sync
// (the sidebar in config.mts is the one exception, on purpose: its order
// is hand-picked).
export default createContentLoader(['topics/*.md', 'en/topics/*.md'], {
  transform(raw) {
    const notes = raw
      .filter(({ frontmatter }) => frontmatter.title && !frontmatter.index)
      .map(({ frontmatter, url }) => ({
        title: frontmatter.title,
        description: frontmatter.description ?? '',
        // Keep the raw date; NoteIndex formats it per locale. A note
        // without a date sorts last instead of pretending to be new.
        date: frontmatter.date ? new Date(frontmatter.date).toISOString() : null,
        url: url.replace(/\.md$/, ''),
        lang: url.startsWith('/en/') ? 'en' : 'fa',
      }))
      .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))

    return {
      fa: notes.filter((n) => n.lang === 'fa'),
      en: notes.filter((n) => n.lang === 'en'),
    }
  },
})
