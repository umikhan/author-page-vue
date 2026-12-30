<script setup lang="ts">
import { computed } from 'vue'
import ArticleCard from './ArticleCard.vue'
import Pagination from './Pagination.vue'
import type { Article, Category } from '../types'
import type { SortMode } from '../composables/useAuthorArticles'

// All feed state lives in the parent (via the composable) and is
// passed down as props — this component only renders the controls,
// the feed and the pagination, and reports actions back up.
const props = defineProps<{
  articles: Article[] // the current page (already filtered, sorted, paged)
  totalCount: number // how many articles match the filter, across all pages
  categories: Array<Category | 'All'>
  currentPage: number
  totalPages: number
  savedCount: number
  /** Function that tells whether an article id is saved. Passed as a
      plain prop (not a model) — the feed only reads it. */
  isSaved: (id: number) => boolean
}>()

const activeCategory = defineModel<Category | 'All'>('activeCategory', { required: true })
const searchQuery = defineModel<string>('searchQuery', { required: true })
const sortMode = defineModel<SortMode>('sortMode', { required: true })
const savedOnly = defineModel<boolean>('savedOnly', { required: true })

const emit = defineEmits<{
  open: [article: Article]
  'page-change': [page: number]
  'toggle-save': [id: number]
}>()

/**
 * The live page's rhythm, per page of 10: a large full-width card,
 * then a 2-column row of smaller cards, then a large card again,
 * then 2-column rows. Computed from the page's articles so the
 * pattern holds on every page.
 */
type FeedBlock =
  | { kind: 'featured'; article: Article }
  | { kind: 'grid'; articles: Article[] }

const feedBlocks = computed<FeedBlock[]>(() => {
  const list = props.articles
  if (list.length === 0) return []
  const blocks: FeedBlock[] = []
  let i = 0
  while (i < list.length) {
    blocks.push({ kind: 'featured', article: list[i] })
    i += 1
    if (i < list.length) {
      blocks.push({ kind: 'grid', articles: list.slice(i, i + 4) })
      i += 4
    }
  }
  return blocks
})
</script>

<template>
  <section aria-labelledby="articles-heading">
    <h2 id="articles-heading" class="sr-only">Alle Artikel von Lena</h2>

    <!-- Slim toolbar: category filter, search, sort. Styled to fit
         the clean white layout — small pills, no coloured panels. -->
    <div class="flex flex-col gap-3 border-y border-neutral-200 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Nach Kategorie filtern">
        <button
          v-for="category in props.categories"
          :key="category"
          type="button"
          :aria-pressed="activeCategory === category"
          @click="activeCategory = category"
          :class="[
            'rounded-full px-3 py-1.5 text-xs font-bold transition-colors',
            activeCategory === category
              ? 'bg-lime-300 text-black'
              : 'bg-white text-neutral-700 ring-1 ring-neutral-300 hover:bg-lime-100',
          ]"
        >
          {{ category === 'All' ? 'Alle' : category }}
        </button>
        <button
          type="button"
          :aria-pressed="savedOnly"
          @click="savedOnly = !savedOnly"
          :class="[
            'rounded-full px-3 py-1.5 text-xs font-bold transition-colors',
            savedOnly
              ? 'bg-lime-300 text-black'
              : 'bg-white text-neutral-700 ring-1 ring-neutral-300 hover:bg-lime-100',
          ]"
        >
          ★ Gemerkt{{ props.savedCount > 0 ? ` (${props.savedCount})` : '' }}
        </button>
      </div>

      <div class="flex gap-2">
        <label class="sr-only" for="article-search">Artikel suchen</label>
        <input
          id="article-search"
          v-model="searchQuery"
          type="search"
          placeholder="Artikel suchen…"
          class="w-full rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-black focus:outline-none sm:w-52"
        />
        <label class="sr-only" for="article-sort">Artikel sortieren</label>
        <select
          id="article-sort"
          v-model="sortMode"
          class="rounded-full border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-black focus:outline-none"
        >
          <option value="newest">Neueste zuerst</option>
          <option value="oldest">Älteste zuerst</option>
          <option value="most-read">Meistgelesen</option>
          <option value="a-z">Titel A–Z</option>
        </select>
      </div>
    </div>

    <p class="mt-4 text-sm text-neutral-500" aria-live="polite">
      {{ totalCount }} Artikel gefunden
      <span v-if="totalPages > 1">· Seite {{ currentPage }} von {{ totalPages }}</span>
    </p>

    <div v-if="articles.length > 0" class="mt-4 flex flex-col gap-8">
      <template v-for="(block, index) in feedBlocks" :key="index">
        <ArticleCard
          v-if="block.kind === 'featured'"
          :article="block.article"
          :saved="props.isSaved(block.article.id)"
          featured
          @open="emit('open', $event)"
          @toggle-save="emit('toggle-save', $event)"
        />
        <div v-else class="grid gap-6 sm:grid-cols-2">
          <ArticleCard
            v-for="article in block.articles"
            :key="article.id"
            :article="article"
            :saved="props.isSaved(article.id)"
            @open="emit('open', $event)"
            @toggle-save="emit('toggle-save', $event)"
          />
        </div>
      </template>
    </div>
    <p v-else class="mt-4 rounded-lg bg-neutral-100 p-6 text-center text-neutral-600">
      Keine Artikel gefunden. Versuch es mit einem anderen Wort oder einer anderen Kategorie.
    </p>

    <Pagination
      v-if="totalPages > 1"
      :current-page="currentPage"
      :total-pages="totalPages"
      @page-change="emit('page-change', $event)"
    />
  </section>
</template>
