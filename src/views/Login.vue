<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-rwanda-red to-rwanda-yellow px-4">
    <div class="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 space-y-8">
      <div>
        <h2 class="text-3xl font-bold text-gray-900 text-center">Welcome Back</h2>
        <p class="text-gray-600 text-center mt-2">Sign in to your account</p>
      </div>

      <form @submit.prevent="login" class="space-y-6">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input v-model="email" type="email" required 
                 class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-rwanda-red focus:border-transparent transition">
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
          <input v-model="password" type="password" required 
                 class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-rwanda-red focus:border-transparent transition">
        </div>
        <button type="submit" 
                class="w-full bg-rwanda-green text-white py-4 px-6 rounded-xl font-bold text-lg hover:bg-green-700 transition shadow-lg">
          Sign In
        </button>
      </form>

      <div class="text-center">
        <p class="text-sm text-gray-600">
          Don't have an account? 
          <RouterLink to="/register" class="font-medium text-rwanda-red hover:underline">Sign up</RouterLink>
        </p>
      </div>

      <div v-if="error" class="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-xl">
        {{ error }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth.js'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const error = ref('')

async function login() {
  try {
    error.value = ''
    authStore.login(email.value, password.value)
    
    // Redirect to intended page or home
    const redirect = route.query.redirect || '/'
    router.push(redirect)
  } catch (err) {
    error.value = 'Invalid credentials'
  }
}
</script>
