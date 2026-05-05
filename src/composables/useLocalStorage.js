import { ref, watch, onMounted } from 'vue'

export const useLocalStorage = (key, defaultValue = null) => {
  const storedValue = ref(defaultValue)

  onMounted(() => {
    const saved = localStorage.getItem(key)
    if (saved !== null) {
      try {
        storedValue.value = JSON.parse(saved)
      } catch {
        storedValue.value = saved
      }
    }
  })

  watch(storedValue, (newValue) => {
    if (newValue === null || newValue === undefined) {
      localStorage.removeItem(key)
    } else {
      localStorage.setItem(key, JSON.stringify(newValue))
    }
  }, { deep: true })

  return storedValue
}
