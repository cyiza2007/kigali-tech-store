<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-rwanda-blue to-rwanda-dark text-white py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl md:text-6xl font-bold mb-6">
            Welcome to <span class="text-rwanda-yellow">Kigali Tech Store</span>
          </h1>
          <p class="text-xl md:text-2xl mb-8 text-gray-200">
            Your one-stop shop for quality electronics and gadgets in Rwanda
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <router-link to="/products" class="bg-rwanda-yellow text-rwanda-blue px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors text-lg">
              Shop Now
            </router-link>
            <router-link to="/products" class="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-rwanda-blue transition-colors text-lg">
              View Categories
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories Section -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl font-bold text-center mb-12 text-gray-800">Shop by Category</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <router-link 
            v-for="category in categories" 
            :key="category"
            :to="`/products/category/${encodeURIComponent(category)}`"
            class="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl transition-all hover:scale-105 cursor-pointer"
          >
            <div class="w-16 h-16 mx-auto mb-4 bg-rwanda-light rounded-full flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-rwanda-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h3 class="font-semibold text-gray-800 capitalize">{{ category }}</h3>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Featured Products Section -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl font-bold text-center mb-12 text-gray-800">Featured Products</h2>
        
        <LoadingSpinner v-if="loading" size="xl" />
        
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <ProductCard 
            v-for="product in featuredProducts" 
            :key="product.id" 
            :product="product" 
          />
        </div>

        <div class="text-center mt-12">
          <router-link to="/products" class="inline-block bg-rwanda-blue text-white px-8 py-3 rounded-lg font-semibold hover:bg-rwanda-dark transition-colors">
            View All Products
          </router-link>
        </div>
      </div>
    </section>

    <!-- Call to Action -->
    <section class="py-16 bg-rwanda-green text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl font-bold mb-4">Ready to Start Shopping?</h2>
        <p class="text-xl mb-8">Join thousands of satisfied customers in Rwanda</p>
        <router-link to="/register" class="inline-block bg-white text-rwanda-green px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
          Create Account
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useProductsStore } from '../stores/products'
import ProductCard from '../components/products/ProductCard.vue'
import LoadingSpinner from '../components/ui/LoadingSpinner.vue'

const productsStore = useProductsStore()

const loading = ref(false)

const categories = computed(() => productsStore.categories)
const featuredProducts = computed(() => productsStore.products.slice(0, 8))

onMounted(async () => {
  loading.value = true
  await Promise.all([
    productsStore.fetchProducts(),
    productsStore.fetchCategories()
  ])
  loading.value = false
})
</script>
