<script setup lang="ts">
import { computed } from 'vue'

// Props down: which page is active and how many there are.
// Emits up: the user picked a page — App.vue owns the page state.
const props = defineProps<{
  currentPage: number
  totalPages: number
}>()

const emit = defineEmits<{ 'page-change': [page: number] }>()

/**
 * Page numbers to show, like the live page: 1 2 3 … 10 ›
 * With few pages, show them all. With many, show the first three,
 * an ellipsis, and the last page.
 */
const pages = computed(() => {
  const total = props.totalPages
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1)
  return [1, 2, 3, -1, total] // -1 renders as "…"
})

function go(page: number) {
  if (page >= 1 && page <= props.totalPages && page !== props.currentPage) {
    emit('page-change', page)
  }
}
</script>

<template>
  <nav class="mt-10 flex items-center justify-center gap-1" aria-label="Seiten">
    <button
      v-for="page in pages"
      :key="page"
      type="button"
      :disabled="page === -1"
      :aria-current="page === currentPage ? 'page' : undefined"
      @click="go(page)"
      :class="[
        'min-w-8 px-2 py-1.5 text-sm font-bold',
        page === -1 ? 'cursor-default text-neutral-400' : '',
        page === currentPage
          ? 'bg-lime-300 text-black'
          : page !== -1
            ? 'bg-neutral-100 text-neutral-800 hover:bg-lime-100'
            : '',
      ]"
    >
      {{ page === -1 ? '…' : page }}
    </button>
    <button
      type="button"
      :disabled="currentPage === totalPages"
      aria-label="Nächste Seite"
      @click="go(currentPage + 1)"
      class="min-w-8 px-2 py-1.5 text-sm font-bold bg-neutral-100 text-neutral-800 hover:bg-lime-100 disabled:opacity-40"
    >
      ›
    </button>
  </nav>
</template>
