<template>
  <div>
    <h1>Login</h1>
    <input v-model="username" placeholder="Username" />
    <input v-model="password" type="password" placeholder="Password" />
    <button @click="loginUser">Login</button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '~/stores/auth'

const auth = useAuthStore()
const username = ref('')
const password = ref('')

const loginUser = async () => {
  try {
    await auth.login(username.value, password.value)
  } catch (err) {
    alert('Login failed')
  }
}
</script>
