import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../services/api.js'

export const useProductsStore = defineStore('products', () => {
  const products = ref([])
  const loading = ref(false)
  const error = ref(null)

  async function fetchProducts() {
    try {
      loading.value = true
      error.value = null
      const { data } = await api.get('/products')
      products.value = data
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  async function fetchProduct(id) {
    try {
      loading.value = true
      const { data } = await api.get(`/products/${id}`)
      return data
    } catch (err) {
      error.value = err.message
      throw err
    } finally {
      loading.value = false
    }
  }

  return { 
    products, 
    loading, 
    error, 
    fetchProducts, 
    fetchProduct 
  }
})
