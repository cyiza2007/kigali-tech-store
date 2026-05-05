import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../services/api'

export const useProductsStore = defineStore('products', () => {
  // State
  const products = ref([])
  const categories = ref([])
  const loading = ref(false)
  const error = ref(null)

  // Actions
  const fetchProducts = async () => {
    loading.value = true
    error.value = null
    try {
      const response = await api.get('/products')
      products.value = response.data
    } catch (err) {
      error.value = err.message
      console.error('Error fetching products:', err)
    } finally {
      loading.value = false
    }
  }

  const fetchCategories = async () => {
    loading.value = true
    error.value = null
    try {
      const response = await api.get('/products/categories')
      categories.value = response.data
    } catch (err) {
      error.value = err.message
      console.error('Error fetching categories:', err)
    } finally {
      loading.value = false
    }
  }

  const fetchProductById = async (id) => {
    loading.value = true
    error.value = null
    try {
      const response = await api.get(`/products/${id}`)
      return response.data
    } catch (err) {
      error.value = err.message
      console.error('Error fetching product:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  const fetchProductsByCategory = async (category) => {
    loading.value = true
    error.value = null
    try {
      const response = await api.get(`/products/category/${category}`)
      return response.data
    } catch (err) {
      error.value = err.message
      console.error('Error fetching products by category:', err)
      return []
    } finally {
      loading.value = false
    }
  }

  const filterProducts = (filters) => {
    let filtered = [...products.value]

    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchLower) ||
        product.description.toLowerCase().includes(searchLower)
      )
    }

    if (filters.category && filters.category !== 'all') {
      filtered = filtered.filter(product => product.category === filters.category)
    }

    if (filters.minPrice) {
      filtered = filtered.filter(product => product.price >= filters.minPrice)
    }

    if (filters.maxPrice) {
      filtered = filtered.filter(product => product.price <= filters.maxPrice)
    }

    if (filters.sort) {
      switch (filters.sort) {
        case 'price-low':
          filtered.sort((a, b) => a.price - b.price)
          break
        case 'price-high':
          filtered.sort((a, b) => b.price - a.price)
          break
        case 'newest':
          filtered.sort((a, b) => b.id - a.id)
          break
        case 'rating':
          filtered.sort((a, b) => b.rating.rate - a.rating.rate)
          break
      }
    }

    return filtered
  }

  // Getters
  const getProductById = computed(() => (id) => {
    return products.value.find(product => product.id === parseInt(id))
  })

  return {
    products,
    categories,
    loading,
    error,
    fetchProducts,
    fetchCategories,
    fetchProductById,
    fetchProductsByCategory,
    filterProducts,
    getProductById
  }
})
