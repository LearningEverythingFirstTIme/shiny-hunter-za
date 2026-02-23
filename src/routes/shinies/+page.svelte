<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { user, createShiniesStore, deleteShiny } from '$lib/firebase/config';
	import { HUNTING_METHODS, type Shiny } from '$lib/data/pokemon';
	import type { Unsubscribe } from 'firebase/firestore';

	let shinies: Shiny[] = [];
	let unsubscribe: Unsubscribe | null = null;

	onMount(() => {
		if ($user) {
			const store = createShiniesStore($user.uid);
			unsubscribe = store.subscribe((data) => {
				shinies = data;
			});
		}
	});

	onDestroy(() => {
		if (unsubscribe) {
			unsubscribe();
		}
	});

	async function deleteShinyHandler(shiny: Shiny) {
		if (!$user) return;
		if (!confirm(`Are you sure you want to remove ${shiny.pokemonName} from your collection?`)) return;
		
		try {
			await deleteShiny($user.uid, shiny.id);
		} catch (e) {
			console.error('Error deleting shiny:', e);
		}
	}

	function getMethodLabel(method: string): string {
		return HUNTING_METHODS.find(m => m.value === method)?.label || method;
	}

	function formatDate(date: Date): string {
		return new Intl.DateTimeFormat('en-US', {
			month: 'short',
			day: 'numeric',
			year: 'numeric'
		}).format(date);
	}

	function formatDuration(minutes: number): string {
		const hours = Math.floor(minutes / 60);
		const mins = minutes % 60;
		if (hours > 0) {
			return `${hours}h ${mins}m`;
		}
		return `${mins}m`;
	}

	// Statistics
	$: totalEncounters = shinies.reduce((sum, s) => sum + s.encounters, 0);
	$: averageEncounters = shinies.length > 0 ? Math.round(totalEncounters / shinies.length) : 0;
	$: fastestHunt = shinies.length > 0 ? shinies.reduce((min, s) => s.encounters < min.encounters ? s : min) : null;
	$: longestHunt = shinies.length > 0 ? shinies.reduce((max, s) => s.encounters > max.encounters ? s : max) : null;
</script>

<div class="container mx-auto px-4 py-6">
	<!-- Header -->
	<div class="text-center mb-8">
		<h1 class="text-4xl font-bold text-primary mb-2">💎 Shiny Collection</h1>
		<p class="text-base-content/70">Your precious shiny Pokémon</p>
	</div>

	{#if !$user}
		<div class="text-center py-12 bg-base-200/50 rounded-2xl">
			<p class="text-4xl mb-4">🔐</p>
			<h2 class="text-2xl font-bold mb-2">Sign In Required</h2>
			<p class="text-base-content/70 mb-4">Sign in to view your shiny collection!</p>
		</div>
	{:else if shinies.length === 0}
		<div class="text-center py-12 bg-base-200/50 rounded-2xl">
			<p class="text-4xl mb-4">✨</p>
			<h2 class="text-2xl font-bold mb-2">No Shinies Yet</h2>
			<p class="text-base-content/70 mb-4">Complete a hunt to add shinies to your collection!</p>
			<a href="/hunts" class="btn btn-primary rounded-full">View Hunts</a>
		</div>
	{:else}
		<!-- Stats Overview -->
		<div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
			<div class="bg-base-200 rounded-2xl p-4 text-center">
				<div class="text-3xl mb-1">✨</div>
				<div class="text-2xl font-bold text-primary">{shinies.length}</div>
				<div class="text-sm text-base-content/60">Total Shinies</div>
			</div>
			<div class="bg-base-200 rounded-2xl p-4 text-center">
				<div class="text-3xl mb-1">🎯</div>
				<div class="text-2xl font-bold text-secondary">{totalEncounters.toLocaleString()}</div>
				<div class="text-sm text-base-content/60">Total Encounters</div>
			</div>
			<div class="bg-base-200 rounded-2xl p-4 text-center">
				<div class="text-3xl mb-1">📊</div>
				<div class="text-2xl font-bold text-accent">{averageEncounters.toLocaleString()}</div>
				<div class="text-sm text-base-content/60">Avg Encounters</div>
			</div>
			<div class="bg-base-200 rounded-2xl p-4 text-center">
				<div class="text-3xl mb-1">⚡</div>
				<div class="text-2xl font-bold text-success">{fastestHunt?.encounters.toLocaleString() || 0}</div>
				<div class="text-sm text-base-content/60">Fastest Hunt</div>
			</div>
		</div>

		<!-- Fastest/Longest Highlights -->
		{#if fastestHunt && longestHunt}
			<div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
				<div class="bg-gradient-to-r from-success/20 to-success/5 rounded-2xl p-4 border border-success/30">
					<div class="flex items-center gap-3">
						<img src={fastestHunt.shinySpriteUrl} alt={fastestHunt.pokemonName} class="w-16 h-16 object-contain" />
						<div>
							<div class="badge badge-success badge-sm mb-1">⚡ Fastest Hunt</div>
							<h3 class="font-bold">{fastestHunt.pokemonName}</h3>
							<p class="text-sm text-base-content/60">{fastestHunt.encounters.toLocaleString()} encounters</p>
						</div>
					</div>
				</div>
				<div class="bg-gradient-to-r from-warning/20 to-warning/5 rounded-2xl p-4 border border-warning/30">
					<div class="flex items-center gap-3">
						<img src={longestHunt.shinySpriteUrl} alt={longestHunt.pokemonName} class="w-16 h-16 object-contain" />
						<div>
							<div class="badge badge-warning badge-sm mb-1">🐢 Longest Hunt</div>
							<h3 class="font-bold">{longestHunt.pokemonName}</h3>
							<p class="text-sm text-base-content/60">{longestHunt.encounters.toLocaleString()} encounters</p>
						</div>
					</div>
				</div>
			</div>
		{/if}

		<!-- Shiny Grid -->
		<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
			{#each shinies as shiny}
				<div class="card bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300 group border border-primary/10 overflow-hidden">
					<!-- Sprite with glow effect -->
					<div class="relative bg-gradient-to-b from-base-200 to-base-100 p-6">
						<div class="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
						<img 
							src={shiny.shinySpriteUrl} 
							alt={shiny.pokemonName}
							class="w-32 h-32 object-contain mx-auto shiny-sprite group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]"
						/>
						{#if shiny.isAlpha}
							<div class="absolute top-2 right-2 badge badge-error badge-sm">α Alpha</div>
						{/if}
					</div>
					
					<div class="card-body p-4">
						<h3 class="card-title text-lg justify-center">{shiny.pokemonName}</h3>
						
						<div class="space-y-2 text-sm text-base-content/70">
							<div class="flex justify-between">
								<span>Method:</span>
								<span class="font-medium">{getMethodLabel(shiny.method)}</span>
							</div>
							<div class="flex justify-between">
								<span>Encounters:</span>
								<span class="font-medium text-primary">{shiny.encounters.toLocaleString()}</span>
							</div>
							<div class="flex justify-between">
								<span>Duration:</span>
								<span class="font-medium">{formatDuration(shiny.huntDurationMinutes)}</span>
							</div>
							<div class="flex justify-between">
								<span>Caught:</span>
								<span class="font-medium">{formatDate(shiny.caughtAt)}</span>
							</div>
						</div>

						<button 
							class="btn btn-ghost btn-sm w-full mt-3 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
							on:click={() => deleteShinyHandler(shiny)}
						>
							🗑️ Remove
						</button>
					</div>
				</div>
			{/each}
		</div>
	{/if}
</div>
