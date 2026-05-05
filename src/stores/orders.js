import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useOrdersStore = defineStore('orders', () => {
  // State
  const orders = ref([])

  // Load from localStorage on init
  const loadOrders = () => {
    const saved = localStorage.getItem('kigali-tech-orders')
    if (saved) {
      orders.value = JSON.parse(saved)
    }
  }

  loadOrders()

  // Actions
  const saveOrder = (orderData) => {
    const newOrder = {
      id: 'ORD-' + Date.now(),
      ...orderData,
      createdAt: new Date().toISOString(),
      status: 'processing'
    }

    orders.value.unshift(newOrder)
    localStorage.setItem('kigali-tech-orders', JSON.stringify(orders.value))
    return newOrder
  }

  const fetchOrders = () => {
    loadOrders()
    return orders.value
  }

  const getOrderById = (id) => {
    return orders.value.find(order => order.id === id)
  }

  const updateOrderStatus = (id, status) => {
    const order = orders.value.find(order => order.id === id)
    if (order) {
      order.status = status
      localStorage.setItem('kigali-tech-orders', JSON.stringify(orders.value))
    }
  }

  return {
    orders,
    saveOrder,
    fetchOrders,
    getOrderById,
    updateOrderStatus
  }
})
