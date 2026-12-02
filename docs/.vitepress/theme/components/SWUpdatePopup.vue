<template>
  <transition name="sw-update-popup">
    <div
      v-if="enabled"
      class="sw-update-popup"
    >
      {{ message }}

      <br>

      <button @click="reload">
        {{ buttonText }}
      </button>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, shallowRef } from 'vue'
import { applyUpdate, swUpdateEvent, UPDATE_POPUP, watchSignal, type UpdateEvent } from '../../lib/service-worker'

const updateEvent = shallowRef<UpdateEvent | null>(null)
const enabled = computed(() => Boolean(updateEvent.value))
const { message, buttonText } = UPDATE_POPUP

let stop: (() => void) | null = null

onMounted(() => {
  stop = watchSignal(swUpdateEvent, (event) => {
    updateEvent.value = event
  })
})

onUnmounted(() => {
  stop?.()
})

function reload() {
  applyUpdate(swUpdateEvent, () => location.reload())
}
</script>
