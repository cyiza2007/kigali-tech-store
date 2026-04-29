<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-rwanda-red text-white shadow-lg">
      <nav class="container mx-auto px-4 py-4 flex justify-between items-center">
        <RouterLink to="/" class="flex items-center space-x-2 hover:underline">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
          <span>Continue Shopping</span>
        </RouterLink>
        <div class="flex space-x-4">
          <RouterLink to="/" class="hover:underline">Home</RouterLink>
          <RouterLink to="/products" class="hover:underline">Products</RouterLink>
          <RouterLink to="/wishlist" class="hover:underline">Wishlist</RouterLink>
          <RouterLink v-if="!auth.isAuthenticated()" to="/login">Login</RouterLink>
          <RouterLink v-else to="/profile">Profile</RouterLink>
        </div>
      </nav>
    </header>

    <div v-if="cart.items.length === 0" class="text-center py-20">
      <div class="mx-auto w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-8">
        <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 7.5A2 2 0 007.4 21h9.2a2 2 0 001.9-1.5L20 13M3 3l1.5 1.5M3 3l1.5-1.5" />
        </svg>
      </div>
      <h2 class="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
      <RouterLink to="/products" class="bg-rwanda-green text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition">
        Start Shopping
      </RouterLink>
    </div>

    <div v-else class="container mx-auto px-4 py-12 max-w-4xl">
      <h1 class="text-4xl font-bold text-rwanda-red mb-8">Shopping Cart</h1>

      <!-- Items -->
      <div class="space-y-6 mb-12">
        <div v-for="item in cart.items" :key="item.id" class="bg-white rounded-xl shadow-lg p-6 flex items-center space-x-6">
          <img :src="item.image" :alt="item.title" class="w-24 h-24 object-cover rounded-lg">
          <div class="flex-1">
            <h3 class="font-bold text-lg mb-1 line-clamp-2">{{ item.title }}</h3>
            <p class="text-rwanda-green font-bold text-xl">${{ item.price }}</p>
          </div>
          <div class="flex items-center space-x-4">
            <div class="flex items-center space-x-2">
              <button @click="cart.updateQty(item.id, item.qty - 1)" 
                      class="w-10 h-10 rounded-lg bg-gray-200 hover:bg-gray-300 flex items-center justify-center">-</button>
              <span class="w-12 text-center font-bold">{{ item.qty }}</span>
              <button @click="cart.updateQty(item.id, item.qty + 1)" 
                      class="w-10 h-10 rounded-lg bg-gray-200 hover:bg-gray-300 flex items-center justify-center">+</button>
            </div>
            <button @click="cart.remove(item.id)" class="text-red-500 hover:text-red-700 font-bold">Remove</button>
          </div>
        </div>
      </div>

      <!-- Summary -->
      <div class="bg-white rounded-xl shadow-lg p-8 sticky top-24">
        <div class="space-y-3 text-lg">
          <div class="flex justify-between font-bold">
            <span>Subtotal ({{ cart.totalItems }} items):</span>
            <span>${{ cart.totalPrice }}</span>
          </div>
          <div class="flex justify-between">
            <span>Shipping:</span>
            <span class="text-green-600">Free</span>
          </div>
          <div class="border-t pt-3 flex justify-between text-2xl font-bold">
            <span>Total:</span>
            <span>${{ cart.totalPrice }}</span>
          </div>
        </div>
        <RouterLink v-if="auth.isAuthenticated()" to="/checkout" 
                    class="w-full block bg-rwanda-green text-white py-4 px-8 rounded-xl text-xl font-bold text-center mt-8 hover:bg-green-700 transition shadow-lg">
          Proceed to Checkout →
        </RouterLink>
        <RouterLink v-else to="/login" class="w-full block text-center py-4 px-8 border border-gray-300 rounded-xl font-bold text-gray-700 mt-4 hover:bg-gray-50 transition">
          Login to Checkout
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { useCartStore } from '../stores/cart.js'
import { useAuthStore } from '../stores/auth.js'

const cart = useCartStore()
const auth = useAuthStore()
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
