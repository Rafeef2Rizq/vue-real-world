<script setup>
import { ref, onMounted } from 'vue'
import EventService from '@/services/EventService'
const props = defineProps({
  event: {
    required: true,
  },
})
</script>

<template>
  <div v-if="event">
    <h1>{{ event.title }}</h1>

    <p>Register for the event here</p>
  </div>
</template>
