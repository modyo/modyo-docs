<script setup lang="ts">
import { computed, inject } from 'vue'
import { withBase } from 'vitepress'
import OutboundLink from './OutboundLink.vue'
import { LEGACY_STATE } from '../../lib/theme-layout'
import { externalLinkAttrs, isExactNavLink, isInternalNavLink, navLinkTarget } from '../../lib/theme-nav'
import { routerLinkState } from '../../lib/theme-util'
import type { LegacyNavItem } from '../../lib/legacy-navigation'

const props = defineProps<{ item: LegacyNavItem }>()
const emit = defineEmits<{ focusout: [] }>()
const state = inject(LEGACY_STATE)!

const link = computed(() => navLinkTarget(props.item))
const exact = computed(() => isExactNavLink(link.value, state.value.locales))
const routerLink = computed(() => routerLinkState(state.value.route, link.value, { exact: exact.value }))
const external = computed(() => externalLinkAttrs(link.value))
</script>

<template>
  <a
    v-if="isInternalNavLink(link)"
    :class="['nav-link', routerLink.classes]"
    :href="withBase(link)"
    :aria-current="routerLink.ariaCurrent"
    @focusout="emit('focusout')"
  >{{ item.text }}</a>
  <a
    v-else
    :href="link"
    class="nav-link external"
    :target="external.target"
    :rel="external.rel"
    @focusout="emit('focusout')"
  >
    {{ item.text }}
    <OutboundLink />
  </a>
</template>
