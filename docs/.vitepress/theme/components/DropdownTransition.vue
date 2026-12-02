<script setup lang="ts">
import { setTransitionHeight, unsetTransitionHeight, type TransitionElement } from '../../lib/theme-layout'

function setHeight(items: Element) {
  setTransitionHeight(items as unknown as TransitionElement)
}

function unsetHeight(items: Element) {
  unsetTransitionHeight(items as unknown as TransitionElement)
}
</script>

<template>
  <Transition name="dropdown" @enter="setHeight" @after-enter="unsetHeight" @before-leave="setHeight">
    <slot />
  </Transition>
</template>
