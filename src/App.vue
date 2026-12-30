<script setup lang="ts">
import { computed, ref } from 'vue'
import Masthead from './components/Masthead.vue'
import AuthorHero from './components/AuthorHero.vue'
import ArticleFeed from './components/ArticleFeed.vue'
import RelatedGrid from './components/RelatedGrid.vue'
import SiteFooter from './components/SiteFooter.vue'
import ArticleDetail from './components/ArticleDetail.vue'
import { useAuthorArticles } from './composables/useAuthorArticles'
import { author } from './data/author'
import { articles, relatedArticles } from './data/articles'
import type { Article } from './types'

// The composable owns the feed state (filter, search, sort, page,
// saved) and gives back the derived, visible list — App.vue just
// wires it to the UI.
const {
  activeCategory,
  searchQuery,
  sortMode,
  savedIds,
  savedOnly,
  toggleSave,
  isSaved,
  categories,
  filteredArticles,
  currentPage,
  totalPages,
  pagedArticles,
  goToPage,
} = useAuthorArticles(articles)

const savedCount = computed(() => savedIds.value.size)

// Which article is open in the detail view, if any.
// `ref<Article | null>` — null means "no detail view open".
const openArticle = ref<Article | null>(null)
</script>

<template>
  <div class="min-h-screen bg-white text-neutral-900">
    <Masthead :active-category="activeCategory" @select-category="activeCategory = $event" />

    <main>
      <AuthorHero :author="author" />

      <!-- Centred feed column, about 700–800px, like the live page -->
      <div class="mx-auto max-w-3xl px-4">
        <ArticleFeed
          :articles="pagedArticles"
          :total-count="filteredArticles.length"
          :categories="categories"
          :current-page="currentPage"
          :total-pages="totalPages"
          :saved-count="savedCount"
          :is-saved="isSaved"
          v-model:active-category="activeCategory"
          v-model:search-query="searchQuery"
          v-model:sort-mode="sortMode"
          v-model:saved-only="savedOnly"
          @open="openArticle = $event"
          @page-change="goToPage($event)"
          @toggle-save="toggleSave($event)"
        />

        <RelatedGrid :articles="relatedArticles" />
      </div>
    </main>

    <SiteFooter />

    <!-- Detail view renders only when an article is open (v-if). -->
    <ArticleDetail
      v-if="openArticle"
      :article="openArticle"
      @close="openArticle = null"
    />
  </div>
</template>
