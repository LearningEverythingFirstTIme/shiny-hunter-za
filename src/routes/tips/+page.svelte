<script lang="ts">
	const tips = [
		{
			id: 'basics',
			title: '✨ Shiny Hunting Basics',
			icon: '💫',
			content: `
				<p class="mb-4">Shiny Pokémon are extremely rare color variants with a 1/4096 base odds in modern games. This app helps you track your hunts and celebrate your victories!</p>
				<h4 class="font-bold mt-4 mb-2">What makes a Pokémon "shiny"?</h4>
				<ul class="list-disc list-inside space-y-1 ml-4">
					<li>Different color palette from regular Pokémon</li>
					<li>Sparkle animation when entering battle</li>
					<li>Star sparkle in the summary screen</li>
					<li>No stat differences - purely cosmetic!</li>
				</ul>
			`
		},
		{
			id: 'methods',
			title: '🎯 Hunting Methods',
			icon: '🎲',
			content: `
				<div class="space-y-4">
					<div class="p-4 bg-base-200 rounded-xl">
						<h4 class="font-bold text-primary">Random Encounters</h4>
						<p class="text-sm">The classic method. Just run around in grass/caves and encounter Pokémon. Best for: Early game, specific location-only Pokémon.</p>
					</div>
					<div class="p-4 bg-base-200 rounded-xl">
						<h4 class="font-bold text-primary">Masuda Method</h4>
						<p class="text-sm">Breed two Pokémon from different language games. Increases odds to 1/683 (1/512 with Shiny Charm). Best for: Perfect IV/nature shinies.</p>
					</div>
					<div class="p-4 bg-base-200 rounded-xl">
						<h4 class="font-bold text-primary">Outbreaks / Mass Outbreaks</h4>
						<p class="text-sm">Defeat or catch multiple of the same Pokémon in a marked outbreak area. Can dramatically increase shiny odds. Best for: Specific target species.</p>
					</div>
					<div class="p-4 bg-base-200 rounded-xl">
						<h4 class="font-bold text-primary">Raid Battles</h4>
						<p class="text-sm">Shiny raids can be found in Tera Raid dens. Shiny odds are the same, but you can see if it's shiny before battling!</p>
					</div>
				</div>
			`
		},
		{
			id: 'odds',
			title: '📊 Shiny Odds',
			icon: '📈',
			content: `
				<table class="table table-zebra w-full mt-4">
					<thead>
						<tr>
							<th>Method</th>
							<th class="text-right">Odds</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td>Base Rate</td>
							<td class="text-right font-mono">1/4096</td>
						</tr>
						<tr>
							<td>With Shiny Charm</td>
							<td class="text-right font-mono">1/1365</td>
						</tr>
						<tr>
							<td>Masuda Method</td>
							<td class="text-right font-mono">1/683</td>
						</tr>
						<tr>
							<td>Masuda + Shiny Charm</td>
							<td class="text-right font-mono">1/512</td>
						</tr>
						<tr>
							<td>Mass Outbreak (60 defeated)</td>
							<td class="text-right font-mono">~1/819</td>
						</tr>
					</tbody>
				</table>
				<p class="mt-4 text-sm text-base-content/70">* Odds may vary in different games. Always check the specific game mechanics for Z-A when released!</p>
			`
		},
		{
			id: 'tips',
			title: '💡 Pro Tips',
			icon: '🧠',
			content: `
				<ul class="space-y-3">
					<li class="flex gap-3">
						<span class="text-2xl">🎯</span>
						<div>
							<strong>Set realistic goals:</strong> Some hunts take thousands of encounters. Don't get discouraged!
						</div>
					</li>
					<li class="flex gap-3">
						<span class="text-2xl">⏰</span>
						<div>
							<strong>Take breaks:</strong> Shiny hunting can be mentally draining. Step away if you're feeling frustrated.
						</div>
					</li>
					<li class="flex gap-3">
						<span class="text-2xl">👀</span>
						<div>
							<strong>Pay attention:</strong> Some shinies are subtle! Listen for the sparkle sound and watch for the star animation.
						</div>
					</li>
					<li class="flex gap-3">
						<span class="text-2xl">💾</span>
						<div>
							<strong>Save often:</strong> Don't lose your progress! Save before long hunting sessions.
						</div>
					</li>
					<li class="flex gap-3">
						<span class="text-2xl">🎵</span>
						<div>
							<strong>Use audio cues:</strong> The shiny sparkle sound is distinct. Play with sound on if possible!
						</div>
					</li>
					<li class="flex gap-3">
						<span class="text-2xl">🎉</span>
						<div>
							<strong>Celebrate every shiny:</strong> Each one is special! Use this app to track and celebrate your achievements.
						</div>
					</li>
				</ul>
			`
		},
		{
			id: 'sylveon',
			title: '🎀 About Sylveon',
			icon: '🎀',
			content: `
				<div class="flex items-center gap-4 mb-4">
					<div class="text-6xl">🎀</div>
					<div>
						<h4 class="font-bold text-primary text-lg">Sylveon</h4>
						<p class="text-sm">The Intertwining Pokémon</p>
						<div class="flex gap-1 mt-1">
							<span class="badge badge-sm" style="background-color: #EE99AC; color: white;">Fairy</span>
						</div>
					</div>
				</div>
				<p class="mb-4">Sylveon is the mascot of this app! This Fairy-type Eeveelution uses its ribbon-like feelers to send a soothing aura that calms fights.</p>
				<h4 class="font-bold mt-4 mb-2">Shiny Sylveon</h4>
				<p>Shiny Sylveon has a beautiful cream/pink color scheme instead of the usual white/pink. The shiny version was the inspiration for this app's color palette!</p>
			`
		}
	];

	let openSection: string | null = 'basics';

	function toggleSection(id: string) {
		openSection = openSection === id ? null : id;
	}
</script>

<div class="container mx-auto px-4 py-6 pb-24">
	<!-- Header -->
	<div class="text-center mb-8">
		<h1 class="text-4xl font-bold text-primary mb-2">💡 Hunting Tips</h1>
		<p class="text-base-content/70">Learn the art of shiny hunting</p>
	</div>

	<!-- Tips Accordion -->
	<div class="space-y-4 max-w-3xl mx-auto">
		{#each tips as tip}
			<div class="card bg-base-100 shadow-lg border border-primary/10 overflow-hidden">
				<button 
					class="card-body p-4 flex flex-row items-center justify-between w-full text-left hover:bg-base-200/50 transition-colors"
					on:click={() => toggleSection(tip.id)}
				>
					<div class="flex items-center gap-3">
						<span class="text-2xl">{tip.icon}</span>
						<h2 class="card-title text-lg">{tip.title}</h2>
					</div>
					<svg 
						class="w-6 h-6 transition-transform {openSection === tip.id ? 'rotate-180' : ''}" 
						fill="none" 
						stroke="currentColor" 
						viewBox="0 0 24 24"
					>
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
					</svg>
				</button>
				
				{#if openSection === tip.id}
					<div class="px-4 pb-4 animate-[fadeIn_0.2s_ease-out]">
						<div class="border-t border-base-200 pt-4">
							{@html tip.content}
						</div>
					</div>
				{/if}
			</div>
		{/each}
	</div>

	<!-- Quick Links -->
	<div class="mt-8 max-w-3xl mx-auto">
		<h2 class="text-xl font-bold text-primary mb-4 text-center">Quick Links</h2>
		<div class="grid grid-cols-2 md:grid-cols-4 gap-4">
			<a href="/" class="btn btn-primary btn-outline rounded-xl h-auto py-4 flex-col">
				<span class="text-2xl mb-1">📖</span>
				<span class="text-sm">Pokédex</span>
			</a>
			<a href="/hunts" class="btn btn-secondary btn-outline rounded-xl h-auto py-4 flex-col">
				<span class="text-2xl mb-1">✨</span>
				<span class="text-sm">Hunts</span>
			</a>
			<a href="/shinies" class="btn btn-accent btn-outline rounded-xl h-auto py-4 flex-col">
				<span class="text-2xl mb-1">💎</span>
				<span class="text-sm">Shinies</span>
			</a>
			<a href="/stats" class="btn btn-success btn-outline rounded-xl h-auto py-4 flex-col">
				<span class="text-2xl mb-1">📊</span>
				<span class="text-sm">Stats</span>
			</a>
		</div>
	</div>
</div>

<style>
	@keyframes fadeIn {
		from {
			opacity: 0;
			transform: translateY(-10px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}
</style>
