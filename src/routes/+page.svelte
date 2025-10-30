<script lang="ts">
  import Sparkles from '$lib/components/Sparkles.svelte';
</script>

<section class="relative -mx-4 mb-10 overflow-hidden rounded-3xl bg-gradient-to-br from-magic-blue/40 via-cream to-mint/50 px-6 py-16 shadow-soft sm:mx-0">
  <Sparkles count={10} />
  <div class="relative z-10 mx-auto max-w-3xl text-center">
    <h1 class="mb-2 font-display text-5xl text-magic-navy" style="font-family: var(--font-display, 'Grand Hotel', cursive)">Welcome to Dreamland</h1>
    <p class="mx-auto max-w-2xl text-lg text-ink/80">
      A cheerful 1950s-inspired space for notes, stories, and your resume.
    </p>
    <div class="mt-6 flex justify-center gap-3">
      <a href="/blog" class="btn-primary">Read the Blog</a>
      <a href="/resume" class="btn-secondary">See Resume</a>
    </div>
  </div>
</section>

<div class="grid gap-6 sm:grid-cols-2">
  <div class="rounded-2xl border border-magic-navy/10 bg-white/80 p-6 shadow-soft">
    <div class="badge-pill">New</div>
    <h2 class="mt-2 font-display text-3xl text-magic-navy" style="font-family: var(--font-display, 'Grand Hotel', cursive)">Latest Posts</h2>
    <p class="mt-1 text-ink/70">Head to the blog for fresh updates.</p>
    <a href="/blog" class="mt-4 inline-block text-magic-navy underline decoration-golden/60 underline-offset-4 hover:decoration-golden">Go to Blog →</a>
  </div>
  <div class="rounded-2xl border border-magic-navy/10 bg-white/80 p-6 shadow-soft">
    <h2 class="font-display text-3xl text-magic-navy" style="font-family: var(--font-display, 'Grand Hotel', cursive)">About This Site</h2>
    <p class="mt-1 text-ink/70">Built with SvelteKit, Tailwind, and Markdown — sprinkled with stardust.</p>
  </div>
  
</div>
