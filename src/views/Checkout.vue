<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 class="text-3xl font-bold text-gray-800 mb-8">Checkout</h1>

      <div v-if="cartItems.length === 0" class="text-center py-12">
        <p class="text-gray-500 text-lg">Your cart is empty</p>
        <router-link to="/products" class="inline-block mt-4 bg-rwanda-blue text-white px-6 py-3 rounded-lg font-semibold hover:bg-rwanda-dark transition-colors">
          Continue Shopping
        </router-link>
      </div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Checkout Form -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Shipping Address -->
          <div class="bg-white rounded-lg shadow-md p-6">
            <h2 class="text-xl font-bold text-gray-800 mb-4">Shipping Address</h2>
            <form @submit.prevent="handleSubmit" class="space-y-4">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    v-model="shippingAddress.fullName"
                    type="text"
                    required
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rwanda-blue focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input
                    v-model="shippingAddress.phone"
                    type="tel"
                    required
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rwanda-blue focus:border-transparent"
                    placeholder="+250 788 123 456"
                  />
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input
                  v-model="shippingAddress.address"
                  type="text"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rwanda-blue focus:border-transparent"
                  placeholder="KG 123 St, Kigali"
                />
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <input
                    v-model="shippingAddress.city"
                    type="text"
                    required
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rwanda-blue focus:border-transparent"
                    placeholder="Kigali"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Country</label>
                  <input
                    v-model="shippingAddress.country"
                    type="text"
                    required
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rwanda-blue focus:border-transparent"
                    placeholder="Rwanda"
                  />
                </div>
              </div>
            </form>
          </div>

          <!-- Payment Information -->
          <div class="bg-white rounded-lg shadow-md p-6">
            <h2 class="text-xl font-bold text-gray-800 mb-4">Payment Information</h2>
            
            <!-- Mock Payment Form -->
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                <input
                  v-model="paymentInfo.cardNumber"
                  type="text"
                  required
                  maxlength="19"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rwanda-blue focus:border-transparent"
                  placeholder="4242 4242 4242 4242"
                />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                  <input
                    v-model="paymentInfo.expiry"
                    type="text"
                    required
                    maxlength="5"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rwanda-blue focus:border-transparent"
                    placeholder="MM/YY"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                  <input
                    v-model="paymentInfo.cvv"
                    type="text"
                    required
                    maxlength="3"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rwanda-blue focus:border-transparent"
                    placeholder="123"
                  />
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Cardholder Name</label>
                <input
                  v-model="paymentInfo.cardholderName"
                  type="text"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rwanda-blue focus:border-transparent"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div class="mt-4 p-4 bg-blue-50 rounded-lg">
              <p class="text-sm text-blue-800">
                <strong>Note:</strong> This is a demo payment. No actual charges will be made. Use test card: 4242 4242 4242 4242
              </p>
            </div>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 class="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
            
            <div class="space-y-3 mb-4">
              <div v-for="item in cartItems" :key="item.id" class="flex items-center space-x-3 py-2 border-b">
                <img :src="item.image" :alt="item.title" class="w-12 h-12 object-cover rounded" />
                <div class="flex-1">
                  <p class="text-sm font-medium text-gray-800 line-clamp-1">{{ item.title }}</p>
                  <p class="text-xs text-gray-500">Qty: {{ item.quantity }}</p>
                </div>
                <p class="text-sm font-semibold">${{ (item.price * item.quantity).toFixed(2) }}</p>
              </div>
            </div>

            <div class="space-y-3 border-t pt-4">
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
              @click="handleSubmit"
              :disabled="processing"
              class="w-full mt-6 bg-rwanda-blue text-white py-3 rounded-lg font-semibold hover:bg-rwanda-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span v-if="processing">Processing...</span>
              <span v-else>Place Order</span>
            </button>

            <p v-if="error" class="mt-4 text-red-500 text-sm text-center">{{ error }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useOrdersStore } from '../stores/orders'
import { useAuthStore } from '../stores/auth'
import { mockPayment } from '../services/stripe'
import { useToast } from '../composables/useToast'

const router = useRouter()
const cartStore = useCartStore()
const ordersStore = useOrdersStore()
const authStore = useAuthStore()
const { showToast } = useToast()

const shippingAddress = ref({
  fullName: authStore.userName || '',
  phone: '',
  address: '',
  city: 'Kigali',
  country: 'Rwanda'
})

const paymentInfo = ref({
  cardNumber: '',
  expiry: '',
  cvv: '',
  cardholderName: authStore.userName || ''
})

const processing = ref(false)
const error = ref('')

const cartItems = computed(() => cartStore.items)
const subtotal = computed(() => cartStore.subtotal)
const tax = computed(() => cartStore.tax)
const shippingFee = computed(() => cartStore.shippingFee)
const totalPrice = computed(() => cartStore.totalPrice)

const handleSubmit = async () => {
  processing.value = true
  error.value = ''

  try {
    // Validate form
    if (!shippingAddress.value.fullName || !shippingAddress.value.phone || !shippingAddress.value.address) {
      throw new Error('Please fill in all shipping information')
    }

    if (!paymentInfo.value.cardNumber || !paymentInfo.value.expiry || !paymentInfo.value.cvv) {
      throw new Error('Please fill in all payment information')
    }

    // Process mock payment
    await mockPayment({
      amount: totalPrice.value * 100, // Convert to cents
      currency: 'usd'
    })

    // Save order
    const orderData = {
      items: cartItems.value,
      shippingAddress: shippingAddress.value,
      subtotal: subtotal.value,
      tax: tax.value,
      shippingFee: shippingFee.value,
      total: totalPrice.value,
      user: authStore.user
    }

    const order = ordersStore.saveOrder(orderData)

    // Clear cart
    cartStore.clearCart()

    showToast('Order placed successfully!', 'success')
    router.push(`/profile/orders`)
  } catch (err) {
    error.value = err.message
    showToast(err.message, 'error')
  } finally {
    processing.value = false
  }
}
</script>
