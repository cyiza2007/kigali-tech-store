import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useWishlistStore = defineStore('wishlist', () => {
  // State
  const wishlistItems = ref([])

  // Load from localStorage on init
  const loadWishlist = () => {
    const saved = localStorage.getItem('kigali-tech-wishlist')
    if (saved) {
      wishlistItems.value = JSON.parse(saved)
    }
  }

  loadWishlist()

  // Actions
  const toggleWishlist = (product) => {
    const index = wishlistItems.value.findIndex(item => item.id === product.id)
    if (index > -1) {
      wishlistItems.value.splice(index, 1)
    } else {
      wishlistItems.value.push(product)
    }
    saveWishlist()
  }

  const removeWishlist = (id) => {
    wishlistItems.value = wishlistItems.value.filter(item => item.id !== id)
    saveWishlist()
  }

  const clearWishlist = () => {
    wishlistItems.value = []
    saveWishlist()
  }

  const isInWishlist = (id) => {
    return wishlistItems.value.some(item => item.id === id)
  }

  const saveWishlist = () => {
    localStorage.setItem('kigali-tech-wishlist', JSON.stringify(wishlistItems.value))
  }

  // Watch for changes and persist to localStorage
  watch(wishlistItems, () => {
    saveWishlist()
  }, { deep: true })

  // Getters
  const wishlistCount = computed(() => {
    return wishlistItems.value.length
  })

  return {
    wishlistItems,
    wishlistCount,
    toggleWishlist,
    removeWishlist,
    clearWishlist,
    isInWishlist
  }
})
