<script lang="ts">
  type PostModule = {
    metadata?: {
      title?: string;
      date?: string;
      description?: string;
      tags?: string[];
    };
  };

  const modules = import.meta.glob('./**/+page.md', { eager: true }) as Record<string, PostModule>;

  const posts = Object.entries(modules)
    .map(([path, mod]) => {
      const slug = path
        .replace('./', '')
        .replace('/+page.md', '');
      return { slug, ...(mod.metadata ?? {}) };
    })
    .sort((a, b) => (a.date && b.date ? b.date.localeCompare(a.date) : 0));
</script>

<h1 class="mb-6 font-display text-4xl text-magic-navy" style="font-family: var(--font-display, 'Grand Hotel', cursive)">Blog</h1>

{#if posts.length === 0}
  <p>No posts yet. Check back soon!</p>
{:else}
  <ul class="space-y-4">
    {#each posts as post}
      <li class="rounded-2xl border border-magic-navy/10 bg-white/80 p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-md">
        <a href={`/blog/${post.slug}`} class="block">
          <h2 class="text-xl font-semibold text-magic-navy">{post.title ?? post.slug}</h2>
          {#if post.date}
            <p class="text-sm text-ink/60">{new Date(post.date).toLocaleDateString()}</p>
          {/if}
          {#if post.description}
            <p class="mt-1 text-ink/80">{post.description}</p>
          {/if}
        </a>
      </li>
    {/each}
  </ul>
{/if}
