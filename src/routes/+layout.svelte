<script lang="ts">
	import '../app.css';
	import Navigation from '$lib/components/Navigation.svelte';
</script>

<div class="min-h-screen bg-gradient-to-br from-base-100 via-base-200 to-base-300">
	<Navigation />
	<main class="pb-20 lg:pb-8">
		<slot />
	</main>
</div>

<style>
	:global(body) {
		font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
	}
</style>
