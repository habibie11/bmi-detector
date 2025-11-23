<template>
  <div class="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md mx-auto">
    <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">BMI Calculator</h2>
    
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div>
        <label for="weight" class="block text-sm font-medium text-gray-700 mb-1">Berat Badan (kg)</label>
        <input
          id="weight"
          v-model.number="weight"
          type="number"
          step="0.1"
          placeholder="Contoh: 65"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          :class="{ 'border-red-500': errors.weight }"
        />
        <p v-if="errors.weight" class="text-red-500 text-xs mt-1">{{ errors.weight }}</p>
      </div>

      <div>
        <label for="height" class="block text-sm font-medium text-gray-700 mb-1">Tinggi Badan (cm)</label>
        <input
          id="height"
          v-model.number="height"
          type="number"
          step="0.1"
          placeholder="Contoh: 170"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          :class="{ 'border-red-500': errors.height }"
        />
        <p v-if="errors.height" class="text-red-500 text-xs mt-1">{{ errors.height }}</p>
      </div>

      <button
        type="submit"
        class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
      >
        Hitung BMI
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const emit = defineEmits(['on-calc'])

const weight = ref('')
const height = ref('')
const errors = reactive({
  weight: '',
  height: ''
})

const validate = () => {
  let isValid = true
  errors.weight = ''
  errors.height = ''

  if (!weight.value) {
    errors.weight = 'Berat badan wajib diisi'
    isValid = false
  } else if (weight.value <= 0 || weight.value > 500) {
    errors.weight = 'Masukkan berat badan yang wajar'
    isValid = false
  }

  if (!height.value) {
    errors.height = 'Tinggi badan wajib diisi'
    isValid = false
  } else if (height.value <= 0 || height.value > 300) {
    errors.height = 'Masukkan tinggi badan yang wajar'
    isValid = false
  }

  return isValid
}

const handleSubmit = () => {
  if (validate()) {
    emit('on-calc', {
      weight: parseFloat(weight.value),
      height: parseFloat(height.value)
    })
  }
}
</script>
