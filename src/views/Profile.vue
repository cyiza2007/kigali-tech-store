<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-rwanda-red text-white shadow-lg">
      <nav class="container mx-auto px-4 py-4">
        <div class="flex justify-between items-center">
          <RouterLink to="/" class="flex items-center space-x-2 hover:underline">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
            <span>Home</span>
          </RouterLink>
          <button @click="auth.logout" class="bg-white bg-opacity-20 px-6 py-2 rounded-xl hover:bg-opacity-30 transition">
            Logout
          </button>
        </div>
      </nav>
    </header>

    <div class="container mx-auto px-4 py-12 max-w-4xl">
      <div class="bg-white rounded-xl shadow-lg p-8 mb-12">
        <div class="flex items-center space-x-6">
          <div class="w-20 h-20 bg-gradient-to-br from-rwanda-red to-rwanda-yellow rounded-full flex items-center justify-center">
            <span class="text-2xl font-bold text-white">{{ auth.user?.name?.[0]?.toUpperCase() }}</span>
          </div>
          <div>
            <h1 class="text-3xl font-bold text-gray-900">{{ auth.user?.name }}</h1>
            <p class="text-xl text-gray-600">{{ auth.user?.email }}</p>
          </div>
        </div>
      </div>

      <!-- Orders Tab -->
      <div class="grid lg:grid-cols-3 gap-8">
        <!-- Recent Orders -->
        <div class="lg:col-span-2">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">Recent Orders</h2>
          <div v-if="orders.length === 0" class="text-center py-12 text-gray-500">
            <p class="text-lg">No orders yet. Start shopping!</p>
            <RouterLink to="/products" class="mt-4 inline-block bg-rwanda-green text-white px-8 py-3 rounded-xl font-bold">
              Shop Now
            </RouterLink>
          </div>
          <div v-else class="space-y-4">
            <div v-for="(order, index) in orders.slice(0, 3)" :key="index" class="bg-white rounded-xl shadow-lg p-6">
              <div class="flex justify-between items-start mb-4">
                <span class="font-bold text-lg">Order #{{ index + 1 }}</span>
                <span class="text-sm text-gray-500">{{ new Date(order.date).toLocaleDateString() }}</span>
              </div>
              <div class="flex items-center mb-4">
                <div class="flex -space-x-2">
                  <img v-for="(item, i) in order.items.slice(0, 3)" :key="i" :src="item.image" class="w-12 h-12 object-cover rounded-lg ring-2 ring-white shadow-md">
                </div>
                <span v-if="order.items.length > 3" class="ml-2 text-sm text-gray-500">+{{ order.items.length - 3 }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="font-bold text-xl">${{ order.total }}</span>
                <span class="px-4 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Delivered</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="space-y-6">
          <div class="bg-white rounded-xl shadow-lg p-8">
            <h3 class="text-xl font-bold mb-4">Quick Actions</h3>
            <div class="space-y-3">
              <RouterLink to="/products" class="block p-4 border-2 border-gray-200 rounded-xl hover:border-rwanda-red hover:shadow-lg transition text-center">
                Continue Shopping
              </RouterLink>
              <RouterLink to="/wishlist" class="block p-4 border-2 border-gray-200 rounded-xl hover:border-rwanda-red hover:shadow-lg transition text-center">
                View Wishlist
              </RouterLink>
              <RouterLink to="/cart" class="block p-4 border-2 border-gray-200 rounded-xl hover:border-rwanda-red hover:shadow-lg transition text-center">
                View Cart
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { computed } from 'vue'
import { useAuthStore } from '../stores/auth.js'

const auth = useAuthStore()

const orders = computed(() => {
  // Mock orders from localStorage
  try {
    const saved = localStorage.getItem('lastOrder')
    if (saved) {
      return [{
        id: 1,
        items: JSON.parse(saved).items || [],
        total: JSON.parse(saved).total || 0,
        date: JSON.parse(saved).date || new Date().toISOString()
      }]
    }
  } catch {
    // ignore
  }
  return []
})
</script>
