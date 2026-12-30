<script setup lang="ts">
import { ref } from 'vue'
import type { Article } from '../types'

const props = defineProps<{
  article: Article
  /** Large full-width card (featured) or small 2-column card. */
  featured?: boolean
  /** Whether this article is saved/bookmarked. */
  saved?: boolean
}>()

// Emits: the card tells the parent "this article was clicked" or
// "save was toggled" — the card does not decide what happens next.
// That keeps the card reusable.
const emit = defineEmits<{
  open: [article: Article]
  'toggle-save': [id: number]
}>()

// If the photo fails to load, the gradient underneath shows instead.
const imageFailed = ref(false)

function formatDate(iso: string): string {
  // German date, like the live page: 18.12.2026
  return new Date(`${iso}T12:00:00`).toLocaleDateString('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}
</script>

<template>
  <article class="group cursor-pointer" @click="emit('open', props.article)">
    <!-- Real photo (Unsplash) with the gradient as a fallback layer
         underneath. Featured cards are taller, like the live page. -->
    <div
      :class="[
        'relative flex items-end overflow-hidden bg-gradient-to-br p-4',
        article.gradient,
        featured ? 'aspect-[16/9]' : 'aspect-[16/10]',
      ]"
      aria-hidden="true"
    >
      <img
        v-if="!imageFailed"
        :src="article.image"
        :alt="''"
        loading="lazy"
        class="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        @error="imageFailed = true"
      />
      <!-- Video badge, like the play icon on the live page's video cards -->
      <span
        v-if="article.isVideo"
        class="absolute left-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-sm text-white"
        aria-hidden="true"
      >
        ▶
      </span>
      <!-- Save / bookmark button — stop the click so it does not open the article -->
      <button
        type="button"
        :aria-pressed="props.saved"
        :aria-label="props.saved ? 'Artikel nicht mehr merken' : 'Artikel merken'"
        class="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full text-base shadow"
        :class="props.saved ? 'bg-lime-300 text-black' : 'bg-white/90 text-neutral-800 hover:bg-white'"
        @click.stop="emit('toggle-save', article.id)"
      >
        {{ props.saved ? '★' : '☆' }}
      </button>
      <span class="relative z-10 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-neutral-800">
        {{ article.category }}
      </span>
    </div>

    <div :class="featured ? 'pt-3' : 'pt-2'">
      <h3
        :class="[
          'font-bold leading-snug text-black group-hover:underline',
          featured ? 'text-xl sm:text-2xl' : 'text-base',
        ]"
      >
        {{ article.title }}
      </h3>
      <p v-if="featured" class="mt-2 text-sm leading-relaxed text-neutral-600">
        {{ article.excerpt }}
      </p>
      <!-- Byline, like the live page: "von Lena | 18.12.2026" -->
      <p class="mt-2 text-xs font-medium text-neutral-500">
        von Lena | {{ formatDate(article.date) }}
        <span v-if="article.isVideo"> · Video</span>
        <span v-else> · {{ article.readMinutes }} Min. Lesezeit</span>
      </p>
    </div>
  </article>
</template>
