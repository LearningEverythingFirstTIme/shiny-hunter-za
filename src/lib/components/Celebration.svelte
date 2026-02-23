<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import confetti from 'canvas-confetti';
	import type { Hunt } from '$lib/data/pokemon';

	export let hunt: Hunt;
	export let onComplete: () => void;

	let showFlash = true;
	let showFloatingText = true;
	let audioContext: AudioContext | null = null;

	const SYLVEON_COLORS = ['#FFB7C5', '#87CEEB', '#FFF8F0', '#FFD700', '#FF69B4'];

	onMount(() => {
		// Play sound effect
		try {
			audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
			playShinyChime();
		} catch (e) {
			console.log('Audio not supported');
		}

		// Trigger confetti
		const duration = 3000;
		const animationEnd = Date.now() + duration;
		const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

		const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

		const interval: any = setInterval(function() {
			const timeLeft = animationEnd - Date.now();

			if (timeLeft <= 0) {
				return clearInterval(interval);
			}

			const particleCount = 50 * (timeLeft / duration);
			
			// Sylveon-themed confetti burst from corners
			confetti({
				...defaults, 
				particleCount,
				origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
				colors: SYLVEON_COLORS,
				shapes: ['circle', 'square'],
				scalar: 1.2
			});
			confetti({
				...defaults, 
				particleCount,
				origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
				colors: SYLVEON_COLORS,
				shapes: ['circle', 'square'],
				scalar: 1.2
			});
		}, 250);

		// Hide flash after animation
		setTimeout(() => {
			showFlash = false;
		}, 500);

		// Hide floating text after animation
		setTimeout(() => {
			showFloatingText = false;
		}, 2500);

		// Auto-dismiss after celebration
		setTimeout(() => {
			onComplete();
		}, 4000);

		return () => {
			clearInterval(interval);
		};
	});

	function playShinyChime() {
		if (!audioContext) return;

		const oscillator = audioContext.createOscillator();
		const gainNode = audioContext.createGain();

		oscillator.connect(gainNode);
		gainNode.connect(audioContext.destination);

		// Create a magical chime sound
		oscillator.type = 'sine';
		oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
		oscillator.frequency.exponentialRampToValueAtTime(1046.5, audioContext.currentTime + 0.1); // C6
		
		gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
		gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);

		oscillator.start(audioContext.currentTime);
		oscillator.stop(audioContext.currentTime + 1);
	}

	function formatDuration(minutes: number): string {
		const hours = Math.floor(minutes / 60);
		const mins = minutes % 60;
		if (hours > 0) {
			return `${hours}h ${mins}m`;
		}
		return `${mins}m`;
	}
</script>

<!-- Screen flash overlay -->
{#if showFlash}
	<div class="fixed inset-0 z-50 animate-flash-gold pointer-events-none"></div>
{/if}

<!-- Celebration overlay -->
<div class="fixed inset-0 z-40 flex items-center justify-center bg-base-100/80 backdrop-blur-sm">
	<div class="relative flex flex-col items-center">
		<!-- Floating +1 SHINY! text -->
		{#if showFloatingText}
			<div class="absolute -top-32 animate-float-up text-6xl font-bold text-primary drop-shadow-lg"
				 style="text-shadow: 0 0 20px rgba(255, 183, 197, 0.8), 0 0 40px rgba(135, 206, 235, 0.6);">
				+1 SHINY!
			</div>
		{/if}

		<!-- Pokemon sprite with pulse animation -->
		<div class="animate-pulse-glow mb-6">
			<img 
				src={hunt.shinySpriteUrl} 
				alt={hunt.pokemonName}
				class="w-48 h-48 object-contain shiny-sprite"
			/>
		</div>

		<!-- Hunt stats -->
		<div class="bg-base-200/90 rounded-2xl p-6 shadow-xl text-center border-2 border-primary/30">
			<h2 class="text-3xl font-bold text-primary mb-2">Shiny {hunt.pokemonName}!</h2>
			<div class="grid grid-cols-2 gap-4 text-base-content">
				<div class="bg-base-100 rounded-xl p-3">
					<p class="text-sm opacity-70">Encounters</p>
					<p class="text-2xl font-bold">{hunt.encounters.toLocaleString()}</p>
				</div>
				<div class="bg-base-100 rounded-xl p-3">
					<p class="text-sm opacity-70">Hunt Duration</p>
					<p class="text-2xl font-bold">{formatDuration(hunt.durationMinutes)}</p>
				</div>
			</div>
		</div>

		<!-- Dismiss button -->
		<button 
			class="btn btn-primary mt-6 rounded-full px-8"
			on:click={onComplete}
		>
			Continue Hunting
		</button>
	</div>
</div>
