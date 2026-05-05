<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-800">My Profile</h1>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Sidebar -->
        <div class="md:col-span-1">
          <div class="bg-white rounded-lg shadow-md p-6">
            <div class="flex items-center space-x-4 mb-6">
              <div class="w-16 h-16 bg-rwanda-yellow rounded-full flex items-center justify-center">
                <span class="text-rwanda-blue font-bold text-2xl">{{ userInitials }}</span>
              </div>
              <div>
                <h2 class="font-semibold text-gray-800">{{ authStore.userName }}</h2>
                <p class="text-sm text-gray-500">{{ authStore.userEmail }}</p>
              </div>
            </div>

            <nav class="space-y-2">
              <router-link
                to="/profile/orders"
                class="block px-4 py-2 rounded-lg hover:bg-rwanda-light transition-colors"
                :class="$route.name === 'ProfileOrders' ? 'bg-rwanda-blue text-white' : 'text-gray-700'"
              >
                Orders
              </router-link>
              <router-link
                to="/profile/wishlist"
                class="block px-4 py-2 rounded-lg hover:bg-rwanda-light transition-colors"
                :class="$route.name === 'ProfileWishlist' ? 'bg-rwanda-blue text-white' : 'text-gray-700'"
              >
                Wishlist
              </router-link>
            </nav>

            <button
              @click="handleLogout"
              class="w-full mt-6 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        <!-- Content -->
        <div class="md:col-span-3">
          <router-view />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const userInitials = computed(() => {
  const name = authStore.userName
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
})

const handleLogout = () => {
  authStore.logout()
  router.push('/')
}
</script>
