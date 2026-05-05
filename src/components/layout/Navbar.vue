<template>
  <nav class="bg-rwanda-blue text-white shadow-lg sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <router-link to="/" class="flex items-center space-x-2">
          <div class="w-10 h-10 bg-rwanda-yellow rounded-full flex items-center justify-center">
            <span class="text-rwanda-blue font-bold text-lg">K</span>
          </div>
          <span class="font-bold text-xl">Kigali Tech Store</span>
        </router-link>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-6">
          <router-link to="/" class="hover:text-rwanda-yellow transition-colors">Home</router-link>
          <router-link to="/products" class="hover:text-rwanda-yellow transition-colors">Products</router-link>
          
          <!-- Cart Icon -->
          <router-link to="/cart" class="relative hover:text-rwanda-yellow transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span v-if="cartCount > 0" class="absolute -top-2 -right-2 bg-rwanda-yellow text-rwanda-blue text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {{ cartCount }}
            </span>
          </router-link>

          <!-- Wishlist Icon -->
          <router-link to="/wishlist" class="relative hover:text-rwanda-yellow transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span v-if="wishlistCount > 0" class="absolute -top-2 -right-2 bg-rwanda-yellow text-rwanda-blue text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {{ wishlistCount }}
            </span>
          </router-link>

          <!-- Auth Links -->
          <div v-if="isAuthenticated" class="flex items-center space-x-4">
            <router-link to="/profile" class="hover:text-rwanda-yellow transition-colors">Profile</router-link>
            <button @click="handleLogout" class="bg-rwanda-yellow text-rwanda-blue px-4 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition-colors">
              Logout
            </button>
          </div>
          <div v-else class="flex items-center space-x-4">
            <router-link to="/login" class="hover:text-rwanda-yellow transition-colors">Login</router-link>
            <router-link to="/register" class="bg-rwanda-yellow text-rwanda-blue px-4 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition-colors">
              Register
            </router-link>
          </div>
        </div>

        <!-- Mobile Menu Button -->
        <button @click="mobileMenuOpen = !mobileMenuOpen" class="md:hidden p-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-if="mobileMenuOpen" class="md:hidden bg-rwanda-dark">
      <div class="px-4 py-3 space-y-3">
        <router-link to="/" class="block hover:text-rwanda-yellow transition-colors">Home</router-link>
        <router-link to="/products" class="block hover:text-rwanda-yellow transition-colors">Products</router-link>
        <router-link to="/cart" class="block hover:text-rwanda-yellow transition-colors">
          Cart ({{ cartCount }})
        </router-link>
        <router-link to="/wishlist" class="block hover:text-rwanda-yellow transition-colors">
          Wishlist ({{ wishlistCount }})
        </router-link>
        <div v-if="isAuthenticated" class="space-y-3 pt-3 border-t border-rwanda-blue">
          <router-link to="/profile" class="block hover:text-rwanda-yellow transition-colors">Profile</router-link>
          <button @click="handleLogout" class="block w-full text-left hover:text-rwanda-yellow transition-colors">Logout</button>
        </div>
        <div v-else class="space-y-3 pt-3 border-t border-rwanda-blue">
          <router-link to="/login" class="block hover:text-rwanda-yellow transition-colors">Login</router-link>
          <router-link to="/register" class="block hover:text-rwanda-yellow transition-colors">Register</router-link>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../../stores/cart'
import { useWishlistStore } from '../../stores/wishlist'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
const authStore = useAuthStore()

const mobileMenuOpen = ref(false)

const cartCount = computed(() => cartStore.cartCount)
const wishlistCount = computed(() => wishlistStore.wishlistCount)
const isAuthenticated = computed(() => authStore.isAuthenticated)

const handleLogout = () => {
  authStore.logout()
  router.push('/')
  mobileMenuOpen.value = false
}
</script>
