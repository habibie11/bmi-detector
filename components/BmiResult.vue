<template>
  <div class="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md mx-auto animate-fade-in">
    <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">Hasil Perhitungan</h2>

    <div class="text-center mb-8">
      <p class="text-gray-500 text-sm uppercase tracking-wide mb-2">BMI Anda</p>
      <div class="text-5xl font-extrabold text-gray-900 mb-4">{{ bmi }}</div>
      <div 
        class="inline-block px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider"
        :class="[category.bg, category.color]"
      >
        {{ category.label }}
      </div>
    </div>

    <div class="bg-gray-50 rounded-xl p-4 mb-6 border border-gray-100">
      <p class="text-gray-600 text-sm mb-1 text-center">Berat Badan Ideal Anda</p>
      <p class="text-xl font-bold text-gray-800 text-center">
        {{ idealWeight.min }} - {{ idealWeight.max }} kg
      </p>
    </div>

    <div class="bg-blue-50 p-4 rounded-xl mb-6 border border-blue-100">
      <div class="flex items-start gap-3">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
        </svg>
        <p class="text-xs text-blue-700 leading-relaxed">
          <strong>Catatan:</strong> BMI adalah indikator umum dan bukan diagnosis medis. Konsultasikan dengan ahli gizi atau dokter untuk analisis kesehatan yang lebih akurat.
        </p>
      </div>
    </div>

    <div class="flex gap-3 print:hidden mb-6">
      <button
        @click="$emit('on-reset')"
        class="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 rounded-lg transition-colors duration-200"
      >
        Hitung Ulang
      </button>
      <button
        @click="handlePrint"
        class="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
        </svg>
        Cetak / PDF
      </button>
    </div>

    <div class="border-t pt-6 print:hidden">
      <p class="text-center text-gray-500 text-sm mb-4">Bagikan aplikasi ini ke temanmu!</p>
      
      <!-- Native Share (Mobile) -->
      <button
        v-if="canNativeShare"
        @click="handleNativeShare"
        class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition-colors duration-200 shadow-md flex items-center justify-center gap-2 mb-3"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
        </svg>
        Bagikan Aplikasi
      </button>

      <!-- Fallback Share Buttons (Desktop) -->
      <div v-else class="grid grid-cols-3 gap-3">
        <a
          :href="whatsappLink"
          target="_blank"
          class="flex flex-col items-center justify-center p-3 rounded-lg bg-green-50 hover:bg-green-100 text-green-700 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mb-1" fill="currentColor" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
          </svg>
          <span class="text-xs font-medium">WhatsApp</span>
        </a>

        <a
          :href="facebookLink"
          target="_blank"
          class="flex flex-col items-center justify-center p-3 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mb-1" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
          </svg>
          <span class="text-xs font-medium">Facebook</span>
        </a>

        <button
          @click="copyLink"
          class="flex flex-col items-center justify-center p-3 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors relative"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          <span class="text-xs font-medium">Salin Link</span>
          
          <div v-if="showCopiedToast" class="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs py-1 px-2 rounded shadow-lg whitespace-nowrap animate-fade-in">
            Link Disalin!
          </div>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

defineProps({
  bmi: {
    type: Number,
    required: true
  },
  category: {
    type: Object,
    required: true
  },
  idealWeight: {
    type: Object,
    required: true
  }
})

defineEmits(['on-reset'])

const canNativeShare = ref(false)
const showCopiedToast = ref(false)
const shareUrl = ref('')
const shareText = "Cek berat badan idealmu sekarang! Saya sudah menghitung BMI saya di sini:"

onMounted(() => {
  canNativeShare.value = !!navigator.share
  shareUrl.value = window.location.href
})

const handlePrint = () => {
  window.print()
}

const handleNativeShare = async () => {
  try {
    await navigator.share({
      title: 'BMI Calculator',
      text: shareText,
      url: shareUrl.value
    })
  } catch (err) {
    console.error('Error sharing:', err)
  }
}

const whatsappLink = computed(() => {
  const text = encodeURIComponent(`${shareText} ${shareUrl.value}`)
  return `https://wa.me/?text=${text}`
})

const facebookLink = computed(() => {
  return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl.value)}`
})

const copyLink = async () => {
  try {
    await navigator.clipboard.writeText(`${shareText} ${shareUrl.value}`)
    showCopiedToast.value = true
    setTimeout(() => {
      showCopiedToast.value = false
    }, 2000)
  } catch (err) {
    console.error('Failed to copy:', err)
  }
}
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media print {
  .print\:hidden {
    display: none !important;
  }
  
  /* Ensure the card looks good on paper */
  .bg-white {
    box-shadow: none !important;
    border: 1px solid #ddd;
  }
}
</style>
