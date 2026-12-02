<script setup lang="ts">
import { cloneVNode, type FunctionalComponent } from 'vue'
import { Content } from 'vitepress'
import { rootWithAttrs } from '../../lib/content-root'
import PageEdit from './PageEdit.vue'
import PageNav from './PageNav.vue'
import type { SidebarItem } from '../../lib/theme-util'

defineProps<{ sidebarItems: SidebarItem[] }>()

const ContentRoot: FunctionalComponent = (_props, { slots, attrs }) => rootWithAttrs(slots.default?.(), attrs, cloneVNode)
</script>

<template>
  <main class="page">
    <Content :as="ContentRoot" class="theme-default-content content__default" />
    <PageEdit />
    <PageNav :sidebar-items="sidebarItems" />
  </main>
</template>
