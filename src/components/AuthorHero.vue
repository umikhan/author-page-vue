<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Author } from '../types'

// Props: data comes down from the parent (App.vue). The hero never
// changes the author — it only displays what it is given.
const props = defineProps<{ author: Author }>()

// Local state: whether the reader is following this author.
const isFollowing = ref(false)

// If the photo fails to load, fall back to the initials circle.
const photoFailed = ref(false)

// Derived state: follower count goes up by 1 while following.
const followerCount = computed(() =>
  isFollowing.value ? props.author.followers + 1 : props.author.followers,
)

function toggleFollow() {
  isFollowing.value = !isFollowing.value
}

function formatCount(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n)
}
</script>

<template>
  <!-- Centred hero, like the live page: round photo left, big
       uppercase first name next to it, bio underneath.
       Breadcrumb above it, like the preview version. -->
  <header class="mx-auto max-w-3xl px-4 pb-10 pt-6 text-center sm:pt-8">
    <p class="text-xs font-medium text-neutral-400">
      Startseite <span aria-hidden="true">›</span> Autorinnen <span aria-hidden="true">›</span>
      <span class="font-bold text-neutral-700">{{ author.name }}</span>
    </p>

    <div class="mt-6 flex flex-col items-center gap-5 sm:flex-row sm:justify-center sm:gap-6 sm:text-left">
      <!-- Author photo with the lime ring (preview look). If the
           photo fails, the initials circle shows instead. -->
      <div class="relative h-24 w-24 shrink-0">
        <img
          v-if="!photoFailed"
          :src="author.photo"
          :alt="`Foto von ${author.name}`"
          class="h-24 w-24 rounded-full object-cover ring-4 ring-lime-300"
          loading="lazy"
          @error="photoFailed = true"
        />
        <div
          v-else
          class="flex h-24 w-24 items-center justify-center rounded-full bg-neutral-200 text-3xl font-bold text-neutral-700 ring-4 ring-lime-300"
          aria-hidden="true"
        >
          {{ author.initials }}
        </div>
      </div>
      <div>
        <h1 class="text-4xl font-black uppercase tracking-tight text-black sm:text-5xl">
          {{ author.name }}
        </h1>
        <p class="mt-1 text-sm font-semibold text-neutral-600">{{ author.role }} · {{ author.location }}</p>
      </div>
    </div>

    <p class="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-neutral-700 sm:text-base">
      {{ author.bio }}
    </p>

    <!-- Follow toggle + credibility stats -->
    <div class="mt-6 flex flex-col items-center gap-4">
      <button
        type="button"
        :aria-pressed="isFollowing"
        @click="toggleFollow"
        class="rounded-full border px-5 py-2 text-sm font-semibold transition-colors"
        :class="isFollowing
          ? 'border-lime-400 bg-lime-300 text-black'
          : 'border-black bg-black text-white hover:bg-neutral-800'"
      >
        {{ isFollowing ? '✓ Gefolgt' : '+ Folgen' }}
      </button>
      <p class="text-xs text-neutral-500" aria-live="polite">
        {{ author.yearsWriting }} Jahre dabei · {{ author.articlesPublished }} Artikel ·
        {{ formatCount(followerCount) }} Follower
      </p>
      <ul class="flex flex-wrap justify-center gap-2" aria-label="Themen">
        <li
          v-for="topic in author.topics"
          :key="topic"
          class="rounded-full border border-neutral-300 px-3 py-1 text-xs font-medium text-neutral-700"
        >
          {{ topic }}
        </li>
      </ul>
    </div>
  </header>
</template>
