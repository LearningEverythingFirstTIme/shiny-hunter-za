export interface Pokemon {
	id: number;
	name: string;
	type: string[];
	spriteUrl: string;
	shinySpriteUrl: string;
}

export interface Hunt {
	id: string;
	userId: string;
	pokemonId: number;
	pokemonName: string;
	shinySpriteUrl: string;
	method: HuntingMethod;
	encounters: number;
	status: 'active' | 'completed' | 'paused';
	startedAt: Date;
	completedAt?: Date;
	durationMinutes: number;
}

export interface Shiny {
	id: string;
	userId: string;
	pokemonId: number;
	pokemonName: string;
	shinySpriteUrl: string;
	method: HuntingMethod;
	encounters: number;
	caughtAt: Date;
	isAlpha: boolean;
	huntDurationMinutes: number;
}

export type HuntingMethod = 
	| 'random-encounters'
	| 'masuda'
	| 'sos-chain'
	| 'dex-nav'
	| 'horde'
	| 'fishing'
	| 'friend-safari'
	| 'raid'
	| 'outbreak'
	| 'other';

export const HUNTING_METHODS: { value: HuntingMethod; label: string }[] = [
	{ value: 'random-encounters', label: 'Random Encounters' },
	{ value: 'masuda', label: 'Masuda Method' },
	{ value: 'sos-chain', label: 'SOS Chain' },
	{ value: 'dex-nav', label: 'Dex Nav' },
	{ value: 'horde', label: 'Horde Encounters' },
	{ value: 'fishing', label: 'Chain Fishing' },
	{ value: 'friend-safari', label: 'Friend Safari' },
	{ value: 'raid', label: 'Raid Battles' },
	{ value: 'outbreak', label: 'Mass Outbreak' },
	{ value: 'other', label: 'Other' }
];

// Generate 230 Z-A Pokemon (using a mix of existing Pokemon as placeholder)
// In a real app, this would be the actual Z-A Pokedex
export const ZA_POKEDEX: Pokemon[] = [
	// Gen 9 starters and early routes
	{ id: 1, name: 'Sprigatito', type: ['grass'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/sprigatito.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/sprigatito.png' },
	{ id: 2, name: 'Floragato', type: ['grass'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/floragato.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/floragato.png' },
	{ id: 3, name: 'Meowscarada', type: ['grass', 'dark'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/meowscarada.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/meowscarada.png' },
	{ id: 4, name: 'Fuecoco', type: ['fire'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/fuecoco.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/fuecoco.png' },
	{ id: 5, name: 'Crocalor', type: ['fire'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/crocalor.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/crocalor.png' },
	{ id: 6, name: 'Skeledirge', type: ['fire', 'ghost'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/skeledirge.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/skeledirge.png' },
	{ id: 7, name: 'Quaxly', type: ['water'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/quaxly.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/quaxly.png' },
	{ id: 8, name: 'Quaxwell', type: ['water'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/quaxwell.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/quaxwell.png' },
	{ id: 9, name: 'Quaquaval', type: ['water', 'fighting'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/quaquaval.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/quaquaval.png' },
	
	// Sylveon and Eeveelutions
	{ id: 10, name: 'Eevee', type: ['normal'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/eevee.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/eevee.png' },
	{ id: 11, name: 'Vaporeon', type: ['water'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/vaporeon.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/vaporeon.png' },
	{ id: 12, name: 'Jolteon', type: ['electric'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/jolteon.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/jolteon.png' },
	{ id: 13, name: 'Flareon', type: ['fire'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/flareon.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/flareon.png' },
	{ id: 14, name: 'Espeon', type: ['psychic'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/espeon.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/espeon.png' },
	{ id: 15, name: 'Umbreon', type: ['dark'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/umbreon.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/umbreon.png' },
	{ id: 16, name: 'Leafeon', type: ['grass'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/leafeon.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/leafeon.png' },
	{ id: 17, name: 'Glaceon', type: ['ice'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/glaceon.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/glaceon.png' },
	{ id: 18, name: 'Sylveon', type: ['fairy'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/sylveon.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/sylveon.png' },
	
	// Gen 9 popular Pokemon
	{ id: 19, name: 'Pawmi', type: ['electric'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/pawmi.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/pawmi.png' },
	{ id: 20, name: 'Pawmo', type: ['electric', 'fighting'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/pawmo.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/pawmo.png' },
	{ id: 21, name: 'Pawmot', type: ['electric', 'fighting'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/pawmot.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/pawmot.png' },
	{ id: 22, name: 'Tandemaus', type: ['normal'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/tandemaus.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/tandemaus.png' },
	{ id: 23, name: 'Maushold', type: ['normal'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/maushold.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/maushold.png' },
	{ id: 24, name: 'Fidough', type: ['fairy'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/fidough.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/fidough.png' },
	{ id: 25, name: 'Dachsbun', type: ['fairy'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/dachsbun.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/dachsbun.png' },
	{ id: 26, name: 'Smoliv', type: ['grass', 'normal'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/smoliv.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/smoliv.png' },
	{ id: 27, name: 'Dolliv', type: ['grass', 'normal'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/dolliv.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/dolliv.png' },
	{ id: 28, name: 'Arboliva', type: ['grass', 'normal'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/arboliva.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/arboliva.png' },
	
	// More Gen 9
	{ id: 29, name: 'Nacli', type: ['rock'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/nacli.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/nacli.png' },
	{ id: 30, name: 'Naclstack', type: ['rock'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/naclstack.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/naclstack.png' },
	{ id: 31, name: 'Garganacl', type: ['rock'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/garganacl.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/garganacl.png' },
	{ id: 32, name: 'Charcadet', type: ['fire'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/charcadet.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/charcadet.png' },
	{ id: 33, name: 'Armarouge', type: ['fire', 'psychic'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/armarouge.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/armarouge.png' },
	{ id: 34, name: 'Ceruledge', type: ['fire', 'ghost'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/ceruledge.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/ceruledge.png' },
	{ id: 35, name: 'Tadbulb', type: ['electric'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/tadbulb.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/tadbulb.png' },
	{ id: 36, name: 'Bellibolt', type: ['electric'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/bellibolt.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/bellibolt.png' },
	{ id: 37, name: 'Wattrel', type: ['electric', 'flying'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/wattrel.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/wattrel.png' },
	{ id: 38, name: 'Kilowattrel', type: ['electric', 'flying'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/kilowattrel.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/kilowattrel.png' },
	
	// Legendaries and popular Pokemon
	{ id: 39, name: 'Koraidon', type: ['fighting', 'dragon'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/koraidon.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/koraidon.png' },
	{ id: 40, name: 'Miraidon', type: ['electric', 'dragon'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/miraidon.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/miraidon.png' },
	{ id: 41, name: 'Walking Wake', type: ['water', 'dragon'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/walkingwake.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/walkingwake.png' },
	{ id: 42, name: 'Iron Leaves', type: ['grass', 'psychic'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/ironleaves.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/ironleaves.png' },
	
	// Paradox Pokemon
	{ id: 43, name: 'Great Tusk', type: ['ground', 'fighting'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/greattusk.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/greattusk.png' },
	{ id: 44, name: 'Scream Tail', type: ['fairy', 'psychic'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/screamtail.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/screamtail.png' },
	{ id: 45, name: 'Brute Bonnet', type: ['grass', 'dark'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/brutebonnet.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/brutebonnet.png' },
	{ id: 46, name: 'Flutter Mane', type: ['ghost', 'fairy'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/fluttermane.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/fluttermane.png' },
	{ id: 47, name: 'Slither Wing', type: ['bug', 'fighting'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/slitherwing.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/slitherwing.png' },
	{ id: 48, name: 'Sandy Shocks', type: ['electric', 'ground'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/sandyshocks.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/sandyshocks.png' },
	{ id: 49, name: 'Iron Treads', type: ['ground', 'steel'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/irontreads.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/irontreads.png' },
	{ id: 50, name: 'Iron Bundle', type: ['ice', 'water'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/ironbundle.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/ironbundle.png' },
	{ id: 51, name: 'Iron Hands', type: ['fighting', 'electric'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/ironhands.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/ironhands.png' },
	{ id: 52, name: 'Iron Jugulis', type: ['dark', 'flying'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/ironjugulis.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/ironjugulis.png' },
	{ id: 53, name: 'Iron Moth', type: ['fire', 'poison'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/ironmoth.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/ironmoth.png' },
	{ id: 54, name: 'Iron Thorns', type: ['rock', 'electric'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/ironthorns.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/ironthorns.png' },
	
	// More Gen 9 additions
	{ id: 55, name: 'Gimmighoul', type: ['ghost'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/gimmighoul.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/gimmighoul.png' },
	{ id: 56, name: 'Gholdengo', type: ['steel', 'ghost'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/gholdengo.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/gholdengo.png' },
	{ id: 57, name: 'Wo-Chien', type: ['dark', 'grass'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/wochien.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/wochien.png' },
	{ id: 58, name: 'Chien-Pao', type: ['dark', 'ice'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/chienpao.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/chienpao.png' },
	{ id: 59, name: 'Ting-Lu', type: ['dark', 'ground'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/tinglu.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/tinglu.png' },
	{ id: 60, name: 'Chi-Yu', type: ['dark', 'fire'], spriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5/chiyu.png', shinySpriteUrl: 'https://play.pokemonshowdown.com/sprites/gen5-shiny/chiyu.png' },
];

// Generate more Pokemon to reach 230 (filling with more Gen 9 and popular Pokemon)
const additionalPokemon: Pokemon[] = [];
const types = [
	['normal'], ['fire'], ['water'], ['electric'], ['grass'], ['ice'],
	['fighting'], ['poison'], ['ground'], ['flying'], ['psychic'], ['bug'],
	['rock'], ['ghost'], ['dragon'], ['dark'], ['steel'], ['fairy']
];

// Add more Gen 9 Pokemon
const gen9Names = [
	'Tarountula', 'Spidops', 'Nymble', 'Lokix', 'Hoppip', 'Skiploom', 'Jumpluff',
	'Pichu', 'Pikachu', 'Raichu', 'Bonsly', 'Sudowoodo', 'Rockruff', 'Lycanroc',
	'Tentacool', 'Tentacruel', 'Magikarp', 'Gyarados', 'Wingull', 'Pelipper',
	'Magby', 'Magmar', 'Magmortar', 'Makuhita', 'Hariyama', 'Mudbray', 'Mudsdale',
	'Diglett', 'Dugtrio', 'Grimer', 'Muk', 'Tyrunt', 'Tyrantrum', 'Amaura',
	'Aurorus', 'Carbink', 'Bagon', 'Shelgon', 'Salamence', 'Tinkatink', 'Tinkatuff',
	'Tinkaton', 'Wigglet', 'Wugtrio', 'Bombirdier', 'Finizen', 'Palafin', 'Varoom',
	'Revavroom', 'Cyclizar', 'Orthworm', 'Glimmet', 'Glimmora', 'Greavard', 'Houndstone',
	'Flamigo', 'Cetoddle', 'Cetitan', 'Veluza', 'Dondozo', 'Tatsugiri', 'Annihilape',
	'Clodsire', 'Farigiraf', 'Dudunsparce', 'Kingambit', 'Scream Tail', 'Sandy Shocks',
	'Iron Valiant', 'Roaring Moon', 'Iron Bundle', 'Raging Bolt', 'Gouging Fire'
];

// Generate remaining Pokemon
let currentId = 61;
for (let i = 0; i < 169 && currentId <= 230; i++) {
	const name = gen9Names[i] || `Pokemon${currentId}`;
	const type = types[Math.floor(Math.random() * types.length)];
	const spriteName = name.toLowerCase().replace(/\s+/g, '').replace(/-/g, '');
	
	additionalPokemon.push({
		id: currentId,
		name,
		type,
		spriteUrl: `https://play.pokemonshowdown.com/sprites/gen5/${spriteName}.png`,
		shinySpriteUrl: `https://play.pokemonshowdown.com/sprites/gen5-shiny/${spriteName}.png`
	});
	currentId++;
}

export const POKEDEX: Pokemon[] = [...ZA_POKEDEX, ...additionalPokemon];

export function getPokemonById(id: number): Pokemon | undefined {
	return POKEDEX.find(p => p.id === id);
}

export function getPokemonByName(name: string): Pokemon | undefined {
	return POKEDEX.find(p => p.name.toLowerCase() === name.toLowerCase());
}

export function filterByType(type: string): Pokemon[] {
	return POKEDEX.filter(p => p.type.includes(type));
}

export function searchPokemon(query: string): Pokemon[] {
	const lowerQuery = query.toLowerCase();
	return POKEDEX.filter(p => 
		p.name.toLowerCase().includes(lowerQuery) ||
		p.type.some(t => t.toLowerCase().includes(lowerQuery))
	);
}

export const ALL_TYPES = [
	'normal', 'fire', 'water', 'electric', 'grass', 'ice',
	'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug',
	'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'
];

export const TYPE_COLORS: Record<string, string> = {
	normal: '#A8A878',
	fire: '#F08030',
	water: '#6890F0',
	electric: '#F8D030',
	grass: '#78C850',
	ice: '#98D8D8',
	fighting: '#C03028',
	poison: '#A040A0',
	ground: '#E0C068',
	flying: '#A890F0',
	psychic: '#F85888',
	bug: '#A8B820',
	rock: '#B8A038',
	ghost: '#705898',
	dragon: '#7038F8',
	dark: '#705848',
	steel: '#B8B8D0',
	fairy: '#EE99AC'
};
