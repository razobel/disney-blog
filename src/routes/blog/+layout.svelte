<script lang="ts">
  let { children } = $props();
</script>

<section class="rounded-2xl border border-magic-navy/10 bg-white/80 p-6 shadow-soft">
  <div class="prose max-w-none">
    {@render children?.()}
  </div>
  
</section>
