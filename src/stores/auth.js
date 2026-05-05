import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref(null)
  const token = ref(null)

  // Load from localStorage on init
  const loadAuth = () => {
    const savedUser = localStorage.getItem('kigali-tech-user')
    const savedToken = localStorage.getItem('kigali-tech-token')
    if (savedUser) {
      user.value = JSON.parse(savedUser)
    }
    if (savedToken) {
      token.value = savedToken
    }
  }

  loadAuth()

  // Actions
  const register = (userData) => {
    // Get existing users from localStorage
    const users = JSON.parse(localStorage.getItem('kigali-tech-users') || '[]')
    
    // Check if user already exists
    if (users.some(u => u.email === userData.email)) {
      throw new Error('User with this email already exists')
    }

    // Create new user
    const newUser = {
      id: Date.now(),
      ...userData,
      createdAt: new Date().toISOString()
    }

    users.push(newUser)
    localStorage.setItem('kigali-tech-users', JSON.stringify(users))

    // Auto login after registration
    user.value = newUser
    token.value = generateFakeToken()
    localStorage.setItem('kigali-tech-user', JSON.stringify(newUser))
    localStorage.setItem('kigali-tech-token', token.value)

    return newUser
  }

  const login = (credentials) => {
    const users = JSON.parse(localStorage.getItem('kigali-tech-users') || '[]')
    const foundUser = users.find(
      u => u.email === credentials.email && u.password === credentials.password
    )

    if (!foundUser) {
      throw new Error('Invalid email or password')
    }

    user.value = foundUser
    token.value = generateFakeToken()
    localStorage.setItem('kigali-tech-user', JSON.stringify(foundUser))
    localStorage.setItem('kigali-tech-token', token.value)

    return foundUser
  }

  const logout = () => {
    user.value = null
    token.value = null
    localStorage.removeItem('kigali-tech-user')
    localStorage.removeItem('kigali-tech-token')
  }

  const generateFakeToken = () => {
    return 'fake-jwt-token-' + Math.random().toString(36).substr(2) + Date.now()
  }

  // Getters
  const isAuthenticated = computed(() => {
    return !!token.value && !!user.value
  })

  const userName = computed(() => {
    return user.value ? user.value.name : ''
  })

  const userEmail = computed(() => {
    return user.value ? user.value.email : ''
  })

  return {
    user,
    token,
    isAuthenticated,
    userName,
    userEmail,
    register,
    login,
    logout
  }
})
