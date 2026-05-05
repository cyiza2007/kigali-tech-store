<template>
  <div class="bg-white rounded-lg shadow-md p-4 flex items-center space-x-4 hover:shadow-lg transition-shadow">
    <img 
      :src="item.image" 
      :alt="item.title"
      class="w-24 h-24 object-cover rounded"
    />
    
    <div class="flex-1">
      <router-link :to="`/products/${item.id}`" class="font-semibold text-gray-800 hover:text-rwanda-blue transition-colors">
        {{ item.title }}
      </router-link>
      <p class="text-xs text-rwanda-blue uppercase mt-1">{{ item.category }}</p>
      <p class="text-rwanda-blue font-bold mt-2">${{ item.price.toFixed(2) }}</p>
    </div>

    <div class="flex flex-col space-y-2">
      <button 
        @click="moveToCart"
        class="bg-rwanda-blue text-white px-4 py-2 rounded-lg hover:bg-rwanda-dark transition-colors text-sm"
      >
        Add to Cart
      </button>
      <button 
        @click="removeFromWishlist"
        class="text-red-500 hover:text-red-700 transition-colors text-sm"
      >
        Remove
      </button>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '../../stores/cart'
import { useWishlistStore } from '../../stores/wishlist'
import { useToast } from '../../composables/useToast'

const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
const { showToast } = useToast()

const moveToCart = () => {
  cartStore.addToCart(props.item)
  wishlistStore.removeWishlist(props.item.id)
  showToast('Moved to cart!', 'success')
}

const removeFromWishlist = () => {
  wishlistStore.removeWishlist(props.item.id)
  showToast('Removed from wishlist', 'success')
}
</script>
