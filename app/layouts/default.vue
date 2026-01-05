<template>
  <div class="min-h-screen flex flex-col bg-gray-100">
    <!-- Header / Navigation -->
    <header class="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 class="text-xl font-bold cursor-pointer" @click="goHome">
        Euclid Math
      </h1>

      <nav class="flex gap-4 items-center">
        <template v-if="auth.user">
          <span>Welcome, {{ auth.user.username }}</span>
          <button
            class="bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
            @click="auth.logout"
          >
            Logout
          </button>
        </template>

        <template v-else>
          <NuxtLink
            to="/login"
            class="bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-100"
          >
            Login
          </NuxtLink>
          <NuxtLink
            to="/register"
            class="bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-100"
          >
            Register
          </NuxtLink>
        </template>
      </nav>
    </header>

    <!-- Page Content -->
    <main class="flex-1 p-4">
      <NuxtPage />
    </main>

    <!-- Footer -->
    <footer class="bg-gray-800 text-white p-4 text-center text-sm">
      &copy; 2026 Euclid Math. All rights reserved.
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

const goHome = () => {
  if (auth.user) router.push('/dashboard')
  else router.push('/login')
}
</script>

<style scoped>
/* Optional: small tweaks for layout */
</style>
