<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { user, createHuntsStore, updateHunt, deleteHunt, createShiny } from '$lib/firebase/config';
	import { HUNTING_METHODS, type Hunt } from '$lib/data/pokemon';
	import Celebration from '$lib/components/Celebration.svelte';
	import type { Unsubscribe } from 'firebase/firestore';

	let hunts: Hunt[] = [];
	let unsubscribe: Unsubscribe | null = null;
	let celebratingHunt: Hunt | null = null;
	let incrementingHunts = new Set<string>();

	onMount(() => {
		if ($user) {
			const store = createHuntsStore($user.uid);
			unsubscribe = store.subscribe((data) => {
				hunts = data;
			});
		}
	});

	onDestroy(() => {
		if (unsubscribe) {
			unsubscribe();
		}
	});

	async function incrementEncounters(hunt: Hunt, amount: number) {
		if (!$user || incrementingHunts.has(hunt.id)) return;
		
		incrementingHunts.add(hunt.id);
		const newEncounters = Math.max(0, hunt.encounters + amount);
		
		try {
			await updateHunt($user.uid, hunt.id, { encounters: newEncounters });
		} catch (e) {
			console.error('Error updating encounters:', e);
		} finally {
			incrementingHunts.delete(hunt.id);
		}
	}

	async function updateMethod(hunt: Hunt, method: string) {
		if (!$user) return;
		
		try {
			await updateHunt($user.uid, hunt.id, { method: method as Hunt['method'] });
		} catch (e) {
			console.error('Error updating method:', e);
		}
	}

	async function completeHunt(hunt: Hunt) {
		if (!$user) return;

		try {
			// Calculate duration
			const now = new Date();
			const durationMs = now.getTime() - hunt.startedAt.getTime();
			const durationMinutes = Math.floor(durationMs / (1000 * 60));

			// Create shiny record
			await createShiny($user.uid, {
				pokemonId: hunt.pokemonId,
				pokemonName: hunt.pokemonName,
				shinySpriteUrl: hunt.shinySpriteUrl,
				method: hunt.method,
				encounters: hunt.encounters,
				caughtAt: now,
				isAlpha: false,
				huntDurationMinutes: durationMinutes
			});

			// Mark hunt as completed
			await updateHunt($user.uid, hunt.id, {
				status: 'completed',
				completedAt: now,
				durationMinutes
			});

			// Show celebration
			celebratingHunt = { ...hunt, durationMinutes };
		} catch (e) {
			console.error('Error completing hunt:', e);
			alert('Failed to complete hunt. Please try again.');
		}
	}

	async function pauseHunt(hunt: Hunt) {
		if (!$user) return;
		
		try {
			await updateHunt($user.uid, hunt.id, { 
				status: hunt.status === 'paused' ? 'active' : 'paused' 
			});
		} catch (e) {
			console.error('Error pausing hunt:', e);
		}
	}

	async function deleteHuntHandler(hunt: Hunt) {
		if (!$user) return;
		if (!confirm(`Are you sure you want to delete your hunt for ${hunt.pokemonName}?`)) return;
		
		try {
			await deleteHunt($user.uid, hunt.id);
		} catch (e) {
			console.error('Error deleting hunt:', e);
		}
	}

	function getMethodLabel(method: string): string {
		return HUNTING_METHODS.find(m => m.value === method)?.label || method;
	}

	function formatDuration(startedAt: Date): string {
		const now = new Date();
		const diff = now.getTime() - startedAt.getTime();
		const days = Math.floor(diff / (1000 * 60 * 60 * 24));
		const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
		
		if (days > 0) {
			return `${days}d ${hours}h`;
		}
		return `${hours}h`;
	}

	$: activeHunts = hunts.filter(h => h.status === 'active' || h.status === 'paused');
	$: completedHunts = hunts.filter(h => h.status === 'completed');
</script>

<div class="container mx-auto px-4 py-6">
	<!-- Header -->
	<div class="text-center mb-8">
		<h1 class="text-4xl font-bold text-primary mb-2">✨ Active Hunts</h1>
		<p class="text-base-content/70">Track your shiny hunting progress</p>
	</div>

	{#if !$user}
		<div class="text-center py-12 bg-base-200/50 rounded-2xl">
			<p class="text-4xl mb-4">🔐</p>
			<h2 class="text-2xl font-bold mb-2">Sign In Required</h2>
			<p class="text-base-content/70 mb-4">Sign in to start tracking your shiny hunts!</p>
		</div>
	{:else if activeHunts.length === 0}
		<div class="text-center py-12 bg-base-200/50 rounded-2xl">
			<p class="text-4xl mb-4">🎯</p>
			<h2 class="text-2xl font-bold mb-2">No Active Hunts</h2>
			<p class="text-base-content/70 mb-4">Visit the Pokédex to start your first hunt!</p>
			<a href="/" class="btn btn-primary rounded-full">Browse Pokédex</a>
		</div>
	{:else}
		<!-- Active Hunts Grid -->
		<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
			{#each activeHunts as hunt}
				<div class="card bg-base-100 shadow-lg border-2 {hunt.status === 'paused' ? 'border-warning/30 opacity-75' : 'border-primary/20'} hover:shadow-xl transition-all duration-300">
					<div class="card-body">
						<!-- Header -->
						<div class="flex items-center justify-between mb-4">
							<div class="flex items-center gap-3">
								<img 
									src={hunt.shinySpriteUrl} 
									alt={hunt.pokemonName}
									class="w-16 h-16 object-contain shiny-sprite opacity-30"
								/>
								<div>
									<h3 class="font-bold text-lg">{hunt.pokemonName}</h3>
									<div class="text-sm text-base-content/60">
										Hunting for {formatDuration(hunt.startedAt)}
									</div>
								</div>
							</div>
							{#if hunt.status === 'paused'}
								<span class="badge badge-warning">⏸️ Paused</span>
							{/if}
						</div>

						<!-- Method Selector -->
						<div class="form-control mb-4">
							<span class="label-text text-xs mb-1 block">Hunting Method</span>
							<select 
								class="select select-sm select-bordered rounded-xl"
								value={hunt.method}
								on:change={(e) => updateMethod(hunt, e.currentTarget.value)}
								disabled={hunt.status === 'paused'}
							>
								{#each HUNTING_METHODS as method}
									<option value={method.value}>{method.label}</option>
								{/each}
							</select>
						</div>

						<!-- Encounters Counter -->
						<div class="bg-base-200 rounded-2xl p-4 mb-4">
							<div class="text-center">
								<div class="text-sm text-base-content/60 mb-1">Encounters</div>
								<div class="text-4xl font-bold text-primary">{hunt.encounters.toLocaleString()}</div>
							</div>
							
							<div class="flex gap-2 mt-4">
								<button 
									class="btn btn-circle btn-outline btn-error btn-sm"
									on:click={() => incrementEncounters(hunt, -1)}
									disabled={hunt.encounters === 0 || hunt.status === 'paused'}
									title="-1 (for misclicks)"
								>
									-1
								</button>
								<button 
									class="btn btn-primary flex-1 rounded-xl"
									on:click={() => incrementEncounters(hunt, 1)}
									disabled={hunt.status === 'paused'}
								>
									+1
								</button>
								<button 
									class="btn btn-secondary btn-sm rounded-xl"
									on:click={() => incrementEncounters(hunt, 5)}
									disabled={hunt.status === 'paused'}
								>
									+5
								</button>
								<button 
									class="btn btn-accent btn-sm rounded-xl"
									on:click={() => incrementEncounters(hunt, 10)}
									disabled={hunt.status === 'paused'}
								>
									+10
								</button>
							</div>
						</div>

						<!-- Actions -->
						<div class="flex gap-2">
							<button 
								class="btn btn-warning flex-1 rounded-xl"
								on:click={() => pauseHunt(hunt)}
							>
								{hunt.status === 'paused' ? '▶️ Resume' : '⏸️ Pause'}
							</button>
							<button 
								class="btn btn-success flex-1 rounded-xl"
								on:click={() => completeHunt(hunt)}
								disabled={hunt.status === 'paused'}
							>
								✨ Got Shiny!
							</button>
							<button 
								class="btn btn-ghost btn-circle btn-error btn-sm"
								on:click={() => deleteHuntHandler(hunt)}
								title="Delete Hunt"
							>
								🗑️
							</button>
						</div>
					</div>
				</div>
			{/each}
		</div>
	{/if}

	<!-- Completed Hunts Section -->
	{#if completedHunts.length > 0}
		<div class="mt-12">
			<h2 class="text-2xl font-bold text-primary mb-4">📜 Hunt History</h2>
			<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
				{#each completedHunts as hunt}
					<div class="card bg-base-200/50 border border-base-300">
						<div class="card-body p-4">
							<div class="flex items-center gap-3">
								<img 
									src={hunt.shinySpriteUrl} 
									alt={hunt.pokemonName}
									class="w-12 h-12 object-contain shiny-sprite opacity-50"
								/>
								<div class="flex-1">
									<h4 class="font-semibold line-through opacity-70">{hunt.pokemonName}</h4>
									<div class="text-sm text-base-content/50">
										{hunt.encounters.toLocaleString()} encounters • {getMethodLabel(hunt.method)}
									</div>
								</div>
								<span class="badge badge-success badge-sm">✨ Caught</span>
							</div>
						</div>
					</div>
				{/each}
			</div>
		</div>
	{/if}
</div>

<!-- Celebration Modal -->
{#if celebratingHunt}
	<Celebration 
		hunt={celebratingHunt} 
		onComplete={() => celebratingHunt = null}
	/>
{/if}
