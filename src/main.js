import { createApp, reactive } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
const GStore = reactive({ flashMessage: '' })
app.provide('GStore', GStore)
app.use(router)

app.mount('#app')
