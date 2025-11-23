<template>
  <div class="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
    <div class="w-full max-w-md mb-8 text-center">
      <h1 class="text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">BMI Calculator</h1>
      <p class="text-gray-600">Cek kesehatan tubuhmu dengan mudah</p>
    </div>

    <transition name="fade" mode="out-in">
      <BmiForm v-if="!showResult" @on-calc="handleCalc" />
      <BmiResult
        v-else
        :bmi="bmi"
        :category="category"
        :ideal-weight="idealWeight"
        @on-reset="handleReset"
      />
    </transition>

    <footer class="mt-12 text-center text-gray-400 text-sm">
      <p>&copy; {{ new Date().getFullYear() }} BMI Calculator. Stay Healthy!</p>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useBmi } from '~/composables/useBmi'

const { calculateBmi, getCategory, calculateIdealWeight } = useBmi()

const showResult = ref(false)
const bmi = ref(0)
const category = ref({})
const idealWeight = ref({})

const handleCalc = ({ weight, height }) => {
  bmi.value = calculateBmi(weight, height)
  category.value = getCategory(bmi.value)
  idealWeight.value = calculateIdealWeight(height)
  showResult.value = true
}

const handleReset = () => {
  showResult.value = false
  bmi.value = 0
  category.value = {}
  idealWeight.value = {}
}
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
