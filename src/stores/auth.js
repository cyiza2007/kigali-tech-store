import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)

  function _load() {
    const saved = localStorage.getItem('user')
    if (saved) user.value = JSON.parse(saved)
  }

  function login(email, password) {
    // Mock auth
    user.value = { id: 1, email, name: email.split('@')[0] }
    localStorage.setItem('user', JSON.stringify(user.value))
  }

  function logout() {
    user.value = null
    localStorage.removeItem('user')
  }

  function isAuthenticated() {
    return !!user.value
  }

  _load()

  return { 
    user, 
    login, 
    logout, 
    isAuthenticated 
  }
})
