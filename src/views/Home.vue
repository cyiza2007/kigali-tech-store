<template>
  <div class="min-h-screen bg-gradient-to-b from-rwanda-yellow to-rwanda-green">
    <header class="bg-rwanda-red text-white shadow-lg">
      <nav class="container mx-auto px-4 py-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold">kigali Tech Store</h1>
        <div class="flex space-x-4">
          <RouterLink to="/" class="hover:underline">Home</RouterLink>
          <RouterLink to="/products" class="hover:underline">Products</RouterLink>
          <RouterLink to="/cart" class="hover:underline">Cart ({{ cart.totalItems }})</RouterLink>
          <RouterLink to="/wishlist" class="hover:underline">Wishlist ({{ wishlist.count }})</RouterLink>
          <RouterLink v-if="!auth.isAuthenticated()" to="/login" class="hover:underline">Login</RouterLink>
          <RouterLink v-else to="/profile" class="hover:underline">Profile</RouterLink>
        </div>
      </nav>
    </header>

    <main class="container mx-auto px-4 py-20 text-center">
      <h1 class="text-6xl font-bold text-rwanda-red mb-6">Welcome to kigali Tech Store</h1>
      <p class="text-2xl text-white mb-8">Best gadgets in Rwanda </p>
      <RouterLink to="/products" 
        class="bg-white text-rwanda-red px-8 py-4 rounded-full text-xl font-bold hover:bg-gray-100 transition shadow-xl">
        Shop Now →
      </RouterLink>
    </main>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { useCartStore } from '../stores/cart.js'
import { useWishlistStore } from '../stores/wishlist.js'
import { useAuthStore } from '../stores/auth.js'

const cart = useCartStore()
const wishlist = useWishlistStore()
const auth = useAuthStore()
</script>
