import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])

  function _load() {
    const saved = localStorage.getItem('cart')
    if (saved) items.value = JSON.parse(saved)
  }

  function _save() {
    localStorage.setItem('cart', JSON.stringify(items.value))
  }

  const totalItems = computed(() => items.value.reduce((sum, i) => sum + i.qty, 0))
  const totalPrice = computed(() => 
    items.value.reduce((sum, i) => sum + (i.price * i.qty), 0).toFixed(2)
  )

  function add(product) {
    const item = items.value.find(i => i.id === product.id)
    if (item) {
      item.qty += 1
    } else {
      items.value.push({ ...product, qty: 1 })
    }
    _save()
  }

  function remove(id) {
    items.value = items.value.filter(i => i.id !== id)
    _save()
  }

  function updateQty(id, qty) {
    const item = items.value.find(i => i.id === id)
    if (item) {
      item.qty = qty
      if (item.qty <= 0) remove(id)
      else _save()
    }
  }

  _load()

  return { 
    items, 
    totalItems, 
    totalPrice, 
    add, 
    remove, 
    updateQty 
  }
})
