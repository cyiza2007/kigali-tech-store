<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-rwanda-red text-white shadow-lg">
      <nav class="container mx-auto px-4 py-4 flex justify-between items-center">
        <RouterLink to="/" class="flex items-center space-x-2 hover:underline">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
          <span>Home</span>
        </RouterLink>
        <div class="flex space-x-4">
          <RouterLink to="/" class="hover:underline">Home</RouterLink>
          <RouterLink to="/products" class="hover:underline">Products</RouterLink>
          <RouterLink to="/cart" class="hover:underline">Cart</RouterLink>
        </div>
      </nav>
    </header>

    <div class="container mx-auto px-4 py-12 max-w-4xl">
      <div class="flex items-center space-x-4 mb-8">
        <div class="w-12 h-12 bg-pink-200 rounded-full flex items-center justify-center">
          <svg fill="currentColor" class="w-7 h-7 text-pink-600" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
          </svg>
        </div>
        <h1 class="text-4xl font-bold text-rwanda-red">Wishlist ({{ wishlist.count }})</h1>
      </div>

      <div v-if="wishlist.items.length === 0" class="text-center py-20">
        <svg class="mx-auto w-24 h-24 text-gray-400 mb-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
        <h2 class="text-3xl font-bold text-gray-900 mb-4">Your wishlist is empty</h2>
        <RouterLink to="/products" class="bg-rwanda-green text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700">
          Browse Products
        </RouterLink>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="item in wishlist.items" :key="item.id" 
             class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
          <div class="h-48 bg-gradient-to-br from-pink-50 to-rose-50 flex items-center justify-center">
            <img :src="item.image" :alt="item.title" class="h-32 w-32 object-contain">
          </div>
          <div class="p-6">
            <h3 class="font-bold text-lg mb-3 line-clamp-2">{{ item.title }}</h3>
            <p class="text-rwanda-green font-bold text-xl mb-4">${{ item.price }}</p>
            <div class="flex space-x-3">
              <button @click="cart.add(item)" 
                      class="flex-1 bg-rwanda-green text-white py-2 px-4 rounded-lg hover:bg-green-700 font-medium transition">
                Add to Cart
              </button>
              <button @click="wishlist.remove(item.id)" 
                      class="p-2 text-red-500 hover:text-red-700 transition">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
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
import { RouterLink } from 'vue-router'
import { useWishlistStore } from '../stores/wishlist.js'
import { useCartStore } from '../stores/cart.js'

const wishlist = useWishlistStore()
const cart = useCartStore()
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
