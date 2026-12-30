<script setup lang="ts">
import type { Category } from '../types'

// Top masthead, like the live page: small logo left, category nav
// across the top, social links right. Fictional brand name — not the
// real site's logo. Clicking a category filters the feed (emits up
// to App.vue, which owns the filter state) — the nav is not a dead link.
const props = defineProps<{ activeCategory: Category | 'All' }>()
const emit = defineEmits<{ 'select-category': [category: Category | 'All'] }>()

const navItems: Array<Category | 'All'> = [
  'All',
  'Beauty',
  'Fashion',
  'Travel',
  'Living',
  'Job',
  'Mindfulness',
  'Family',
  'Food',
]
const socials = [
  { label: 'Instagram', short: 'IG' },
  { label: 'Facebook', short: 'FB' },
  { label: 'TikTok', short: 'TT' },
]
</script>

<template>
  <header class="border-b border-neutral-200 bg-white">
    <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
      <!-- Fictional masthead wordmark, lime dot -->
      <a
        href="#"
        class="text-2xl font-black lowercase tracking-tight text-black"
        aria-label="leben. — Startseite"
        @click.prevent="emit('select-category', 'All')"
      >
        leben<span class="text-lime-400">.</span>
      </a>

      <!-- Category nav — horizontal on desktop, scrollable on mobile.
           Active category gets the lime highlight. -->
      <nav class="hidden items-center gap-1 lg:flex" aria-label="Kategorien">
        <a
          v-for="item in navItems"
          :key="item"
          href="#"
          :aria-current="props.activeCategory === item ? 'true' : undefined"
          class="rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wide transition-colors"
          :class="
            props.activeCategory === item
              ? 'bg-lime-300 text-black'
              : 'text-neutral-700 hover:bg-lime-100 hover:text-black'
          "
          @click.prevent="emit('select-category', item)"
        >
          {{ item === 'All' ? 'Alle' : item }}
        </a>
      </nav>

      <!-- Social links as plain text initials — no copied brand logos -->
      <ul class="flex items-center gap-2" aria-label="Social Media">
        <li v-for="social in socials" :key="social.label">
          <a
            href="#"
            :aria-label="social.label"
            :title="social.label"
            class="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-300 text-[10px] font-bold text-neutral-700 hover:border-lime-400 hover:text-black"
            @click.prevent
          >
            {{ social.short }}
          </a>
        </li>
      </ul>
    </div>

    <!-- Mobile nav: same categories, horizontally scrollable -->
    <nav class="flex gap-1 overflow-x-auto border-t border-neutral-100 px-4 py-2 lg:hidden" aria-label="Kategorien">
      <a
        v-for="item in navItems"
        :key="item"
        href="#"
        class="shrink-0 rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wide"
        :class="
          props.activeCategory === item
            ? 'bg-lime-300 text-black'
            : 'text-neutral-700 hover:bg-lime-100'
        "
        @click.prevent="emit('select-category', item)"
      >
        {{ item === 'All' ? 'Alle' : item }}
      </a>
    </nav>
  </header>
</template>
