<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 class="text-3xl font-bold text-gray-800 mb-8">My Wishlist</h1>

      <div v-if="wishlistItems.length === 0" class="text-center py-12">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-24 w-24 mx-auto text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
        <p class="text-gray-500 text-lg mb-4">Your wishlist is empty</p>
        <router-link to="/products" class="inline-block bg-rwanda-blue text-white px-6 py-3 rounded-lg font-semibold hover:bg-rwanda-dark transition-colors">
          Explore Products
        </router-link>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <WishlistItem 
          v-for="item in wishlistItems" 
          :key="item.id" 
          :item="item" 
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useWishlistStore } from '../stores/wishlist'
import WishlistItem from '../components/wishlist/WishlistItem.vue'

const wishlistStore = useWishlistStore()
const wishlistItems = computed(() => wishlistStore.wishlistItems)
</script>
