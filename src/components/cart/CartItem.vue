<template>
  <div class="flex items-center space-x-4 bg-white p-4 rounded-lg shadow-md">
    <img 
      :src="item.image" 
      :alt="item.title"
      class="w-20 h-20 object-cover rounded"
    />
    
    <div class="flex-1">
      <router-link :to="`/products/${item.id}`" class="font-semibold text-gray-800 hover:text-rwanda-blue transition-colors">
        {{ item.title }}
      </router-link>
      <p class="text-rwanda-blue font-bold mt-1">${{ item.price.toFixed(2) }}</p>
    </div>

    <div class="flex items-center space-x-2">
      <button 
        @click="decreaseQty"
        class="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors flex items-center justify-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
        </svg>
      </button>
      <span class="w-8 text-center font-semibold">{{ item.quantity }}</span>
      <button 
        @click="increaseQty"
        class="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors flex items-center justify-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>

    <div class="text-right">
      <p class="font-bold text-gray-800">${{ (item.price * item.quantity).toFixed(2) }}</p>
    </div>

    <button 
      @click="removeItem"
      class="text-red-500 hover:text-red-700 transition-colors p-2"
      aria-label="Remove item"
    >
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
      </svg>
    </button>
  </div>
</template>

<script setup>
import { useCartStore } from '../../stores/cart'
import { useToast } from '../../composables/useToast'

const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

const cartStore = useCartStore()
const { showToast } = useToast()

const increaseQty = () => {
  cartStore.increaseQty(props.item.id)
}

const decreaseQty = () => {
  if (props.item.quantity > 1) {
    cartStore.decreaseQty(props.item.id)
  }
}

const removeItem = () => {
  cartStore.removeFromCart(props.item.id)
  showToast('Item removed from cart', 'success')
}
</script>
