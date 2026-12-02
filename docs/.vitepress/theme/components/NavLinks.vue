<script setup lang="ts">
import { computed, inject } from 'vue'
import DropdownLink from './DropdownLink.vue'
import NavLink from './NavLink.vue'
import { LEGACY_STATE } from '../../lib/theme-layout'
import { resolveNav, resolveUserLinks } from '../../lib/theme-nav'

const state = inject(LEGACY_STATE)!
const userLinks = computed(() => resolveUserLinks(resolveNav(state.value)))
</script>

<template>
  <nav v-if="userLinks.length" class="nav-links">
    <div v-for="item in userLinks" :key="item.link" class="nav-item">
      <DropdownLink v-if="item.type === 'links'" :item="item" />
      <NavLink v-else :item="item" />
    </div>
  </nav>
</template>
