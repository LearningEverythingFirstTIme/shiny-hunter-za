<script lang="ts">
	import { onMount } from 'svelte';
	import { POKEDEX, ALL_TYPES, TYPE_COLORS, type Pokemon } from '$lib/data/pokemon';
	import { searchQuery, selectedType, showShinySprites } from '$lib/stores/hunts';
	import { user, createHunt, getUserHuntsRef, updateHunt } from '$lib/firebase/config';
	import { goto } from '$app/navigation';
	import { collection, query, where, getDocs } from 'firebase/firestore';
	import { db } from '$lib/firebase/config';

	let filteredPokemon: Pokemon[] = POKEDEX;
	let activeHuntIds = new Set<number>();

	// Subscribe to stores
	$: {
		let result = POKEDEX;
		if ($searchQuery) {
			const lowerQuery = $searchQuery.toLowerCase();
			result = result.filter(p => 
				p.name.toLowerCase().includes(lowerQuery) ||
				p.type.some(t => t.toLowerCase().includes(lowerQuery))
			);
		}
		if ($selectedType) {
			result = result.filter(p => p.type.includes($selectedType!));
		}
		filteredPokemon = result;
	}

	// Check for active hunts
	$: if ($user) {
		loadActiveHunts();
	}

	async function loadActiveHunts() {
		if (!$user) return;
		const huntsRef = getUserHuntsRef($user.uid);
		const q = query(huntsRef, where('status', '==', 'active'));
		const snapshot = await getDocs(q);
		activeHuntIds = new Set(snapshot.docs.map(doc => doc.data().pokemonId));
	}

	async function startHunt(pokemon: Pokemon) {
		if (!$user) {
			alert('Please sign in to start a hunt!');
			return;
		}

		if (activeHuntIds.has(pokemon.id)) {
			goto('/hunts');
			return;
		}

		try {
			await createHunt($user.uid, {
				pokemonId: pokemon.id,
				pokemonName: pokemon.name,
				shinySpriteUrl: pokemon.shinySpriteUrl,
				method: 'random-encounters',
				encounters: 0,
				status: 'active',
				startedAt: new Date(),
				durationMinutes: 0
			});
			goto('/hunts');
		} catch (e) {
			console.error('Error starting hunt:', e);
			alert('Failed to start hunt. Please try again.');
		}
	}

	function clearFilters() {
		searchQuery.set('');
		selectedType.set(null);
	}
</script>

<div class="container mx-auto px-4 py-6">
	<!-- Header -->
	<div class="text-center mb-8">
		<h1 class="text-4xl font-bold text-primary mb-2">Pokédex Z-A</h1>
		<p class="text-base-content/70">Browse all 230 Pokémon and start your shiny hunt!</p>
	</div>

	<!-- Filters -->
	<div class="bg-base-200/50 rounded-2xl p-4 mb-6 backdrop-blur-sm">
		<div class="flex flex-col md:flex-row gap-4 items-center">
			<!-- Search -->
			<div class="form-control w-full md:w-auto flex-1">
				<div class="input-group">
					<input 
						type="text" 
						placeholder="Search Pokémon..." 
						class="input input-bordered w-full rounded-xl"
						bind:value={$searchQuery}
					/>
				</div>
			</div>

			<!-- Type filter -->
			<div class="flex flex-wrap gap-2 justify-center">
				{#each ALL_TYPES as type}
					<button
						class="badge badge-lg cursor-pointer transition-all duration-200 {($selectedType === type) ? 'badge-primary scale-110' : 'badge-ghost hover:badge-outline'}"
						style="background-color: {$selectedType === type ? '' : TYPE_COLORS[type] + '30'}; color: {$selectedType === type ? '' : TYPE_COLORS[type]}; border-color: {TYPE_COLORS[type]}"
						on:click={() => selectedType.set($selectedType === type ? null : type)}
					>
						{type}
					</button>
				{/each}
			</div>

			<!-- Clear filters -->
			{#if $searchQuery || $selectedType}
				<button class="btn btn-ghost btn-sm rounded-full" on:click={clearFilters}>
					Clear
				</button>
			{/if}

			<!-- Shiny toggle -->
			<label class="flex items-center gap-2 cursor-pointer bg-base-100 rounded-xl px-4 py-2">
				<span class="text-sm">✨ Shiny</span>
				<input 
					type="checkbox" 
					class="toggle toggle-primary"
					bind:checked={$showShinySprites}
				/>
			</label>
		</div>
	</div>

	<!-- Results count -->
	<div class="mb-4 text-center">
		<span class="text-base-content/70">
			Showing {filteredPokemon.length} of {POKEDEX.length} Pokémon
		</span>
	</div>

	<!-- Pokemon Grid -->
	<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
		{#each filteredPokemon as pokemon}
			<div class="card bg-base-100 hover:shadow-xl transition-all duration-300 hover:scale-105 group border border-primary/10">
				<figure class="px-4 pt-4 bg-gradient-to-b from-base-200/50 to-transparent">
					<img 
						src={$showShinySprites ? pokemon.shinySpriteUrl : pokemon.spriteUrl} 
						alt={pokemon.name}
						class="w-24 h-24 object-contain shiny-sprite group-hover:scale-110 transition-transform duration-300"
						class:drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]={$showShinySprites}
					/>
				</figure>
				<div class="card-body p-4 text-center">
					<h3 class="card-title justify-center text-sm font-bold">{pokemon.name}</h3>
					<div class="flex gap-1 justify-center flex-wrap">
						{#each pokemon.type as type}
							<span 
								class="badge badge-sm"
								style="background-color: {TYPE_COLORS[type]}; color: white;"
							>
								{type}
							</span>
						{/each}
					</div>
					<button 
						class="btn btn-sm btn-primary w-full mt-2 rounded-full {activeHuntIds.has(pokemon.id) ? 'btn-outline' : ''}"
						on:click={() => startHunt(pokemon)}
						disabled={!$user}
					>
						{activeHuntIds.has(pokemon.id) ? 'Active Hunt' : 'Start Hunt'}
					</button>
				</div>
			</div>
		{/each}
	</div>

	{#if filteredPokemon.length === 0}
		<div class="text-center py-12">
			<p class="text-2xl mb-2">🔍</p>
			<p class="text-base-content/70">No Pokémon found matching your search.</p>
			<button class="btn btn-primary mt-4 rounded-full" on:click={clearFilters}>
				Clear Filters
			</button>
		</div>
	{/if}
</div>
