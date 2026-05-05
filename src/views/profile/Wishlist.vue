<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-bold text-gray-800 mb-6">My Wishlist</h2>

    <div v-if="wishlistItems.length === 0" class="text-center py-12">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-24 w-24 mx-auto text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
      <p class="text-gray-500 text-lg">Your wishlist is empty</p>
      <router-link to="/products" class="inline-block mt-4 text-rwanda-blue hover:text-rwanda-dark font-medium">
        Explore Products
      </router-link>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <WishlistItem 
        v-for="item in wishlistItems" 
        :key="item.id" 
        :item="item" 
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useWishlistStore } from '../../stores/wishlist'
import WishlistItem from '../../components/wishlist/WishlistItem.vue'

const wishlistStore = useWishlistStore()
const wishlistItems = computed(() => wishlistStore.wishlistItems)
</script>
