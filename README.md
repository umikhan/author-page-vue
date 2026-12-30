# Author Page — Vue demo (preview look)

A demo author page built in **Vue 3 + TypeScript + Vite + Tailwind CSS**, built in December 2026 for interview preparation.

**This is a demo project with sample data only.** The layout is *inspired by* the structure of the live wmn.de author page (masthead, centred author hero, featured card, 2-column grid, pagination, related section, footer). The author ("Lena", first name only) and all 39 articles are fictional, written for this demo, with photos from Unsplash (free stock photos, not the live site's photos). No Funke code, no real articles, no real author bio and no brand assets were copied. It was not used at Funke, in production, or for any real publication. It recreates the *kind* of page Umär led at Funke — an author page redesign that made author details and articles clearer and more readable, as one shared solution across brands — rebuilt here from scratch in Vue, with fictional data.

## What changed — now matches the preview version Umär preferred

The earlier localhost version used plain grey gradient cards and no photos. This version matches the brighter preview Umär liked:

- **Lime accent** (`lime-300` / `#bef264`): the ring around the author photo, the active pagination number, the active category chip in the toolbar and in the masthead nav, the "Gefolgt" state of the Follow button and the saved (★) state. The masthead wordmark is `leben.` with a lime dot.
- **Real photos:** every article card, the author photo and the related cards use Unsplash photos (`images.unsplash.com`), chosen to fit the article's category. If a photo fails to load, the gradient underneath shows instead — the page never shows a broken image.
- **Author hero:** real photo in a circle with the lime ring, big bold uppercase **LENA**, role and location, short fictional German bio, Follow toggle, stats line (8 Jahre · 214 Artikel · 12.5k Follower), topic chips — plus a breadcrumb above it (Startseite › Autorinnen › Lena).
- **39 fictional German articles** (was 24), across all 8 categories: Beauty 5, Fashion 5, Food 5, Travel 5, Living 5, Mindfulness 4, Job 5, Family 5. Pagination is 10 per page, so 4 pages (1 2 3 4 ›).
- **Masthead nav filters the feed:** clicking Beauty / Fashion / Travel / … in the top nav (desktop or mobile) filters the articles — it is no longer a dead link. The active nav item is lime-highlighted.
- **Save / bookmark:** every card has a ☆ button (top right of the photo). Clicking it saves the article (★, lime). The toolbar has a "★ Gemerkt (n)" toggle that shows only the saved articles.
- **Four sort orders:** Neueste zuerst, Älteste zuerst, Meistgelesen, Titel A–Z.
- **"So ist diese Seite in Vue gebaut" section** at the bottom of the page: the component map, the core `computed` snippet that builds the feed pattern, and the five interview talking points — so the page explains itself in an interview.
- **Kept from before:** white background, black text, German throughout, the feed rhythm (large full-width featured card, then a 2-column grid, then large again), video cards with a ▶ play badge, the article detail view (click any card to read the full text), the "Mehr aus dem Magazin" related grid, the simple footer, responsive single-column layout on mobile.

## What it does

- **Author hero** — fictional author, photo, bio, role, location, topics, and credibility stats.
- **Article feed** — 39 fictional articles with title, excerpt, category, German date, read time and read count.
- **Filter by category** — in the toolbar and in the masthead nav: Alle / Beauty / Fashion / Travel / Living / Job / Mindfulness / Family / Food.
- **Search** — filters articles by title or excerpt as you type.
- **Sort** — newest, oldest, most read, or title A–Z.
- **Pagination** — 10 per page, 4 pages; filter/search/sort/saved-only reset the feed to page 1 so you never land on an empty page.
- **Follow button** — toggle under the bio; the follower count goes up and down by 1.
- **Save / bookmark** — ☆ on any card; "★ Gemerkt" shows only saved articles.
- **Article detail** — click any article to open the full text in a detail view; close it to go back to the list.
- **Responsive and accessible** — works on phone and desktop, with semantic headings, labelled controls and `aria-pressed` / `aria-live` where it matters. Photos are lazy-loaded.

## How to run it (on Windows, Mac or Linux)

You need Node.js 18 or newer installed.

```bash
cd author-page-vue
npm install
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173

To check the production build:

```bash
npm run build
npm run preview
```

To deploy it free, push this folder to GitHub and import it on Netlify or Vercel — both detect a Vite project, run `npm run build`, and publish the `dist` folder. No backend, no database, no environment variables needed. (The photos load from Unsplash at runtime, so the deployed page needs internet access — same as any site with external images.)

## File map

| File | What it does |
| --- | --- |
| `package.json` | Project setup: Vue 3, Vite, TypeScript, Tailwind CSS v4. |
| `vite.config.ts` | Vite config — Vue plugin + Tailwind plugin. |
| `index.html` | The page shell (German, `lang="de"`); Vue mounts on `<div id="app">`. |
| `src/main.ts` | Entry point — creates the Vue app from `App.vue` and mounts it. |
| `src/style.css` | Tailwind import + clean white/black editorial base styles. |
| `src/types.ts` | TypeScript types: `Article` (now with `image`), `Author` (now with `photo`), `Category`, `RelatedArticle`. One shared shape for the whole app. |
| `src/data/author.ts` | Fictional author data ("Lena") + Unsplash portrait URL. |
| `src/data/articles.ts` | 39 fictional German articles (each with an Unsplash `image` + gradient fallback) + 6 fictional related cards. |
| `src/composables/useAuthorArticles.ts` | The filtering / search / sort / pagination / save logic, using `ref` + `computed` (+ a `watch` that resets to page 1). Holds `savedIds` (a `Set`) and `savedOnly`, with `toggleSave` / `isSaved`. |
| `src/components/Masthead.vue` | Top nav: wordmark with lime dot, category links that filter the feed (emits `select-category`), social initials. |
| `src/components/AuthorHero.vue` | Centred author header, photo with lime ring (initials fallback), breadcrumb, bio, Follow toggle, stats. |
| `src/components/ArticleFeed.vue` | Toolbar (lime category chips, "★ Gemerkt" toggle, search, 4 sort orders) + the featured / 2-column feed pattern + pagination. |
| `src/components/ArticleCard.vue` | One article card (featured or small): real photo with gradient fallback, video badge, save button; emits `open` / `toggle-save`. |
| `src/components/Pagination.vue` | Page numbers with lime-highlighted active page + next arrow; emits `page-change`. |
| `src/components/RelatedGrid.vue` | "Mehr aus dem Magazin" section, with photos. |
| `src/components/HowBuilt.vue` | "So ist diese Seite in Vue gebaut": component map, code snippet, 5 interview talking points. |
| `src/components/SiteFooter.vue` | Wordmark, social initials, Kontakt / Impressum / Datenschutz. |
| `src/components/ArticleDetail.vue` | Full-article detail view (modal-style, with photo), emits `close`. |
| `src/App.vue` | Wires it all together: masthead, hero, feed, related, HowBuilt, footer, open article. |
