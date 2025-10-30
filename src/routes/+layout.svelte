<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
    import '../app.css';
    import Nav from '$lib/components/Nav.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Grand+Hotel&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
    <style>
      :root { --font-display: 'Grand Hotel', cursive; }
    </style>
</svelte:head>

<div class="min-h-screen">
  <Nav />
  <main class="mx-auto max-w-4xl px-4 py-8">
    {@render children?.()}
  </main>
</div>
