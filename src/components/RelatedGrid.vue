<script setup lang="ts">
import { ref } from 'vue'
import type { RelatedArticle } from '../types'

// "Mehr aus dem Magazin" — the related grid below the pagination,
// like the live page. Static fictional cards; clicking one does
// nothing (they are not part of Lena's feed).
defineProps<{ articles: RelatedArticle[] }>()

// Photos that fail to load fall back to the gradient underneath.
const failedImages = ref<Set<number>>(new Set())
function onImageError(id: number) {
  failedImages.value = new Set([...failedImages.value, id])
}
</script>

<template>
  <section class="mt-14 border-t border-neutral-200 pt-8" aria-labelledby="related-heading">
    <h2 id="related-heading" class="text-xl font-black text-black">Mehr aus dem Magazin</h2>
    <div class="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <article v-for="item in articles" :key="item.id" class="group">
        <div
          :class="['relative flex aspect-[16/10] items-end overflow-hidden bg-gradient-to-br p-3', item.gradient]"
          aria-hidden="true"
        >
          <img
            v-if="!failedImages.has(item.id)"
            :src="item.image"
            :alt="''"
            loading="lazy"
            class="absolute inset-0 h-full w-full object-cover"
            @error="onImageError(item.id)"
          />
          <span class="relative z-10 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-neutral-800">
            {{ item.category }}
          </span>
        </div>
        <h3 class="mt-2 text-sm font-bold leading-snug text-black group-hover:underline">
          {{ item.title }}
        </h3>
        <p class="mt-1 text-xs font-medium text-neutral-500">von {{ item.author }}</p>
      </article>
    </div>
  </section>
</template>
