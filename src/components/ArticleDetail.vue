<script setup lang="ts">
import { ref } from 'vue'
import type { Article } from '../types'

const props = defineProps<{ article: Article }>()

// The detail view only emits "close" — App.vue owns which article
// is open, so closing is just clearing that state there.
const emit = defineEmits<{ close: [] }>()

// If the photo fails, the gradient underneath shows instead.
const imageFailed = ref(false)

function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('de-DE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
</script>

<template>
  <!-- Simple modal-style detail view. Escape / backdrop click closes it. -->
  <div
    class="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-6"
    role="dialog"
    aria-modal="true"
    :aria-label="article.title"
    @click.self="emit('close')"
  >
    <div class="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-lg bg-white shadow-xl sm:rounded-lg">
      <div :class="['relative flex h-48 items-end overflow-hidden bg-gradient-to-br p-6', article.gradient]" aria-hidden="true">
        <img
          v-if="!imageFailed"
          :src="article.image"
          :alt="''"
          class="absolute inset-0 h-full w-full object-cover"
          @error="imageFailed = true"
        />
        <span
          v-if="article.isVideo"
          class="absolute left-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-sm text-white"
          aria-hidden="true"
        >
          ▶
        </span>
        <span class="relative z-10 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-neutral-800">
          {{ article.category }}
        </span>
      </div>
      <div class="p-6 sm:p-8">
        <h2 class="text-2xl font-bold leading-tight text-black">{{ article.title }}</h2>
        <p class="mt-2 text-sm font-medium text-neutral-500">
          von Lena | {{ formatDate(article.date) }} · {{ article.readMinutes }} Min. Lesezeit ·
          {{ article.reads.toLocaleString('de-DE') }} Leser
        </p>
        <p class="mt-5 text-base font-medium leading-relaxed text-neutral-700">{{ article.excerpt }}</p>
        <p class="mt-4 leading-relaxed text-neutral-700">{{ article.body }}</p>
        <button
          type="button"
          @click="emit('close')"
          class="mt-8 rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800"
        >
          ← Zurück zu allen Artikeln
        </button>
      </div>
    </div>
  </div>
</template>
