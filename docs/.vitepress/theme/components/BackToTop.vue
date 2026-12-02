<template>
  <transition name="fade">
    <svg
      v-if="show"
      class="go-to-top"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 49.484 28.284"
      @click="scrollToTop"
    >
      <g transform="translate(-229 -126.358)">
        <rect
          fill="currentColor"
          width="35"
          height="5"
          rx="2"
          transform="translate(229 151.107) rotate(-45)"
        />
        <rect
          fill="currentColor"
          width="35"
          height="5"
          rx="2"
          transform="translate(274.949 154.642) rotate(-135)"
        />
      </g>
    </svg>
  </transition>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { BACK_TO_TOP_THRESHOLD, isPastThreshold, watchScrollTop } from '../../lib/back-to-top'

const props = withDefaults(defineProps<{ threshold?: number }>(), { threshold: BACK_TO_TOP_THRESHOLD })

const scrollTop = ref<number | null>(null)
const show = computed(() => isPastThreshold(scrollTop.value, props.threshold))

let stop: (() => void) | null = null

onMounted(() => {
  stop = watchScrollTop(window, (value) => {
    scrollTop.value = value
  })
})

onUnmounted(() => {
  stop?.()
})

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
  scrollTop.value = 0
}
</script>
