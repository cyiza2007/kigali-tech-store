<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <div class="max-w-md text-center">
      <div class="text-6xl font-bold text-rwanda-red">404</div>
      <h1 class="mt-4 text-2xl font-bold text-gray-900">Page Not Found</h1>
      <p class="mt-2 text-gray-600">The page you're looking for doesn't exist.</p>
      <RouterLink to="/" class="mt-6 inline-block bg-rwanda-green text-white px-6 py-2 rounded-lg hover:bg-green-700 transition">
        Go Home
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>
