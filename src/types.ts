// Shared TypeScript types. Keeping the data shape in one place means
// every component agrees on what an article looks like — and the
// compiler catches a typo in a field name before the browser does.

export type Category =
  | 'Beauty'
  | 'Fashion'
  | 'Travel'
  | 'Living'
  | 'Job'
  | 'Mindfulness'
  | 'Family'
  | 'Food'

export interface Article {
  id: number
  title: string
  excerpt: string
  body: string
  category: Category
  date: string // ISO date, e.g. '2026-12-18'
  readMinutes: number
  reads: number
  gradient: string // Tailwind gradient classes — fallback if the photo fails to load
  image: string // Unsplash photo URL for the card
  isVideo?: boolean // show a play badge, like the video cards on the live page
}

export interface Author {
  /** First name only, like the live author page hero ("LENA"). */
  name: string
  initials: string
  photo: string // Unsplash portrait URL — initials show if it fails to load
  role: string
  location: string
  bio: string
  yearsWriting: number
  articlesPublished: number
  topics: Category[]
  followers: number
}

/** Short card used in the "Mehr aus dem Magazin" section below the feed. */
export interface RelatedArticle {
  id: number
  title: string
  author: string
  category: Category
  gradient: string
  image: string
}
