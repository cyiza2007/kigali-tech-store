import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useWishlistStore = defineStore('wishlist', () => {
  const items = ref([])

  function _load() {
    const saved = localStorage.getItem('wishlist')
    if (saved) items.value = JSON.parse(saved)
  }

  function _save() {
    localStorage.setItem('wishlist', JSON.stringify(items.value))
  }

  const count = computed(() => items.value.length)

  function toggle(product) {
    const exists = items.value.find(i => i.id === product.id)
    if (exists) {
      items.value = items.value.filter(i => i.id !== product.id)
    } else {
      items.value.push(product)
    }
    _save()
  }

  function remove(id) {
    items.value = items.value.filter(i => i.id !== id)
    _save()
  }

  _load()

  return { 
    items, 
    count, 
    toggle, 
    remove 
  }
})
