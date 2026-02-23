<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { user, createShiniesStore, createHuntsStore } from '$lib/firebase/config';
	import { HUNTING_METHODS, type Shiny, type Hunt } from '$lib/data/pokemon';
	import type { Unsubscribe } from 'firebase/firestore';

	let shinies: Shiny[] = [];
	let hunts: Hunt[] = [];
	let unsubscribeShinies: Unsubscribe | null = null;
	let unsubscribeHunts: Unsubscribe | null = null;

	onMount(() => {
		if ($user) {
			const shinyStore = createShiniesStore($user.uid);
			unsubscribeShinies = shinyStore.subscribe((data) => {
				shinies = data;
			});

			const huntStore = createHuntsStore($user.uid);
			unsubscribeHunts = huntStore.subscribe((data) => {
				hunts = data;
			});
		}
	});

	onDestroy(() => {
		if (unsubscribeShinies) unsubscribeShinies();
		if (unsubscribeHunts) unsubscribeHunts();
	});

	function getMethodLabel(method: string): string {
		return HUNTING_METHODS.find(m => m.value === method)?.label || method;
	}

	// Computed statistics
	$: totalShinies = shinies.length;
	$: totalEncounters = shinies.reduce((sum, s) => sum + s.encounters, 0);
	$: averageEncounters = totalShinies > 0 ? Math.round(totalEncounters / totalShinies) : 0;
	$: 
		fastestHunt = shinies.length > 0 
			? shinies.reduce((min, s) => s.encounters < min.encounters ? s : min)
			: null;
	$: 
		longestHunt = shinies.length > 0 
			? shinies.reduce((max, s) => s.encounters > max.encounters ? s : max)
			: null;
	$: 
		totalHuntDuration = shinies.reduce((sum, s) => sum + s.huntDurationMinutes, 0);
	$: 
		averageHuntDuration = totalShinies > 0 
			? Math.round(totalHuntDuration / totalShinies) 
			: 0;
	$: 
		activeHunts = hunts.filter(h => h.status === 'active').length;
	$: 
		completedHunts = hunts.filter(h => h.status === 'completed').length;
	$: 
		totalActiveEncounters = hunts
			.filter(h => h.status === 'active' || h.status === 'paused')
			.reduce((sum, h) => sum + h.encounters, 0);

	// Method statistics
	$: methodStats = (() => {
		const stats: Record<string, { count: number; totalEncounters: number; totalDuration: number }> = {};
		shinies.forEach(shiny => {
			if (!stats[shiny.method]) {
				stats[shiny.method] = { count: 0, totalEncounters: 0, totalDuration: 0 };
			}
			stats[shiny.method].count++;
			stats[shiny.method].totalEncounters += shiny.encounters;
			stats[shiny.method].totalDuration += shiny.huntDurationMinutes;
		});
		return Object.entries(stats)
			.map(([method, data]) => ({
				method,
				...data,
				averageEncounters: Math.round(data.totalEncounters / data.count)
			}))
			.sort((a, b) => b.count - a.count);
	})();

	// Monthly statistics
	$: monthlyStats = (() => {
		const stats: Record<string, { count: number; encounters: number }> = {};
		shinies.forEach(shiny => {
			const monthKey = new Intl.DateTimeFormat('en-US', { 
				year: 'numeric', 
				month: 'short' 
			}).format(shiny.caughtAt);
			
			if (!stats[monthKey]) {
				stats[monthKey] = { count: 0, encounters: 0 };
			}
			stats[monthKey].count++;
			stats[monthKey].encounters += shiny.encounters;
		});
		return Object.entries(stats)
			.map(([month, data]) => ({ month, ...data }))
			.sort((a, b) => new Date(b.month).getTime() - new Date(a.month).getTime());
	})();

	function formatDuration(minutes: number): string {
		const hours = Math.floor(minutes / 60);
		const mins = minutes % 60;
		if (hours > 0) {
			return `${hours}h ${mins}m`;
		}
		return `${mins}m`;
	}

	function formatNumber(num: number): string {
		return num.toLocaleString();
	}
</script>

<div class="container mx-auto px-4 py-6">
	<!-- Header -->
	<div class="text-center mb-8">
		<h1 class="text-4xl font-bold text-primary mb-2">📊 Hunting Statistics</h1>
		<p class="text-base-content/70">Your shiny hunting journey in numbers</p>
	</div>

	{#if !$user}
		<div class="text-center py-12 bg-base-200/50 rounded-2xl">
			<p class="text-4xl mb-4">🔐</p>
			<h2 class="text-2xl font-bold mb-2">Sign In Required</h2>
			<p class="text-base-content/70 mb-4">Sign in to view your hunting statistics!</p>
		</div>
	{:else if shinies.length === 0 && hunts.length === 0}
		<div class="text-center py-12 bg-base-200/50 rounded-2xl">
			<p class="text-4xl mb-4">📈</p>
			<h2 class="text-2xl font-bold mb-2">No Data Yet</h2>
			<p class="text-base-content/70 mb-4">Start hunting to see your statistics!</p>
			<a href="/" class="btn btn-primary rounded-full">Browse Pokédex</a>
		</div>
	{:else}
		<!-- Overview Stats -->
		<div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
			<div class="card bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20">
				<div class="card-body items-center text-center p-4">
					<div class="text-3xl mb-1">✨</div>
					<div class="text-3xl font-bold">{formatNumber(totalShinies)}</div>
					<div class="text-sm text-base-content/60">Total Shinies</div>
				</div>
			</div>
			<div class="card bg-gradient-to-br from-secondary/20 to-secondary/5 border border-secondary/20">
				<div class="card-body items-center text-center p-4">
					<div class="text-3xl mb-1">🎯</div>
					<div class="text-3xl font-bold">{formatNumber(totalEncounters)}</div>
					<div class="text-sm text-base-content/60">Total Encounters</div>
				</div>
			</div>
			<div class="card bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20">
				<div class="card-body items-center text-center p-4">
					<div class="text-3xl mb-1">📊</div>
					<div class="text-3xl font-bold">{formatNumber(averageEncounters)}</div>
					<div class="text-sm text-base-content/60">Avg per Shiny</div>
				</div>
			</div>
			<div class="card bg-gradient-to-br from-success/20 to-success/5 border border-success/20">
				<div class="card-body items-center text-center p-4">
					<div class="text-3xl mb-1">⏱️</div>
					<div class="text-3xl font-bold">{formatDuration(averageHuntDuration)}</div>
					<div class="text-sm text-base-content/60">Avg Hunt Time</div>
				</div>
			</div>
		</div>

		<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
			<!-- Hunt Summary -->
			<div class="card bg-base-100 shadow-lg border border-primary/10">
				<div class="card-body">
					<h2 class="card-title text-primary mb-4">🎮 Hunt Summary</h2>
					<div class="space-y-3">
						<div class="flex justify-between items-center p-3 bg-base-200 rounded-xl">
							<span>Active Hunts</span>
							<span class="badge badge-primary badge-lg">{activeHunts}</span>
						</div>
						<div class="flex justify-between items-center p-3 bg-base-200 rounded-xl">
							<span>Completed Hunts</span>
							<span class="badge badge-success badge-lg">{completedHunts}</span>
						</div>
						<div class="flex justify-between items-center p-3 bg-base-200 rounded-xl">
							<span>Encounters in Active Hunts</span>
							<span class="badge badge-secondary badge-lg">{formatNumber(totalActiveEncounters)}</span>
						</div>
						<div class="flex justify-between items-center p-3 bg-base-200 rounded-xl">
							<span>Total Hunt Time</span>
							<span class="badge badge-accent badge-lg">{formatDuration(totalHuntDuration)}</span>
						</div>
					</div>
				</div>
			</div>

			<!-- Best/Worst Hunts -->
			<div class="card bg-base-100 shadow-lg border border-primary/10">
				<div class="card-body">
					<h2 class="card-title text-primary mb-4">🏆 Hunt Records</h2>
					{#if fastestHunt}
						<div class="p-3 bg-success/10 border border-success/30 rounded-xl mb-3">
							<div class="flex items-center gap-3">
								<img src={fastestHunt.shinySpriteUrl} alt={fastestHunt.pokemonName} class="w-12 h-12 object-contain" />
								<div class="flex-1">
									<div class="flex items-center gap-2">
										<span class="badge badge-success badge-sm">⚡ Fastest</span>
										<span class="font-bold">{fastestHunt.pokemonName}</span>
									</div>
									<div class="text-sm text-base-content/60">
										{formatNumber(fastestHunt.encounters)} encounters • {getMethodLabel(fastestHunt.method)}
									</div>
								</div>
							</div>
						</div>
					{/if}
					{#if longestHunt}
						<div class="p-3 bg-warning/10 border border-warning/30 rounded-xl">
							<div class="flex items-center gap-3">
								<img src={longestHunt.shinySpriteUrl} alt={longestHunt.pokemonName} class="w-12 h-12 object-contain" />
								<div class="flex-1">
									<div class="flex items-center gap-2">
										<span class="badge badge-warning badge-sm">🐢 Longest</span>
										<span class="font-bold">{longestHunt.pokemonName}</span>
									</div>
									<div class="text-sm text-base-content/60">
										{formatNumber(longestHunt.encounters)} encounters • {getMethodLabel(longestHunt.method)}
									</div>
								</div>
							</div>
						</div>
					{/if}
				</div>
			</div>
		</div>

		<!-- Method Statistics -->
		{#if methodStats.length > 0}
			<div class="card bg-base-100 shadow-lg border border-primary/10 mt-6">
				<div class="card-body">
					<h2 class="card-title text-primary mb-4">🎯 Method Breakdown</h2>
					<div class="overflow-x-auto">
						<table class="table table-zebra">
							<thead>
								<tr>
									<th>Method</th>
									<th class="text-right">Shinies</th>
									<th class="text-right">Total Encounters</th>
									<th class="text-right">Avg Encounters</th>
								</tr>
							</thead>
							<tbody>
								{#each methodStats as stat}
									<tr>
										<td>{getMethodLabel(stat.method)}</td>
										<td class="text-right">
											<span class="badge badge-primary">{stat.count}</span>
										</td>
										<td class="text-right">{formatNumber(stat.totalEncounters)}</td>
										<td class="text-right">{formatNumber(stat.averageEncounters)}</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		{/if}

		<!-- Monthly Statistics -->
		{#if monthlyStats.length > 0}
			<div class="card bg-base-100 shadow-lg border border-primary/10 mt-6">
				<div class="card-body">
					<h2 class="card-title text-primary mb-4">📅 Monthly Progress</h2>
					<div class="overflow-x-auto">
						<table class="table table-zebra">
							<thead>
								<tr>
									<th>Month</th>
									<th class="text-right">Shinies Caught</th>
									<th class="text-right">Total Encounters</th>
								</tr>
							</thead>
							<tbody>
								{#each monthlyStats as stat}
									<tr>
										<td>{stat.month}</td>
										<td class="text-right">
											<span class="badge badge-primary">{stat.count}</span>
										</td>
										<td class="text-right">{formatNumber(stat.encounters)}</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		{/if}
	{/if}
</div>
