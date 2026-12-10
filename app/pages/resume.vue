<template>
  <UContainer class="max-w-5xl space-y-5 py-8 sm:py-12">
    <header class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold text-highlighted sm:text-4xl">Résumé</h1>
        <p class="mt-1 text-sm text-muted">Allison Coleman · Backend Software Engineer</p>
      </div>
      <div class="flex flex-wrap gap-3">
        <a
          :href="pdf"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-lg border border-default px-3 py-2 text-sm font-medium text-highlighted hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Open PDF
          <UIcon name="i-lucide-external-link" class="size-4" aria-hidden="true" />
        </a>
        <a
          :href="pdf"
          download
          class="inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-inverted hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Download PDF
          <UIcon name="i-lucide-download" class="size-4" aria-hidden="true" />
        </a>
      </div>
    </header>

    <iframe
      :src="pdf"
      title="Allison Coleman’s résumé (PDF)"
      class="block h-[75vh] min-h-[28rem] w-full rounded-lg border border-default bg-elevated"
    />
  </UContainer>
</template>

<script setup lang="ts">
const pdf = '/Allison-Coleman-Resume.pdf'

useSiteSeo(() => ({
  title: 'Résumé – Allison Coleman',
  description: 'View or download Allison Coleman’s résumé. Backend Software Engineer II at Hinge Health and 2026 OpenAI WebMCP Challenge winner.',
  path: '/resume/',
  jsonLd: [personSchema()]
}))
</script>
