<script setup lang="ts">
import { computed, inject } from 'vue'
import { withBase } from 'vitepress'
import DropdownTransition from './DropdownTransition.vue'
import SidebarLinks from './SidebarLinks.vue'
import { LEGACY_STATE } from '../../lib/theme-layout'
import { arrowClass, hasActiveChild, sidebarGroupClasses } from '../../lib/theme-sidebar'
import { isActive, routerLinkState, type SidebarItem } from '../../lib/theme-util'

const props = defineProps<{ item: SidebarItem, open: boolean, collapsable: boolean, depth: number }>()
const emit = defineEmits<{ toggle: [] }>()
const state = inject(LEGACY_STATE)!

const heading = computed(() => routerLinkState(state.value.route, props.item.path ?? ''))
const active = computed(() => isActive(state.value.route, props.item.path) || hasActiveChild(state.value.route, props.item, props.depth))
</script>

<template>
  <section :class="['sidebar-group', sidebarGroupClasses(collapsable, depth)]">
    <a
      v-if="item.path"
      :class="['sidebar-heading clickable', heading.classes, { open, active }]"
      :href="withBase(item.path)"
      :aria-current="heading.ariaCurrent"
      @click="emit('toggle')"
    ><span>{{ item.title }}</span> <span v-if="collapsable" :class="['arrow', arrowClass(open)]"></span></a>

    <p
      v-else
      :class="['sidebar-heading', { open }]"
      @click="emit('toggle')"
    ><span>{{ item.title }}</span> <span v-if="collapsable" :class="['arrow', arrowClass(open)]"></span></p>

    <DropdownTransition>
      <SidebarLinks
        v-if="open || !collapsable"
        class="sidebar-group-items"
        :items="item.children ?? []"
        :sidebar-depth="item.sidebarDepth"
        :depth="depth + 1"
      />
    </DropdownTransition>
  </section>
</template>
