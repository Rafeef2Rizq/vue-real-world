<script setup>
import { inject } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const GStore = inject('GStore')
const props = defineProps({
  event: {
    required: true,
  },
})
const register = () => {
  // if registeration API call is successful
  GStore.flashMessage = 'You are successfully registered for' + event.title
  setTimeout(() => {
    GStore.flashMessage = ''
  }, 3000)

  router.push({
    name: 'EventDetails',
  })
}
</script>

<template>
  <div v-if="event">
    <h1>{{ event.title }}</h1>

    <p>Register for the event here</p>
    <button @click="register">Register me</button>
  </div>
</template>
