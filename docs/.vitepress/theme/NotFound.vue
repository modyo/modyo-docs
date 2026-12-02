<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { pickNotFoundMessage } from '../lib/theme-layout'

const msg = ref(pickNotFoundMessage(0))

onMounted(() => {
  msg.value = pickNotFoundMessage(Math.random())
})
</script>

<template>
  <div class="theme-container">
    <div class="theme-default-content">
      <h1>404</h1>
      <blockquote>{{ msg }}</blockquote>
      <a href="/en">Back to Modyo Docs.</a>
    </div>
  </div>
</template>
