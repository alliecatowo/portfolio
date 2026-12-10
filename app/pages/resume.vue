<template>
  <UContainer class="py-10 md:py-14">
    <article class="mx-auto max-w-3xl space-y-8" aria-labelledby="resume-title">
      <header class="space-y-3 border-b border-default pb-5">
        <h1 id="resume-title" class="text-4xl font-bold text-highlighted md:text-5xl">Allison Coleman</h1>
        <p class="text-xl text-default">Backend Software Engineer</p>
        <ul class="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted" aria-label="Contact and links">
          <li>San Francisco Bay Area</li>
          <li><a class="underline" href="mailto:me@allisons.dev">me@allisons.dev</a></li>
          <li><a class="underline" href="https://allisons.dev/">Portfolio</a></li>
          <li><a class="underline" href="https://github.com/alliecatowo">GitHub</a></li>
          <li><a class="underline" href="https://www.linkedin.com/in/allie-cat/">LinkedIn</a></li>
        </ul>
        <a class="inline-flex items-center gap-2 font-semibold underline" href="/Allison-Coleman-Resume.pdf" download>
          <UIcon name="i-lucide-file-down" class="size-4" aria-hidden="true" />
          Download résumé (PDF)
        </a>
      </header>

      <section aria-labelledby="resume-award">
        <h2 id="resume-award" class="mb-2 text-2xl font-bold text-highlighted">Recognition</h2>
        <p>
          <strong>OpenAI WebMCP Challenge winner (2026).</strong>
          Co-built <NuxtLink class="underline" to="/projects/jupyterlite-webmcp/">JupyterLite WebMCP</NuxtLink>
          with Juan Mendoza. JupyterLite WebMCP was one of 10 winning projects. The extension gives agents
          22 tools for working in a live notebook and rejects stale edits instead of overwriting newer human changes.
        </p>
      </section>

      <section class="space-y-4" aria-labelledby="resume-experience">
        <h2 id="resume-experience" class="text-2xl font-bold text-highlighted">Experience</h2>
        <article>
          <h3 class="font-semibold text-highlighted">Hinge Health · Backend Software Engineer II</h3>
          <p class="text-sm text-muted">San Francisco Bay Area · February 2026–present</p>
        </article>
        <article>
          <h3 class="font-semibold text-highlighted">Parsec Education · Software Engineer III</h3>
          <p class="text-sm text-muted">Fresno, CA · December 2021–September 2025</p>
          <ul class="mt-2 list-disc space-y-1 pl-5">
            <li>Helped build the core application platform from MVP through production as an early engineer.</li>
            <li>Built containerized services and cloud pipelines; infrastructure cost optimizations saved thousands of dollars per month.</li>
            <li>Built ingestion pipelines that processed thousands of documents and media files into searchable records.</li>
            <li>Led AI R&amp;D on retrieval and cross-dataset research tools, with access controls for sensitive records.</li>
            <li>Mentored five interns.</li>
          </ul>
        </article>
      </section>

      <section aria-labelledby="resume-projects">
        <h2 id="resume-projects" class="mb-2 text-2xl font-bold text-highlighted">Selected projects</h2>
        <ul class="space-y-2">
          <li>
            <NuxtLink class="font-semibold underline" to="/projects/lumen/">Lumen</NuxtLink>:
            A statically typed language for agent workflows, written in Rust, with capability grants,
            effect tracking and a WebAssembly playground.
          </li>
          <li>
            <NuxtLink class="font-semibold underline" to="/projects/ticket-master/">Ticketmaster</NuxtLink>:
            A Rust coding-agent runtime with background workers, human review and an append-only event log.
          </li>
        </ul>
      </section>

      <section aria-labelledby="resume-skills">
        <h2 id="resume-skills" class="mb-2 text-2xl font-bold text-highlighted">Technical skills</h2>
        <p>Python, TypeScript, Rust, Go, SQL · PostgreSQL, FastAPI, Docker, Kubernetes, GCP, Terraform, OAuth, CI/CD, MCP and WebMCP</p>
      </section>

      <section aria-labelledby="resume-education">
        <h2 id="resume-education" class="mb-2 text-2xl font-bold text-highlighted">Education</h2>
        <p>California State University, Monterey Bay · Computer Science, 2018–2021</p>
      </section>
    </article>
  </UContainer>
</template>

<script setup lang="ts">
useSiteSeo(() => ({
  title: 'Résumé – Allison Coleman',
  description: 'Allison Coleman is a backend software engineer at Hinge Health and a 2026 OpenAI WebMCP Challenge winner.',
  path: '/resume/',
  jsonLd: [personSchema()]
}))
</script>
