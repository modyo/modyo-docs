<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import VPNavBarSearch from 'vitepress/dist/client/theme-default/components/VPNavBarSearch.vue'
import SidebarButton from './SidebarButton.vue'
import NavLinks from './NavLinks.vue'
import { LEGACY_STATE, linksWrapAttrs, linksWrapMaxWidth, shouldShowSearch } from '../../lib/theme-layout'
import { routerLinkState } from '../../lib/theme-util'

const emit = defineEmits<{ 'toggle-sidebar': [] }>()
const { site, theme } = useData()
const state = inject(LEGACY_STATE)!

const root = ref<HTMLElement>()
const siteName = ref<HTMLElement>()
const maxWidth = ref<number | null>(null)

const homeLink = computed(() => routerLinkState(state.value.route, state.value.localePath))
const showSearch = computed(() => shouldShowSearch(theme.value, state.value))

let paddingLeft = '0'
let paddingRight = '0'

function handleLinksWrapWidth() {
  maxWidth.value = linksWrapMaxWidth(
    document.documentElement.clientWidth,
    root.value!.offsetWidth,
    paddingLeft,
    paddingRight,
    siteName.value?.offsetWidth,
  )
}

onMounted(() => {
  const style = window.getComputedStyle(root.value!)
  paddingLeft = style.paddingLeft
  paddingRight = style.paddingRight
  handleLinksWrapWidth()
  window.addEventListener('resize', handleLinksWrapWidth, false)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleLinksWrapWidth, false)
})
</script>

<template>
  <header ref="root" class="navbar">
    <SidebarButton @toggle-sidebar="emit('toggle-sidebar')" /> <a :href="withBase(state.localePath)" :class="['home-link', homeLink.classes]" :aria-current="homeLink.ariaCurrent"><img v-if="theme.logo" class="logo" :src="withBase(theme.logo)" :alt="site.title"> <span v-if="site.title" ref="siteName" :class="['site-name', { 'can-hide': theme.logo }]">{{ site.title }}</span></a> <div class="links" v-bind="linksWrapAttrs(maxWidth)"><form v-if="showSearch" id="search-form" class="algolia-search-wrapper search-box" role="search"><VPNavBarSearch /></form> <NavLinks class="can-hide" /></div>
  </header>
</template>
