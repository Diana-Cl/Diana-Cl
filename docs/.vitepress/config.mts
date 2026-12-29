import { defineConfig } from 'vitepress'
import footnote from 'markdown-it-footnote'
import mathjax3 from 'markdown-it-mathjax3'
import attrs from 'markdown-it-attrs'

// The site is served from a project page, so everything lives under this
// prefix. fonts.css hard-codes it too (CSS can't read this value).
const base = '/Diana-Cl/'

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
                { text: 'آرامش قبل از بحران', link: '/topics/crisis' },
                { text: 'گوگل جمنای', link: '/topics/Gemini' },
                { text: 'آموزش Markdown', link: '/topics/markdown' },
                { text: 'راه‌اندازی ورکر zizifn', link: '/topics/zizifn' },
                { text: 'پوکر – تگزاس هولدم', link: '/topics/poker-texas' },
                { text: 'ابزارهای هوش مصنوعی', link: '/topics/ai' },
                { text: 'لیست ابزارهای هوش مصنوعی', link: '/topics/ai-daily' },
                { text: 'Vibe Coding', link: '/topics/vibe-coding' },
                { text: 'تفاوت معماری پردازنده‌ها', link: '/topics/cpu-abi-android' },
                { text: 'ترموکس', link: '/topics/termux' },
                { text: 'عیب‌یابی شبکه‌ی موبایل', link: '/topics/network-diagnostic' },
                { text: 'اینترنت زمان قطعی برق', link: '/topics/iran-core' },
                { text: 'خواب عمیق اپلیکیشن‌ها', link: '/topics/sleeping-apps' },
                { text: 'امپراتوری سایبری', link: '/topics/REvil' },
                { text: 'نکوباکس اندروید', link: '/topics/nekobox' },
                { text: 'Surface VS DELL', link: '/topics/surface-vs-dell' },
                { text: 'توربوتل', link: '/topics/turbotel' },
                { text: 'کرمان', link: '/topics/kerman' },
                { text: 'انتخابگر بک‌اند کلادفلر', link: '/topics/cf-backend-selector' },
                { text: 'آپگرید PHP روی CentOS 7', link: '/topics/Upgrade-PHP-version-on-CentOS-7' },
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
                { text: 'Calm Before the Crisis', link: '/en/topics/crisis' },
                { text: 'Google Gemini', link: '/en/topics/Gemini' },
                { text: 'Poker – Texas Holdem', link: '/en/topics/poker-texas' },
                { text: 'Markdown', link: '/en/topics/markdown' },
                { text: 'Serverless runtime', link: '/en/topics/zizifn' },
                { text: 'AI Tools', link: '/en/topics/ai' },
                { text: 'Stable Diffusion', link: '/en/topics/Stable-Diffusion' },
                { text: 'Processor Architecture', link: '/en/topics/cpu-abi-android' },
                { text: 'Termux', link: '/en/topics/termux' },
                { text: 'Iran Core', link: '/en/topics/iran-core' },
                { text: 'Sleeping Apps', link: '/en/topics/sleeping-apps' },
                { text: 'The Fallen Crown', link: '/en/topics/REvil' },
                { text: 'Exclave vs Nekobox', link: '/en/topics/nekobox' },
                { text: 'Upgrade PHP on CentOS 7', link: '/en/topics/Upgrade-PHP-version-on-CentOS-7' },
                { text: 'Cloudflare Back-end Selector', link: '/en/topics/cf-backend-selector' },
              ],
            },
          ],
        },
      },
    },
  },
})
