import { computed, ref, watch } from 'vue'
import type { Article, Category } from '../types'

export type SortMode = 'newest' | 'oldest' | 'most-read' | 'a-z'

/** Articles per page, like the live author page (10 per page). */
export const PAGE_SIZE = 10

/**
 * useAuthorArticles — the filtering / search / sort / pagination logic
 * for the article feed, kept in a composable so the component stays
 * small and the logic can be tested and reused.
 *
 * Key Vue idea: `ref` holds the mutable state (what the user picked),
 * and `computed` derives the visible list from it. Vue re-runs the
 * computed only when one of its inputs changes, and the template
 * re-renders automatically.
 */
export function useAuthorArticles(allArticles: Article[]) {
  const activeCategory = ref<Category | 'All'>('All')
  const searchQuery = ref('')
  const sortMode = ref<SortMode>('newest')
  const currentPage = ref(1)
  // Saved / bookmarked articles, by id. A Set keeps lookups cheap
  // and toggling simple; `savedOnly` shows just the saved ones.
  const savedIds = ref<Set<number>>(new Set())
  const savedOnly = ref(false)

  function toggleSave(id: number) {
    const next = new Set(savedIds.value)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    savedIds.value = next
  }

  function isSaved(id: number): boolean {
    return savedIds.value.has(id)
  }

  const categories: Array<Category | 'All'> = [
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

  const filteredArticles = computed(() => {
    const query = searchQuery.value.trim().toLowerCase()

    // 1. Filter by category, saved-only, then by search text in title or excerpt.
    const filtered = allArticles.filter((article) => {
      const matchesCategory =
        activeCategory.value === 'All' || article.category === activeCategory.value
      const matchesSaved = !savedOnly.value || savedIds.value.has(article.id)
      const matchesSearch =
        query === '' ||
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query)
      return matchesCategory && matchesSaved && matchesSearch
    })

    // 2. Sort a copy — never sort the original array in place.
    return [...filtered].sort((a, b) => {
      if (sortMode.value === 'most-read') return b.reads - a.reads
      if (sortMode.value === 'oldest') return a.date.localeCompare(b.date)
      if (sortMode.value === 'a-z') return a.title.localeCompare(b.title, 'de-DE')
      return b.date.localeCompare(a.date) // newest first (ISO dates sort as text)
    })
  })

  // Pagination: how many pages the filtered list needs, and which
  // slice belongs on the current page.
  const totalPages = computed(() =>
    Math.max(1, Math.ceil(filteredArticles.value.length / PAGE_SIZE)),
  )

  const pagedArticles = computed(() => {
    const start = (currentPage.value - 1) * PAGE_SIZE
    return filteredArticles.value.slice(start, start + PAGE_SIZE)
  })

  function goToPage(page: number) {
    // Clamp so nobody can go to page 0 or past the last page.
    currentPage.value = Math.min(Math.max(1, page), totalPages.value)
  }

  // Whenever the filter, search, sort or saved-only view changes,
  // the list changes — so go back to page 1 instead of landing on
  // an empty page.
  watch([activeCategory, searchQuery, sortMode, savedOnly], () => {
    currentPage.value = 1
  })

  return {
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
  }
}
