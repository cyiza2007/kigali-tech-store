<template>
  <div v-if="!auth.isAuthenticated()" class="min-h-screen flex items-center justify-center">
    <div class="text-center p-8">
      <h2 class="text-2xl font-bold mb-4">Please log in to checkout</h2>
      <RouterLink to="/login?redirect=/checkout" class="bg-rwanda-red text-white px-6 py-3 rounded-xl font-bold hover:bg-red-700">
        Go to Login
      </RouterLink>
    </div>
  </div>

  <div v-else class="min-h-screen bg-gray-50">
    <header class="bg-rwanda-red text-white shadow-lg">
      <nav class="container mx-auto px-4 py-4">
        <div class="flex justify-between items-center">
          <RouterLink to="/cart" class="flex items-center space-x-2 hover:underline">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back to Cart</span>
          </RouterLink>
          <span class="font-bold">Secure Checkout</span>
        </div>
      </nav>
    </header>

    <div class="container mx-auto px-4 py-12 max-w-6xl grid lg:grid-cols-2 gap-12">
      <!-- Billing Info -->
      <div class="space-y-6">
        <h2 class="text-2xl font-bold text-gray-900">Billing Information</h2>
        <form @submit.prevent="updateBilling" class="space-y-4 bg-white p-8 rounded-xl shadow-lg">
          <div>
            <label class="block text-sm font-medium mb-2">Full Name</label>
            <input v-model="billing.name" type="text" required 
                   class="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-rwanda-red">
          </div>
          <div>
            <label class="block text-sm font-medium mb-2">Email</label>
            <input v-model="billing.email" type="email" required 
                   class="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-rwanda-red">
          </div>
          <div class="grid md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium mb-2">Address</label>
              <input v-model="billing.address" type="text" required 
                     class="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-rwanda-red">
            </div>
            <div>
              <label class="block text-sm font-medium mb-2">City</label>
              <input v-model="billing.city" type="text" required 
                     class="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-rwanda-red">
            </div>
          </div>
          <div class="grid md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium mb-2">Country</label>
              <select v-model="billing.country" class="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-rwanda-red">
                <option>Rwanda</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium mb-2">Postal Code</label>
              <input v-model="billing.zip" type="text" required 
                     class="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-rwanda-red">
            </div>
          </div>
        </form>
      </div>

      <!-- Order Summary & Payment -->
      <div class="space-y-6">
        <div class="bg-white p-8 rounded-xl shadow-lg">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>
          <div v-for="item in cart.items" :key="item.id" class="flex items-center py-4 border-b last:border-b-0">
            <img :src="item.image" class="w-16 h-16 object-cover rounded-lg mr-4">
            <div class="flex-1">
              <h4 class="font-semibold">{{ item.title }}</h4>
              <p class="text-sm text-gray-600">Qty: {{ item.qty }}</p>
            </div>
            <div class="text-lg font-bold">${{ (item.price * item.qty).toFixed(2) }}</div>
          </div>
          <div class="pt-6 space-y-2">
            <div class="flex justify-between font-bold text-lg">
              <span>Total: ${{ cart.totalPrice }}</span>
              <span>USD</span>
            </div>
          </div>
        </div>

        <!-- Stripe Payment (Mock UI) -->
        <div class="bg-white p-8 rounded-xl shadow-lg">
          <h3 class="text-xl font-bold mb-6">Payment Information</h3>
          <div id="stripe-card" class="space-y-4">
            <div>
              <label class="block text-sm font-medium mb-2">Card Number</label>
              <div class="border border-gray-300 rounded-xl p-4 bg-gray-50">
                <span>**** **** **** 4242</span>
              </div>
            </div>
            <div class="grid md:grid-cols-3 gap-4">
              <div>
                <label class="block text-sm font-medium mb-2">Expiry</label>
                <input v-model="card.expiry" placeholder="MM/YY" 
                       class="w-full px-4 py-3 border rounded-xl">
              </div>
              <div>
                <label class="block text-sm font-medium mb-2">CVC</label>
                <input v-model="card.cvc" type="password" placeholder="123" 
                       class="w-full px-4 py-3 border rounded-xl">
              </div>
              <div>
                <label class="block text-sm font-medium mb-2">ZIP</label>
                <input v-model="card.zip" type="text" 
                       class="w-full px-4 py-3 border rounded-xl">
              </div>
            </div>
          </div>
          <button @click="processPayment" 
                  :disabled="processing"
                  class="w-full bg-rwanda-green text-white py-4 px-6 rounded-xl font-bold text-xl mt-8 hover:bg-green-700 transition shadow-lg flex items-center justify-center space-x-2"
                  :class="{ 'opacity-50 cursor-not-allowed': processing }">
            <span v-if="processing" class="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
            <span>{{ processing ? 'Processing...' : 'Complete Order' }}</span>
          </button>
        </div>

        <div v-if="paymentError" class="bg-red-50 border border-red-200 text-red-800 p-4 rounded-xl">
          {{ paymentError }}
        </div>
        <div v-if="paymentSuccess" class="bg-green-50 border border-green-200 text-green-800 p-4 rounded-xl">
          {{ paymentSuccess }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart.js'
import { useAuthStore } from '../stores/auth.js'

const cart = useCartStore()
const auth = useAuthStore()
const router = useRouter()

const billing = ref({
  name: '',
  email: '',
  address: '',
  city: '',
  country: 'Rwanda',
  zip: ''
})

const card = ref({
  expiry: '',
  cvc: '',
  zip: ''
})

const processing = ref(false)
const paymentError = ref('')
const paymentSuccess = ref('')

function updateBilling() {
  // Mock save billing info
  console.log('Billing updated', billing.value)
}

async function processPayment() {
  processing.value = true
  paymentError.value = ''
  paymentSuccess.value = ''

  try {
    // Mock Stripe payment
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Save order mock
    localStorage.setItem('lastOrder', JSON.stringify({
      ...billing.value,
      items: cart.items,
      total: cart.totalPrice,
      date: new Date().toISOString()
    }))

    // Clear cart
    cart.items = []

    paymentSuccess.value = 'Payment successful! Order confirmed.'
    
    setTimeout(() => {
      router.push('/profile')
    }, 2000)

  } catch (error) {
    paymentError.value = 'Payment failed. Please try again.'
  } finally {
    processing.value = false
  }
}
</script>
