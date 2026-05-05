import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useCartStore = defineStore('cart', () => {
  // State
  const items = ref([])

  // Load from localStorage on init
  const loadCart = () => {
    const saved = localStorage.getItem('kigali-tech-cart')
    if (saved) {
      items.value = JSON.parse(saved)
    }
  }

  loadCart()

  // Actions
  const addToCart = (product, quantity = 1) => {
    const existingItem = items.value.find(item => item.id === product.id)
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      items.value.push({ ...product, quantity })
    }
    saveCart()
  }

  const removeFromCart = (id) => {
    items.value = items.value.filter(item => item.id !== id)
    saveCart()
  }

  const increaseQty = (id) => {
    const item = items.value.find(item => item.id === id)
    if (item) {
      item.quantity++
      saveCart()
    }
  }

  const decreaseQty = (id) => {
    const item = items.value.find(item => item.id === id)
    if (item && item.quantity > 1) {
      item.quantity--
      saveCart()
    }
  }

  const updateQuantity = (id, quantity) => {
    const item = items.value.find(item => item.id === id)
    if (item && quantity > 0) {
      item.quantity = quantity
      saveCart()
    }
  }

  const clearCart = () => {
    items.value = []
    saveCart()
  }

  const saveCart = () => {
    localStorage.setItem('kigali-tech-cart', JSON.stringify(items.value))
  }

  // Watch for changes and persist to localStorage
  watch(items, () => {
    saveCart()
  }, { deep: true })

  // Getters
  const subtotal = computed(() => {
    return items.value.reduce((total, item) => total + (item.price * item.quantity), 0)
  })

  const tax = computed(() => {
    return subtotal.value * 0.18 // 18% tax
  })

  const shippingFee = computed(() => {
    return items.value.length > 0 ? 2000 : 0 // Fixed shipping fee in RWF
  })

  const totalPrice = computed(() => {
    return subtotal.value + tax.value + shippingFee.value
  })

  const cartCount = computed(() => {
    return items.value.reduce((count, item) => count + item.quantity, 0)
  })

  return {
    items,
    subtotal,
    tax,
    shippingFee,
    totalPrice,
    cartCount,
    addToCart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    updateQuantity,
    clearCart
  }
})
