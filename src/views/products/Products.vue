<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-800 mb-4">All Products</h1>
        
        <!-- Search and Filters -->
        <div class="bg-white rounded-lg shadow-md p-6 mb-6">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
            <!-- Search -->
            <div class="md:col-span-2">
              <label class="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <input
                v-model="filters.search"
                type="text"
                placeholder="Search products..."
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rwanda-blue focus:border-transparent"
              />
            </div>

            <!-- Category Filter -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                v-model="filters.category"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rwanda-blue focus:border-transparent"
              >
                <option value="all">All Categories</option>
                <option v-for="category in categories" :key="category" :value="category">
                  {{ category }}
                </option>
              </select>
            </div>

            <!-- Sort -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
              <select
                v-model="filters.sort"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rwanda-blue focus:border-transparent"
              >
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>

          <!-- Price Range -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Min Price: ${{ filters.minPrice }}</label>
              <input
                v-model.number="filters.minPrice"
                type="range"
                min="0"
                max="1000"
                step="10"
                class="w-full"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Max Price: ${{ filters.maxPrice }}</label>
              <input
                v-model.number="filters.maxPrice"
                type="range"
                min="0"
                max="1000"
                step="10"
                class="w-full"
              />
            </div>
          </div>

          <button
            @click="resetFilters"
            class="mt-4 text-rwanda-blue hover:text-rwanda-dark font-medium"
          >
            Reset Filters
          </button>
        </div>
      </div>

      <!-- Products Grid -->
      <LoadingSpinner v-if="loading" size="xl" />

      <div v-else-if="filteredProducts.length === 0" class="text-center py-12">
        <p class="text-gray-500 text-lg">No products found matching your criteria.</p>
        <button @click="resetFilters" class="mt-4 text-rwanda-blue hover:text-rwanda-dark font-medium">
          Clear filters
        </button>
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <ProductCard 
          v-for="product in filteredProducts" 
          :key="product.id" 
          :product="product" 
        />
      </div>

      <!-- Results Count -->
      <div v-if="!loading" class="mt-8 text-center text-gray-600">
        Showing {{ filteredProducts.length }} of {{ products.length }} products
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useProductsStore } from '../../stores/products'
import ProductCard from '../../components/products/ProductCard.vue'
import LoadingSpinner from '../../components/ui/LoadingSpinner.vue'

const route = useRoute()
const productsStore = useProductsStore()

const loading = ref(false)
const filters = ref({
  search: '',
  category: 'all',
  minPrice: 0,
  maxPrice: 1000,
  sort: 'newest'
})

const products = computed(() => productsStore.products)
const categories = computed(() => productsStore.categories)

const filteredProducts = computed(() => {
  return productsStore.filterProducts(filters.value)
})

const resetFilters = () => {
  filters.value = {
    search: '',
    category: 'all',
    minPrice: 0,
    maxPrice: 1000,
    sort: 'newest'
  }
}

onMounted(async () => {
  loading.value = true
  await Promise.all([
    productsStore.fetchProducts(),
    productsStore.fetchCategories()
  ])
  
  // Set category from route if present
  if (route.params.category) {
    filters.value.category = route.params.category
  }
  
  loading.value = false
})

// Watch for route changes (category navigation)
watch(() => route.params.category, (newCategory) => {
  if (newCategory) {
    filters.value.category = newCategory
  } else {
    filters.value.category = 'all'
  }
})
</script>
