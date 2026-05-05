<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div class="text-center">
      <div class="w-32 h-32 mx-auto mb-8 bg-rwanda-light rounded-full flex items-center justify-center">
        <span class="text-rwanda-blue font-bold text-6xl">404</span>
      </div>
      <h1 class="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>
      <p class="text-xl text-gray-600 mb-8">Sorry, the page you are looking for doesn't exist.</p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <router-link to="/" class="inline-block bg-rwanda-blue text-white px-6 py-3 rounded-lg font-semibold hover:bg-rwanda-dark transition-colors">
          Go Home
        </router-link>
        <button @click="goBack" class="inline-block border-2 border-rwanda-blue text-rwanda-blue px-6 py-3 rounded-lg font-semibold hover:bg-rwanda-blue hover:text-white transition-colors">
          Go Back
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goBack = () => {
  router.back()
}
</script>
