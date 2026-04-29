<template>
  <div>
    <!-- Header -->
    <header class="bg-rwanda-red text-white shadow-lg">
      <nav class="container mx-auto px-4 py-4 flex justify-between items-center">
        <RouterLink to="/" class="text-xl font-bold">← Back to Home</RouterLink>
        <div class="flex space-x-4">
          <RouterLink to="/" class="hover:underline">Home</RouterLink>
          <RouterLink to="/products" class="hover:underline font-bold">Products</RouterLink>
          <RouterLink to="/cart" class="hover:underline">Cart ({{ cart.totalItems }})</RouterLink>
          <RouterLink to="/wishlist" class="hover:underline">Wishlist ({{ wishlist.count }})</RouterLink>
          <RouterLink v-if="!auth.isAuthenticated()" to="/login">Login</RouterLink>
          <RouterLink v-else to="/profile">Profile</RouterLink>
        </div>
      </nav>
    </header>

    <!-- Content -->
    <div class="container mx-auto px-4 py-12">
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-4xl font-bold text-rwanda-red">All Products</h1>
        <div class="text-sm text-gray-600">
          Showing {{ products.length }} products
        </div>
      </div>

      <div v-if="loading" class="flex justify-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-rwanda-red"></div>
      </div>

      <div v-else-if="error" class="text-center py-12 text-red-600">
        <p>Error loading products: {{ error }}</p>
        <button @click="fetchProducts" class="mt-4 bg-rwanda-red text-white px-6 py-2 rounded">Retry</button>
      </div>

      <div v-else-if="products.length === 0" class="text-center py-12">
        <p>No products found.</p>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div v-for="product in products" :key="product.id" 
             class="border rounded-xl shadow-lg hover:shadow-2xl transition overflow-hidden group">
          <div class="h-48 bg-gray-100 flex items-center justify-center">
            <img :src="product.image" :alt="product.title" 
                 class="h-32 w-32 object-contain group-hover:scale-110 transition"
                 @error="$event.target.src = '/vite.svg'">
          </div>
          <div class="p-6">
            <h3 class="font-semibold text-lg line-clamp-2 mb-2">{{ product.title }}</h3>
            <div class="flex items-center space-x-1 mb-4">
              <div v-for="n in 5" :key="n" class="text-rwanda-yellow">★</div>
            </div>
            <div class="text-2xl font-bold text-rwanda-green mb-4">${{ product.price }}</div>
            <div class="flex space-x-2">
              <button @click="cart.add(product)" 
                      class="flex-1 bg-rwanda-green text-white py-2 px-4 rounded-lg hover:bg-green-700 transition font-medium">
                Add to Cart
              </button>
              <button @click="wishlist.toggle(product)" 
                      class="p-2 text-gray-500 hover:text-rwanda-red transition">
                <svg v-if="isInWishlist(product.id)" fill="currentColor" class="w-6 h-6" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
                </svg>
                <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.172-1.172a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useProductsStore } from '../stores/products.js'
import { useCartStore } from '../stores/cart.js'
import { useWishlistStore } from '../stores/wishlist.js'
import { useAuthStore } from '../stores/auth.js'

const productsStore = useProductsStore()
const cart = useCartStore()
const wishlist = useWishlistStore()
const auth = useAuthStore()

const { products, loading, error, fetchProducts } = productsStore

onMounted(() => {
  fetchProducts()
})

const isInWishlist = (id) => {
  return wishlist.items.some(p => p.id === id)
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
