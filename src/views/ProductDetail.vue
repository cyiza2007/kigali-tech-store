<template>
  <div v-if="loading" class="min-h-screen flex items-center justify-center">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-rwanda-red"></div>
  </div>

  <div v-else-if="product" class="min-h-screen bg-gray-50">
    <header class="bg-rwanda-red text-white shadow-lg">
      <nav class="container mx-auto px-4 py-4 flex justify-between items-center">
        <RouterLink to="/products" class="flex items-center space-x-2 hover:underline">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
          <span>Back to Products</span>
        </RouterLink>
        <div class="flex space-x-4">
          <RouterLink to="/" class="hover:underline">Home</RouterLink>
          <RouterLink to="/cart" class="hover:underline">Cart</RouterLink>
          <RouterLink to="/wishlist" class="hover:underline">Wishlist</RouterLink>
        </div>
      </nav>
    </header>

    <div class="container mx-auto px-4 py-12 max-w-6xl">
      <div class="grid md:grid-cols-2 gap-12 items-start">
        <!-- Image -->
        <div class="space-y-4">
          <img :src="product.image" :alt="product.title" 
               class="w-full h-96 object-contain bg-white rounded-xl shadow-lg p-8">
          <div class="grid grid-cols-4 gap-2">
            <!-- Thumbnail placeholders for gallery -->
            <div v-for="n in 4" :key="n" class="h-20 bg-gray-200 rounded-lg cursor-pointer hover:ring-2 ring-rwanda-red"></div>
          </div>
        </div>

        <!-- Details -->
        <div>
          <div class="space-y-4">
            <h1 class="text-4xl font-bold text-gray-900">{{ product.title }}</h1>
            <div class="flex items-center space-x-2 text-rwanda-yellow text-xl">
              <div v-for="n in 5" :key="n">★</div>
              <span class="text-gray-600">(120 reviews)</span>
            </div>
            <div class="text-4xl font-bold text-rwanda-green">${{ product.price }}</div>

            <div class="bg-blue-50 p-4 rounded-lg">
              <h3 class="font-semibold mb-2">Description</h3>
              <p class="text-gray-700">{{ product.description }}</p>
            </div>

            <div class="space-y-3">
              <div class="flex items-center space-x-4">
                <label class="font-medium">Quantity:</label>
                <input v-model="quantity" type="number" min="1" max="99" 
                       class="w-20 p-2 border rounded-lg focus:ring-2 focus:ring-rwanda-red">
              </div>
              <div class="flex space-x-4 pt-4">
                <button @click="addToCart" 
                        class="flex-1 bg-rwanda-green text-white py-4 px-6 rounded-xl hover:bg-green-700 font-bold text-lg transition shadow-lg">
                  Add to Cart
                </button>
                <button @click="wishlist.toggle(product)" 
                        class="p-4 bg-gray-100 rounded-xl hover:bg-gray-200 transition">
                  <svg v-if="isInWishlist(product.id)" fill="currentColor" class="w-8 h-8 text-rwanda-red" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
                  </svg>
                  <svg v-else class="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.172-1.172a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useProductsStore } from '../stores/products.js'
import { useCartStore } from '../stores/cart.js'
import { useWishlistStore } from '../stores/wishlist.js'

const route = useRoute()
const productsStore = useProductsStore()
const cart = useCartStore()
const wishlist = useWishlistStore()

const { loading, fetchProduct } = productsStore
const product = ref(null)
const quantity = ref(1)

onMounted(async () => {
  product.value = await fetchProduct(route.params.id)
})

const isInWishlist = (id) => {
  return wishlist.items.some(p => p.id === id)
}

function addToCart() {
  const item = { ...product.value, qty: quantity.value }
  cart.add(item)
}
</script>
