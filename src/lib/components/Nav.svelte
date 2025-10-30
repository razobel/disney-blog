<script lang="ts">
  const links = [
    { href: '/', label: 'Home' },
    { href: '/blog', label: 'Blog' },
    { href: '/resume', label: 'Resume' }
  ];
</script>

<nav class="relative z-10 border-b border-magic-navy/10 bg-gradient-to-b from-cream/90 to-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50">
  <div class="mx-auto max-w-4xl px-4">
    <div class="flex h-16 items-center justify-between">
      <a href="/" class="font-display text-2xl text-magic-navy" style="font-family: var(--font-display, 'Grand Hotel', cursive)">Dreamland</a>
      <div class="flex items-center gap-2 text-sm">
        {#each links as link}
          <a
            class="rounded-full px-4 py-2 font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-cream/80 hover:shadow-soft"
            href={link.href}
            >{link.label}</a
          >
        {/each}
      </div>
    </div>
  </div>
  <div class="pointer-events-none absolute inset-x-0 bottom-[-12px] mx-auto h-6 max-w-4xl overflow-hidden px-4">
    <div class="mx-auto h-6 w-full rounded-b-[20px] bg-golden/40 blur-sm"></div>
  </div>
</nav>
