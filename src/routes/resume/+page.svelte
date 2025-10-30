<script lang="ts">
  import Sparkles from '$lib/components/Sparkles.svelte';
</script>

<div class="relative mb-6 overflow-hidden rounded-2xl">
  <Sparkles count={10} />
  <div class="relative z-10">
    <h1 class="mb-2 font-display text-4xl text-magic-navy" style="font-family: var(--font-display, 'Grand Hotel', cursive)">Resume</h1>
    <p class="text-ink/70">A snapshot of experience and skills.</p>
  </div>
  
</div>

<div class="grid gap-6 sm:grid-cols-2">
  <section class="rounded-2xl border border-magic-navy/10 bg-white/80 p-6 shadow-soft">
    <h2 class="font-display text-3xl text-magic-navy" style="font-family: var(--font-display, 'Grand Hotel', cursive)">Summary</h2>
    <p class="mt-2 text-ink/80">Brief professional summary goes here.</p>
  </section>

  <section class="rounded-2xl border border-magic-navy/10 bg-white/80 p-6 shadow-soft">
    <h2 class="font-display text-3xl text-magic-navy" style="font-family: var(--font-display, 'Grand Hotel', cursive)">Skills</h2>
    <p class="mt-2">TypeScript, SvelteKit, Tailwind CSS, Node.js, ...</p>
  </section>
  
  <section class="sm:col-span-2 rounded-2xl border border-magic-navy/10 bg-white/80 p-6 shadow-soft">
    <h2 class="font-display text-3xl text-magic-navy" style="font-family: var(--font-display, 'Grand Hotel', cursive)">Experience</h2>
    <ul class="mt-2 list-disc pl-6 text-ink/80">
      <li>Company — Role (Dates)</li>
      <li>Company — Role (Dates)</li>
    </ul>
  </section>
</div>
