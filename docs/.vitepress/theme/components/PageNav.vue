<script setup lang="ts">
import { computed, inject } from 'vue'
import { useData, withBase } from 'vitepress'
import { LEGACY_STATE } from '../../lib/theme-layout'
import { LINK_TYPES, resolvePageLink, type PageLinkContext } from '../../lib/theme-sidebar'
import { routerLinkAttrs, routerLinkState, type SidebarItem } from '../../lib/theme-util'

const props = defineProps<{ sidebarItems: SidebarItem[] }>()
const state = inject(LEGACY_STATE)!
const { theme } = useData()

const context = computed<PageLinkContext>(() => ({
  themeConfig: theme.value,
  frontmatter: state.value.page.frontmatter,
  page: state.value.page,
  routePath: state.value.route.path,
  pages: state.value.pages,
  sidebarItems: props.sidebarItems,
}))

const prev = computed(() => resolvePageLink(LINK_TYPES.PREV, context.value))
const next = computed(() => resolvePageLink(LINK_TYPES.NEXT, context.value))
const prevLink = computed(() => routerLinkState(state.value.route, prev.value?.path ?? ''))
const nextLink = computed(() => routerLinkState(state.value.route, next.value?.path ?? ''))
</script>

<template>
  <div v-if="prev || next" class="page-nav">
    <p class="inner"><span v-if="prev" class="prev">
        ←
        <a v-if="prev" :class="['prev', prevLink.classes]" :href="withBase(prev.path ?? '')" :aria-current="prevLink.ariaCurrent">{{ prev.title || prev.path }}</a>
      </span> <span v-if="next" class="next"><a :href="withBase(next.path ?? '')" v-bind="routerLinkAttrs(nextLink)">{{ next.title || next.path }}</a>
        →
      </span></p>
  </div>
</template>
