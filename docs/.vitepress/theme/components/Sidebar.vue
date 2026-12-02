<script setup lang="ts">
import SidebarLinks from './SidebarLinks.vue'
import NavLinks from './NavLinks.vue'
import type { SidebarItem } from '../../lib/theme-util'

defineProps<{ items: SidebarItem[] }>()
</script>

<template>
  <aside class="sidebar">
    <NavLinks />
    <SidebarLinks :depth="0" :items="items" />
  </aside>
</template>
