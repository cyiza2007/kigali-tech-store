import { loadStripe } from '@stripe/stripe-js'

const STRIPE_PUBLIC_KEY = import.meta.env.VITE_STRIPE_PUBLIC_KEY || 'pk_test_51TTewKHcYoXMOk3WWlXn8O4FzsgqFCjW4Xefme2qMQE1EWa6dGCOo6npE4NX41T4uXm5PHLM59Am27NhAwXVwKra00UUjgi8o6'

let stripe = null

export const initializeStripe = async () => {
  if (!stripe) {
    stripe = await loadStripe(STRIPE_PUBLIC_KEY)
  }
  return stripe
}

export const createPaymentIntent = async (amount, currency = 'usd') => {
  // Since we don't have a backend, we'll simulate the payment intent
  // In a real app, this would call your backend API
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: 'pi_' + Math.random().toString(36).substr(2, 20),
        amount: amount,
        currency: currency,
        clientSecret: 'pi_' + Math.random().toString(36).substr(2, 20) + '_secret_' + Math.random().toString(36).substr(2, 20)
      })
    }, 1000)
  })
}

export const confirmCardPayment = async (stripeInstance, clientSecret, cardElement, billingDetails) => {
  try {
    const { error, paymentIntent } = await stripeInstance.confirmCardPayment(clientSecret, {
      payment_method: {
        card: cardElement,
        billing_details: billingDetails
      }
    })

    if (error) {
      throw error
    }

    return paymentIntent
  } catch (error) {
    console.error('Payment confirmation error:', error)
    throw error
  }
}

// Mock payment function for demo purposes (when no backend is available)
export const mockPayment = async (paymentDetails) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate 95% success rate
      if (Math.random() > 0.05) {
        resolve({
          id: 'pay_' + Math.random().toString(36).substr(2, 20),
          status: 'succeeded',
          amount: paymentDetails.amount
        })
      } else {
        reject(new Error('Payment failed. Please try again.'))
      }
    }, 2000)
  })
}

export default {
  initializeStripe,
  createPaymentIntent,
  confirmCardPayment,
  mockPayment
}
