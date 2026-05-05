<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 class="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>

      <div v-if="cartItems.length === 0" class="text-center py-12">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-24 w-24 mx-auto text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <p class="text-gray-500 text-lg mb-4">Your cart is empty</p>
        <router-link to="/products" class="inline-block bg-rwanda-blue text-white px-6 py-3 rounded-lg font-semibold hover:bg-rwanda-dark transition-colors">
          Continue Shopping
        </router-link>
      </div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Cart Items -->
        <div class="lg:col-span-2 space-y-4">
          <CartItem 
            v-for="item in cartItems" 
            :key="item.id" 
            :item="item" 
          />
        </div>

        <!-- Order Summary -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 class="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
            
            <div class="space-y-3 mb-6">
              <div class="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${{ subtotal.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between text-gray-600">
                <span>Tax (18%)</span>
                <span>${{ tax.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>${{ shippingFee.toFixed(2) }}</span>
              </div>
              <div class="border-t pt-3 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span class="text-rwanda-blue">${{ totalPrice.toFixed(2) }}</span>
              </div>
            </div>

            <button 
              @click="proceedToCheckout"
              class="w-full bg-rwanda-blue text-white py-3 rounded-lg font-semibold hover:bg-rwanda-dark transition-colors"
            >
              Proceed to Checkout
            </button>

            <router-link 
              to="/products"
              class="block w-full text-center mt-4 text-rwanda-blue hover:text-rwanda-dark font-medium"
            >
              Continue Shopping
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useAuthStore } from '../stores/auth'
import CartItem from '../components/cart/CartItem.vue'

const router = useRouter()
const cartStore = useCartStore()
const authStore = useAuthStore()

const cartItems = computed(() => cartStore.items)
const subtotal = computed(() => cartStore.subtotal)
const tax = computed(() => cartStore.tax)
const shippingFee = computed(() => cartStore.shippingFee)
const totalPrice = computed(() => cartStore.totalPrice)

const proceedToCheckout = () => {
  if (!authStore.isAuthenticated) {
    router.push('/login?redirect=/checkout')
  } else {
    router.push('/checkout')
  }
}
</script>
