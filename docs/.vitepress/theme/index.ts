import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { useRoute } from 'vitepress'

import Layout from './Layout.vue'
import Ltr from './components/Ltr.vue'
import NoteIndex from './components/NoteIndex.vue'
import CitationLink from './components/CitationLink.vue'

import imageViewer from 'vitepress-plugin-image-viewer'
import { enhanceAppWithTabs } from 'vitepress-plugin-tabs/client'

import 'viewerjs/dist/viewer.min.css'

import './fonts.css'
import './vars.css'
import './custom.css'
import './styles.css'

export default {
  extends: DefaultTheme,
  Layout,

  enhanceApp({ app }) {
    // Only what the notes actually use. PokerHand, CopyLink and DocFooter
    // were registered globally for years without a single page rendering
    // them; registering a component ships it to every visitor.
    app.component('Ltr', Ltr)
    app.component('NoteIndex', NoteIndex)
    app.component('CitationLink', CitationLink)

    enhanceAppWithTabs(app)
  },

  setup() {
    // Click a screenshot to see it full size. The poker hands opt out
    // with .viewer-no.
    const route = useRoute()
    imageViewer(route)
  },
} satisfies Theme
