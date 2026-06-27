<script setup>
defineProps({
  resource: {
    type: String,
    required: true,
    default: 'page',
  },
})
</script>

<template>
  <h1>Oops!</h1>
  <h2>The {{ resource }} you're looking is not here.</h2>
  <router-link :to="{ name: 'EventList' }">Back to the home page</router-link>
</template>
