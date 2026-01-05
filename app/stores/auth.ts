import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

interface User {
  username: string
  token: string
}

interface LoginResponse {
  token: string
}

export const useAuthStore = defineStore('auth', () => {
  const router = useRouter()
  const user = ref<User | null>(null)

  const register = async (username: string, password: string) => {
    try {
      await $fetch('/api/register', {
        method: 'POST',
        body: { username, password },
      })
      // Automatically log in after registration
      await login(username, password)
    } catch (err: any) {
      throw new Error(err?.statusMessage || 'Registration failed')
    }
  }

  const login = async (username: string, password: string) => {
    try {
      const res = await $fetch<LoginResponse>('/api/login', {
        method: 'POST',
        body: { username, password },
      })
      user.value = { username, token: res.token }
      localStorage.setItem('token', res.token)
      router.push('/dashboard')
    } catch (err: any) {
      throw new Error(err?.statusMessage || 'Login failed')
    }
  }

  const logout = () => {
    user.value = null
    localStorage.removeItem('token')
    router.push('/login')
  }

  const loadFromStorage = () => {
    const token = localStorage.getItem('token')
    if (token) {
      user.value = { username: 'unknown', token } // later replace with /api/me
    }
  }

  return { user, login, register, logout, loadFromStorage }
})
