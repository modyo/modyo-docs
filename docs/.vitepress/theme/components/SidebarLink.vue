<script lang="ts">
import { defineComponent, h, inject, type PropType, type VNode } from 'vue'
import { useData, withBase } from 'vitepress'
import OutboundLink from './OutboundLink.vue'
import { LEGACY_STATE } from '../../lib/theme-layout'
import { resolveMaxDepth, resolveSidebarLink, type SidebarAnchor, type SidebarSubHeader } from '../../lib/theme-sidebar'
import type { SidebarItem } from '../../lib/theme-util'

function renderLink(link: SidebarAnchor): VNode {
  return h('a', {
    href: withBase(link.to),
    'aria-current': link.ariaCurrent,
    class: {
      active: link.active,
      'sidebar-link': true,
    },
  }, link.text)
}

function renderChildren(children: SidebarSubHeader[]): VNode {
  return h('ul', { class: 'sidebar-sub-headers' }, children.map((c) => h('li', { class: 'sidebar-sub-header' }, c.children
    ? [renderLink(c), renderChildren(c.children)]
    : [renderLink(c)])))
}

function renderExternal(link: SidebarAnchor): VNode {
  return h('a', {
    href: link.to,
    target: '_blank',
    rel: 'noopener noreferrer',
    class: {
      'sidebar-link': true,
    },
  }, [link.text, h(OutboundLink)])
}

export default defineComponent({
  name: 'SidebarLink',
  props: {
    item: { type: Object as PropType<SidebarItem>, required: true },
    sidebarDepth: { type: Number, default: undefined },
  },
  setup(props) {
    const state = inject(LEGACY_STATE)!
    const { theme } = useData()
    return () => {
      const { page, route } = state.value
      const maxDepth = resolveMaxDepth([
        page.frontmatter.sidebarDepth as number | undefined,
        props.sidebarDepth,
        theme.value.sidebarDepth,
      ])
      const view = resolveSidebarLink(props.item, route, maxDepth, Boolean(theme.value.displayAllHeaders))
      const link = view.external ? renderExternal(view.link) : renderLink(view.link)
      return view.children ? [link, renderChildren(view.children)] : link
    }
  },
})
</script>
