<script setup lang="ts">
import { inject, nextTick, ref, watch } from 'vue'
import SidebarGroup from './SidebarGroup.vue'
import SidebarLink from './SidebarLink.vue'
import { LEGACY_STATE, routeKey } from '../../lib/theme-layout'
import { resolveOpenGroupIndex, toggleGroupIndex } from '../../lib/theme-sidebar'
import type { SidebarItem } from '../../lib/theme-util'

const props = defineProps<{ items: SidebarItem[], depth: number, sidebarDepth?: number }>()
const state = inject(LEGACY_STATE)!
const openGroupIndex = ref(resolveOpenGroupIndex(state.value.route, props.items))

function refreshIndex() {
  openGroupIndex.value = resolveOpenGroupIndex(state.value.route, props.items)
}

function toggleGroup(index: number) {
  openGroupIndex.value = toggleGroupIndex(state.value.route, props.items, index, openGroupIndex.value)
}

watch(() => routeKey(state.value.route), () => {
  nextTick(refreshIndex)
})
</script>

<template>
  <ul v-if="items.length" class="sidebar-links">
    <li v-for="(item, i) in items" :key="i">
      <SidebarGroup
        v-if="item.type === 'group'"
        :item="item"
        :open="i === openGroupIndex"
        :collapsable="Boolean(item.collapsable)"
        :depth="depth"
        @toggle="toggleGroup(i)"
      />
      <SidebarLink v-else :sidebar-depth="sidebarDepth" :item="item" />
    </li>
  </ul>
</template>
