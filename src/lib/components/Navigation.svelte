<script lang="ts">
	import { page } from '$app/state';
	import { user } from '$lib/firebase/config';
	import { goto } from '$app/navigation';

	const navItems = [
		{ path: '/', label: 'Pokédex', icon: '📖' },
		{ path: '/hunts', label: 'Hunts', icon: '✨' },
		{ path: '/shinies', label: 'Shinies', icon: '💎' },
		{ path: '/stats', label: 'Stats', icon: '📊' },
		{ path: '/tips', label: 'Tips', icon: '💡' }
	];

	async function handleAuth() {
		if ($user) {
			await user.signOut();
			goto('/');
		} else {
			try {
				await user.signInWithGoogle();
			} catch (e) {
				console.error('Auth error:', e);
			}
		}
	}
</script>

<nav class="navbar bg-base-200/80 backdrop-blur-md sticky top-0 z-30 border-b border-primary/20">
	<div class="navbar-start">
		<a href="/" class="btn btn-ghost text-xl font-bold">
			<span class="text-primary">✨ Shiny Hunter</span>
			<span class="text-secondary">Z-A</span>
		</a>
	</div>
	
	<div class="navbar-center hidden lg:flex">
		<ul class="menu menu-horizontal px-1 gap-1">
			{#each navItems as item}
				<li>
					<a 
						href={item.path}
						class="rounded-xl transition-all duration-200 {page.url.pathname === item.path ? 'bg-primary text-primary-content font-semibold' : 'hover:bg-base-300'}"
					>
						<span class="mr-2">{item.icon}</span>
						{item.label}
					</a>
				</li>
			{/each}
		</ul>
	</div>
	
	<div class="navbar-end gap-2">
		{#if $user}
			<div class="dropdown dropdown-end">
				<div tabindex="0" role="button" class="btn btn-ghost btn-circle avatar">
					<div class="w-10 rounded-full ring ring-primary ring-offset-2 ring-offset-base-100">
						<img src={$user.photoURL || '/default-avatar.png'} alt="Profile" />
					</div>
				</div>
				<ul class="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-xl bg-base-200 rounded-box w-52">
					<li class="menu-title">
						<span class="text-primary">{$user.displayName || 'Trainer'}</span>
					</li>
					<li><a href="/" on:click|preventDefault={handleAuth}>Sign Out</a></li>
				</ul>
			</div>
		{:else}
			<button class="btn btn-primary rounded-full gap-2" on:click={handleAuth}>
				<svg class="w-5 h-5" viewBox="0 0 24 24">
					<path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
					<path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
					<path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
					<path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
				</svg>
				Sign In
			</button>
		{/if}
	</div>
</nav>

<!-- Mobile navigation -->
<div class="btm-nav lg:hidden bg-base-200 border-t border-primary/20 z-30">
	{#each navItems as item}
		<a 
			href={item.path}
			class="{page.url.pathname === item.path ? 'text-primary active' : 'text-base-content'}"
		>
			<span class="text-xl">{item.icon}</span>
			<span class="btm-nav-label text-xs">{item.label}</span>
		</a>
	{/each}
</div>
