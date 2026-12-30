<script setup lang="ts">
// Simple footer, like the live page: wordmark, social links as
// text initials (no copied logos), and the legal links.
const links = ['Kontakt', 'Impressum', 'Datenschutz']
const socials = [
  { label: 'Instagram', short: 'IG' },
  { label: 'Facebook', short: 'FB' },
  { label: 'TikTok', short: 'TT' },
]
</script>

<template>
  <footer class="mt-16 border-t border-neutral-200 bg-white py-10 text-center">
    <p class="text-2xl font-black lowercase tracking-tight text-black">leben<span class="text-lime-400">.</span></p>
    <ul class="mt-4 flex items-center justify-center gap-2" aria-label="Social Media">
      <li v-for="social in socials" :key="social.label">
        <a
          href="#"
          :aria-label="social.label"
          :title="social.label"
          class="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-300 text-[10px] font-bold text-neutral-700 hover:border-black hover:text-black"
          @click.prevent
        >
          {{ social.short }}
        </a>
      </li>
    </ul>
    <nav class="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2" aria-label="Rechtliches">
      <a
        v-for="link in links"
        :key="link"
        href="#"
        class="text-xs font-medium text-neutral-600 hover:text-black"
        @click.prevent
      >
        {{ link }}
      </a>
    </nav>
    <p class="mt-5 text-xs text-neutral-400">
      Demo-Projekt mit fiktiven Inhalten — Vue 3 + TypeScript + Vite + Tailwind CSS.
    </p>
  </footer>
</template>
