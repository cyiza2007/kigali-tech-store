<template>
  <footer class="bg-rwanda-dark text-white mt-auto">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Company Info -->
        <div>
          <div class="flex items-center space-x-2 mb-4">
            <div class="w-10 h-10 bg-rwanda-yellow rounded-full flex items-center justify-center">
              <span class="text-rwanda-blue font-bold text-lg">K</span>
            </div>
            <span class="font-bold text-xl">Kigali Tech Store</span>
          </div>
          <p class="text-gray-300 text-sm">
            Your trusted electronics store in Kigali, Rwanda. Quality products at affordable prices.
          </p>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="font-semibold text-lg mb-4 text-rwanda-yellow">Quick Links</h3>
          <ul class="space-y-2 text-sm">
            <li><router-link to="/" class="text-gray-300 hover:text-white transition-colors">Home</router-link></li>
            <li><router-link to="/products" class="text-gray-300 hover:text-white transition-colors">Products</router-link></li>
            <li><router-link to="/cart" class="text-gray-300 hover:text-white transition-colors">Cart</router-link></li>
            <li><router-link to="/wishlist" class="text-gray-300 hover:text-white transition-colors">Wishlist</router-link></li>
          </ul>
        </div>

        <!-- Categories -->
        <div>
          <h3 class="font-semibold text-lg mb-4 text-rwanda-yellow">Categories</h3>
          <ul class="space-y-2 text-sm">
            <li><router-link to="/products/category/electronics" class="text-gray-300 hover:text-white transition-colors">Electronics</router-link></li>
            <li><router-link to="/products/category/jewelery" class="text-gray-300 hover:text-white transition-colors">Jewelry</router-link></li>
            <li><router-link to="/products/category/men's clothing" class="text-gray-300 hover:text-white transition-colors">Men's Fashion</router-link></li>
            <li><router-link to="/products/category/women's clothing" class="text-gray-300 hover:text-white transition-colors">Women's Fashion</router-link></li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="font-semibold text-lg mb-4 text-rwanda-yellow">Contact Us</h3>
          <ul class="space-y-2 text-sm text-gray-300">
            <li class="flex items-center space-x-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Kigali, Rwanda</span>
            </li>
            <li class="flex items-center space-x-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>info@kigalitechstore.rw</span>
            </li>
            <li class="flex items-center space-x-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>+250 788 123 456</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="border-t border-rwanda-blue mt-8 pt-8 text-center text-sm text-gray-400">
        <p>&copy; {{ currentYear }} Kigali Tech Store. All rights reserved.</p>
        <p class="mt-2">Made with ❤️ in Rwanda</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'

const currentYear = computed(() => new Date().getFullYear())
</script>
