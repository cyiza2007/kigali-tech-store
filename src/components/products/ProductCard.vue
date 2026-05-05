<template>
  <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
    <div class="relative">
      <router-link :to="`/products/${product.id}`">
        <img 
          :src="product.image" 
          :alt="product.title"
          class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </router-link>
      <button 
        @click="toggleWishlist"
        class="absolute top-2 right-2 p-2 rounded-full bg-white shadow-md hover:bg-rwanda-yellow transition-colors"
        :class="isInWishlist ? 'text-red-500' : 'text-gray-400'"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" :fill="isInWishlist ? 'currentColor' : 'none'" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>
    </div>

    <div class="p-4">
      <p class="text-xs text-rwanda-blue font-semibold uppercase mb-1">{{ product.category }}</p>
      <router-link :to="`/products/${product.id}`">
        <h3 class="font-semibold text-gray-800 mb-2 line-clamp-2 hover:text-rwanda-blue transition-colors">
          {{ product.title }}
        </h3>
      </router-link>
      
      <div class="flex items-center mb-2">
        <div class="flex items-center">
          <svg v-for="n in 5" :key="n" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" :class="n <= Math.round(product.rating.rate) ? 'text-yellow-400' : 'text-gray-300'" viewBox="0 0 20 20" fill="currentColor">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </div>
        <span class="text-xs text-gray-500 ml-2">({{ product.rating.count }})</span>
      </div>

      <div class="flex items-center justify-between">
        <span class="text-xl font-bold text-rwanda-blue">${{ product.price.toFixed(2) }}</span>
        <button 
          @click="addToCart"
          class="bg-rwanda-blue text-white px-4 py-2 rounded-lg hover:bg-rwanda-dark transition-colors flex items-center space-x-1"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <span class="hidden sm:inline">Add</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../../stores/cart'
import { useWishlistStore } from '../../stores/wishlist'
import { useToast } from '../../composables/useToast'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const router = useRouter()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
const { showToast } = useToast()

const isInWishlist = computed(() => wishlistStore.isInWishlist(props.product.id))

const addToCart = () => {
  cartStore.addToCart(props.product)
  showToast('Added to cart!', 'success')
}

const toggleWishlist = () => {
  wishlistStore.toggleWishlist(props.product)
  showToast(isInWishlist.value ? 'Removed from wishlist' : 'Added to wishlist!', 'success')
}
</script>
