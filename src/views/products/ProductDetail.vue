<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <LoadingSpinner v-if="loading" size="xl" />

      <div v-else-if="product" class="bg-white rounded-lg shadow-lg overflow-hidden">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
          <!-- Product Image -->
          <div class="flex items-center justify-center bg-gray-100 rounded-lg p-8">
            <img 
              :src="product.image" 
              :alt="product.title"
              class="max-w-full max-h-96 object-contain"
            />
          </div>

          <!-- Product Info -->
          <div class="flex flex-col">
            <p class="text-rwanda-blue font-semibold uppercase text-sm mb-2">{{ product.category }}</p>
            <h1 class="text-3xl font-bold text-gray-800 mb-4">{{ product.title }}</h1>

            <!-- Rating -->
            <div class="flex items-center mb-4">
              <div class="flex items-center">
                <svg v-for="n in 5" :key="n" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" :class="n <= Math.round(product.rating.rate) ? 'text-yellow-400' : 'text-gray-300'" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
              <span class="text-gray-600 ml-2">{{ product.rating.rate }} ({{ product.rating.count }} reviews)</span>
            </div>

            <!-- Price -->
            <p class="text-4xl font-bold text-rwanda-blue mb-6">${{ product.price.toFixed(2) }}</p>

            <!-- Description -->
            <div class="mb-6">
              <h2 class="text-lg font-semibold text-gray-800 mb-2">Description</h2>
              <p class="text-gray-600">{{ product.description }}</p>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 mt-auto">
              <button 
                @click="addToCart"
                class="flex-1 bg-rwanda-blue text-white px-6 py-3 rounded-lg font-semibold hover:bg-rwanda-dark transition-colors flex items-center justify-center space-x-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span>Add to Cart</span>
              </button>
              <button 
                @click="toggleWishlist"
                class="flex-1 border-2 border-rwanda-blue text-rwanda-blue px-6 py-3 rounded-lg font-semibold hover:bg-rwanda-blue hover:text-white transition-colors flex items-center justify-center space-x-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" :fill="isInWishlist ? 'currentColor' : 'none'" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span>{{ isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist' }}</span>
              </button>
            </div>

            <button 
              @click="buyNow"
              class="mt-4 bg-rwanda-yellow text-rwanda-blue px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
            >
              Buy Now
            </button>
          </div>
        </div>

        <!-- Reviews Section -->
        <div class="border-t border-gray-200 p-8">
          <h2 class="text-2xl font-bold text-gray-800 mb-6">Customer Reviews</h2>
          <div class="space-y-4">
            <div v-for="(review, index) in mockReviews" :key="index" class="bg-gray-50 rounded-lg p-4">
              <div class="flex items-center mb-2">
                <div class="flex items-center">
                  <svg v-for="n in 5" :key="n" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" :class="n <= review.rating ? 'text-yellow-400' : 'text-gray-300'" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <span class="font-semibold ml-2">{{ review.author }}</span>
                <span class="text-gray-500 text-sm ml-2">{{ review.date }}</span>
              </div>
              <p class="text-gray-600">{{ review.comment }}</p>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="text-center py-12">
        <p class="text-gray-500 text-lg">Product not found.</p>
        <router-link to="/products" class="mt-4 inline-block text-rwanda-blue hover:text-rwanda-dark font-medium">
          Back to Products
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductsStore } from '../../stores/products'
import { useCartStore } from '../../stores/cart'
import { useWishlistStore } from '../../stores/wishlist'
import { useToast } from '../../composables/useToast'
import LoadingSpinner from '../../components/ui/LoadingSpinner.vue'

const route = useRoute()
const router = useRouter()
const productsStore = useProductsStore()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
const { showToast } = useToast()

const loading = ref(false)
const product = ref(null)

const isInWishlist = computed(() => product.value ? wishlistStore.isInWishlist(product.value.id) : false)

const mockReviews = ref([
  {
    author: 'Jean Mugabo',
    rating: 5,
    date: '2024-01-15',
    comment: 'Excellent product! Fast delivery and great quality. Highly recommend!'
  },
  {
    author: 'Marie Uwimana',
    rating: 4,
    date: '2024-01-10',
    comment: 'Good value for money. The product met my expectations.'
  },
  {
    author: 'Patrick Niyonzima',
    rating: 5,
    date: '2024-01-05',
    comment: 'Amazing! Best purchase I have made this year. Will buy again.'
  }
])

const addToCart = () => {
  if (product.value) {
    cartStore.addToCart(product.value)
    showToast('Added to cart!', 'success')
  }
}

const toggleWishlist = () => {
  if (product.value) {
    wishlistStore.toggleWishlist(product.value)
    showToast(isInWishlist.value ? 'Removed from wishlist' : 'Added to wishlist!', 'success')
  }
}

const buyNow = () => {
  if (product.value) {
    cartStore.addToCart(product.value)
    router.push('/checkout')
  }
}

onMounted(async () => {
  loading.value = true
  const id = route.params.id
  product.value = await productsStore.fetchProductById(id)
  if (!product.value) {
    product.value = productsStore.getProductById.value(id)
  }
  loading.value = false
})
</script>
