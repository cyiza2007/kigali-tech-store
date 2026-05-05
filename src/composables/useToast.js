import { ref } from 'vue'

const toast = ref(null)
const toastMessage = ref('')
const toastType = ref('success')
const toastDuration = ref(3000)

export const useToast = () => {
  const showToast = (message, type = 'success', duration = 3000) => {
    toastMessage.value = message
    toastType.value = type
    toastDuration.value = duration
    toast.value = true

    setTimeout(() => {
      toast.value = false
    }, duration)
  }

  const hideToast = () => {
    toast.value = false
  }

  return {
    toast,
    toastMessage,
    toastType,
    showToast,
    hideToast
  }
}
