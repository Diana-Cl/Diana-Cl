import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import footnote from 'markdown-it-footnote'
import mathjax3 from 'markdown-it-mathjax3'
import attrs from 'markdown-it-attrs'
import { tabsMarkdownPlugin } from 'vitepress-plugin-tabs'

// The site is served from a project page, so everything lives under this
// prefix. fonts.css hard-codes it too (CSS can't read this value).
const base = '/Diana-Cl/'

// The sidebar builds itself from the notes folder: drop a new .md file in
// docs/topics (or docs/en/topics) and it shows up here on the next build.
// The label comes from the note's `sidebar:` frontmatter, falling back to
// its `title:`. Newest first, by the `date:` frontmatter; undated notes
// sink to the bottom. VitePress has no built-in auto-sidebar, but the
// config is plain Node code, so this is all it takes.
const docsDir = join(dirname(fileURLToPath(import.meta.url)), '..')

function notesSidebar(folder: string, linkPrefix: string) {
  const dir = join(docsDir, folder)
  return readdirSync(dir)
    .filter((file) => file.endsWith('.md') && file !== 'index.md')
    .map((file) => {
      const raw = readFileSync(join(dir, file), 'utf-8')
      const frontmatter = raw.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? ''
      const field = (name: string) =>
        frontmatter
          .match(new RegExp(`^${name}:\\s*"?([^"\\n]+)"?\\s*$`, 'm'))?.[1]
          ?.trim()
      const name = file.replace(/\.md$/, '')
      return {
        text: field('sidebar') ?? field('title') ?? name,
        link: `${linkPrefix}${name}`,
        date: field('date') ?? '',
      }
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.text.localeCompare(b.text))
    .map(({ text, link }) => ({ text, link }))
}

const telegramIcon =
  '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="m20.665 3.717-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l-.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z"/></svg>'

export default defineConfig({
  base,
  cleanUrls: true,
  lastUpdated: true,
  // Dead links should fail the build, not slip through. If a note links to
  // something that doesn't exist yet, fix the link or mark it as plain text.
  ignoreDeadLinks: false,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    // Vazirmatn is self-hosted (docs/public/font). Google Fonts is slow or
    // unreachable for a good part of the audience, and the file was already
    // sitting in the repo unused.
    [
      'link',
      {
        rel: 'preload',
        href: `${base}font/Vazirmatn-VariableFont.woff2`,
        as: 'font',
        type: 'font/woff2',
        crossorigin: '',
      },
    ],
    ['meta', { name: 'theme-color', media: '(prefers-color-scheme: light)', content: '#faf7f0' }],
    ['meta', { name: 'theme-color', media: '(prefers-color-scheme: dark)', content: '#171512' }],
    ['meta', { name: 'author', content: 'Diana' }],
  ],

  markdown: {
    config: (md) => {
      md.use(footnote)
      md.use(mathjax3)
      md.use(attrs)
      // :::tabs blocks in the notes (iran-core, turbotel). The client
      // half is enhanceAppWithTabs in theme/index.ts; without this
      // markdown half the blocks render as literal text.
      md.use(tabsMarkdownPlugin)
    },
    // Line numbers on every block made long commands harder to copy on a
    // phone, which is where most of these notes get read.
    lineNumbers: false,
    image: { lazyLoading: true },
    theme: { light: 'github-light', dark: 'github-dark-dimmed' },
  },

  themeConfig: {
    logo: '/logo.svg',
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: 'جستجو', buttonAriaLabel: 'جستجو' },
              modal: {
                displayDetails: 'نمایش جزئیات',
                resetButtonTitle: 'پاک کردن',
                backButtonTitle: 'بستن جستجو',
                noResultsText: 'چیزی پیدا نشد برای',
                footer: {
                  selectText: 'انتخاب',
                  selectKeyAriaLabel: 'اینتر',
                  navigateText: 'جابه‌جایی',
                  navigateUpKeyAriaLabel: 'جهت بالا',
                  navigateDownKeyAriaLabel: 'جهت پایین',
                  closeText: 'بستن',
                  closeKeyAriaLabel: 'اسکیپ',
                },
              },
            },
          },
        },
      },
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Diana-Cl/' },
      { icon: { svg: telegramIcon }, link: 'https://t.me/NiREvil_GP', ariaLabel: 'Telegram' },
    ],
  },

  locales: {
    root: {
      label: 'فارسی',
      lang: 'fa-IR',
      dir: 'rtl',
      title: 'Diana',
      description: 'یادداشت‌های شخصی درباره تکنولوژی و امنیت',
      themeConfig: {
        returnToTopLabel: 'بازگشت به بالا',
        sidebarMenuLabel: 'منوی جانبی',
        darkModeSwitchLabel: 'تم تیره',
        lightModeSwitchTitle: 'تم روشن',
        darkModeSwitchTitle: 'تم تیره',
        langMenuLabel: 'تغییر زبان',
        outline: { level: [2, 3], label: 'در این صفحه' },
        docFooter: { prev: 'یادداشت قبلی', next: 'یادداشت بعدی' },
        lastUpdated: {
          text: 'آخرین ویرایش',
          formatOptions: { dateStyle: 'medium' },
        },
        editLink: {
          pattern: 'https://github.com/Diana-Cl/Diana-Cl/edit/main/docs/:path',
          text: 'ویرایش این صفحه در گیت‌هاب',
        },
        footer: {
          message: 'یادداشت‌هایی که برای خودم نوشتم؛ شاید به کار شما هم بیاد.',
          copyright: 'Diana',
        },
        nav: [
          { text: 'خانه', link: '/' },
          { text: 'یادداشت‌ها', link: '/topics/' },
        ],
        sidebar: {
          '/topics/': [
            {
              text: 'یادداشت‌ها',
              items: [
                ...notesSidebar('topics', '/topics/'),
              ],
            },
          ],
        },
      },
    },

    en: {
      label: 'English',
      lang: 'en-US',
      dir: 'ltr',
      title: 'Diana',
      description: 'Personal notes on technology and security',
      themeConfig: {
        returnToTopLabel: 'Return to top',
        sidebarMenuLabel: 'Menu',
        darkModeSwitchLabel: 'Appearance',
        langMenuLabel: 'Change language',
        outline: { level: [2, 3], label: 'On this page' },
        docFooter: { prev: 'Previous note', next: 'Next note' },
        lastUpdated: {
          text: 'Last edited',
          formatOptions: { dateStyle: 'medium' },
        },
        editLink: {
          pattern: 'https://github.com/Diana-Cl/Diana-Cl/edit/main/docs/:path',
          text: 'Edit this page on GitHub',
        },
        footer: {
          message: 'Notes I wrote for myself — they might come in handy for you too.',
          copyright: 'Diana',
        },
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Notes', link: '/en/topics/' },
        ],
        sidebar: {
          '/en/topics/': [
            {
              text: 'Notes',
              items: [
                ...notesSidebar('en/topics', '/en/topics/'),
              ],
            },
          ],
        },
      },
    },
  },
})
