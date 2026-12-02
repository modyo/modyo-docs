import type { Theme } from 'vitepress'
import { notFoundPageData } from 'vitepress/dist/client/shared.js'
import Layout from './Layout.vue'
import NotFound from './NotFound.vue'
import OutboundLink from './components/OutboundLink.vue'
import { setupPlugins } from './plugins'
import { clearNotFoundTitle } from '../lib/not-found'
import './styles/index.css'

clearNotFoundTitle(notFoundPageData)

export default {
  Layout,
  NotFound,
  enhanceApp(ctx) {
    ctx.app.component('OutboundLink', OutboundLink)
    setupPlugins(ctx)
  },
} satisfies Theme
