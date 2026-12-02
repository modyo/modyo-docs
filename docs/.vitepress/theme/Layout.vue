<script setup lang="ts">
import { computed, onBeforeMount, onMounted, onUnmounted, provide, ref, watch } from 'vue'
import { useData } from 'vitepress'
import Navbar from './components/Navbar.vue'
import Sidebar from './components/Sidebar.vue'
import Page from './components/Page.vue'
import BackToTop from './components/BackToTop.vue'
import SWUpdatePopup from './components/SWUpdatePopup.vue'
import ModyoHome from './ModyoHome.vue'
import NotFound from './NotFound.vue'
import { HOME_LAYOUT } from '../lib/page-data'
import {
  LEGACY_STATE,
  appendGtmNoscript,
  decodeHash,
  nextSidebarState,
  pageClasses,
  resolveLegacySidebarItems,
  resolveLegacyState,
  resolveSwipe,
  routeKey,
  shouldShowNavbar,
  shouldShowSidebar,
  withRouteHash,
  type TouchPoint,
} from '../lib/theme-layout'

const { page, frontmatter, theme, site } = useData()
const hash = ref('')
const pageState = computed(() => resolveLegacyState(page.value, theme.value.legacy))
const state = computed(() => withRouteHash(pageState.value, hash.value))
provide(LEGACY_STATE, state)

const isSidebarOpen = ref(false)
const sidebarItems = computed(() => resolveLegacySidebarItems(pageState.value))
const showNavbar = computed(() => shouldShowNavbar(frontmatter.value, theme.value, site.value.title, state.value.themeLocale.nav))
const showSidebar = computed(() => shouldShowSidebar(frontmatter.value, sidebarItems.value))
const classes = computed(() => pageClasses(showNavbar.value, isSidebarOpen.value, showSidebar.value, frontmatter.value.pageClass))
const isHome = computed(() => frontmatter.value.layout === HOME_LAYOUT)

let touchStart: TouchPoint = { x: 0, y: 0 }

function toggleSidebar(to?: boolean) {
  isSidebarOpen.value = nextSidebarState(isSidebarOpen.value, to)
}

function onTouchStart(e: TouchEvent) {
  touchStart = {
    x: e.changedTouches[0].clientX,
    y: e.changedTouches[0].clientY,
  }
}

function onTouchEnd(e: TouchEvent) {
  const open = resolveSwipe(touchStart, {
    x: e.changedTouches[0].clientX,
    y: e.changedTouches[0].clientY,
  })
  if (open !== undefined) toggleSidebar(open)
}

function syncHash() {
  hash.value = decodeHash(window.location.hash)
}

onBeforeMount(() => {
  appendGtmNoscript(document)
})

onMounted(() => {
  syncHash()
  window.addEventListener('hashchange', syncHash)
})

onUnmounted(() => {
  window.removeEventListener('hashchange', syncHash)
})

watch(() => state.value.route.path, syncHash)

watch(() => routeKey(state.value.route), () => {
  isSidebarOpen.value = false
})
</script>

<template>
  <NotFound v-if="page.isNotFound" />
  <div
    v-else
    :class="['theme-container', classes]"
    @touchstart="onTouchStart"
    @touchend="onTouchEnd"
  >
    <Navbar v-if="showNavbar" @toggle-sidebar="toggleSidebar()" />

    <div class="sidebar-mask" @click="toggleSidebar(false)"></div>

    <Sidebar :items="sidebarItems" />

    <ModyoHome v-if="isHome" />

    <Page v-else :sidebar-items="sidebarItems" />
  </div>
  <div class="global-ui">
    <BackToTop />
    <SWUpdatePopup />
  </div>
</template>
