<script lang="ts">
  export let count: number = 8;
  const stars = Array.from({ length: count }).map((_, i) => ({
    left: Math.random() * 100,
    top: Math.random() * 100,
    scale: 0.6 + Math.random() * 1.1,
    delay: Math.random() * 2
  }));
</script>

<div class="pointer-events-none absolute inset-0 overflow-hidden">
  {#each stars as s}
    <svg
      class="absolute text-golden/80"
      style={`left:${s.left}%; top:${s.top}%; transform: scale(${s.scale}); animation: twinkle 2.6s ease-in-out ${s.delay}s infinite;`}
      width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l1.9 5.6L20 9.4l-5 3.7 1.9 5.6L12 16.8 7.1 18.7 9 13.1 4 9.4l6.1-1.8L12 2z" />
    </svg>
  {/each}
  <slot />
  
</div>

