import { writable, derived } from 'svelte/store';
import type { Hunt, Shiny } from '$lib/data/pokemon';

// Active hunts store
export const hunts = writable<Hunt[]>([]);
export const shinies = writable<Shiny[]>([]);

// Derived stores for statistics
export const totalEncounters = derived(hunts, $hunts => 
	$hunts.reduce((sum, hunt) => sum + hunt.encounters, 0)
);

export const totalShinies = derived(shinies, $shinies => $shinies.length);

export const averageEncounters = derived([hunts, shinies], ([$hunts, $shinies]) => {
	if ($shinies.length === 0) return 0;
	const total = $shinies.reduce((sum, shiny) => sum + shiny.encounters, 0);
	return Math.round(total / $shinies.length);
});

export const longestHunt = derived(shinies, $shinies => {
	if ($shinies.length === 0) return null;
	return $shinies.reduce((max, shiny) => 
		shiny.encounters > max.encounters ? shiny : max
	);
});

export const shortestHunt = derived(shinies, $shinies => {
	if ($shinies.length === 0) return null;
	return $shinies.reduce((min, shiny) => 
		shiny.encounters < min.encounters ? shiny : min
	);
});

export const activeHuntsCount = derived(hunts, $hunts => 
	$hunts.filter(h => h.status === 'active').length
);

export const huntsByMethod = derived(shinies, $shinies => {
	const methodCounts: Record<string, { count: number; totalEncounters: number }> = {};
	$shinies.forEach(shiny => {
		if (!methodCounts[shiny.method]) {
			methodCounts[shiny.method] = { count: 0, totalEncounters: 0 };
		}
		methodCounts[shiny.method].count++;
		methodCounts[shiny.method].totalEncounters += shiny.encounters;
	});
	return methodCounts;
});

export const recentShinies = derived(shinies, $shinies => 
	$shinies.slice(0, 5)
);

export const searchQuery = writable('');
export const selectedType = writable<string | null>(null);
export const showShinySprites = writable(false);
