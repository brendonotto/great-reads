<script lang="ts">
	import type { Session } from '@auth/sveltekit';
	import UserMenu from './UserMenu.svelte';

	let { session }: { session: Session | null } = $props();

	let mobileMenuOpen = $state(false);

	const navLinks = [
		{ href: '/', label: 'Home' },
		{ href: '/search', label: 'Discover' },
		{ href: '/my-books', label: 'My Library' },
		{ href: '/lists', label: 'Collections' },
		{ href: '/feed', label: 'Feed' }
	];
</script>

<header class="border-b border-[var(--color-border-light)] bg-[var(--color-cream)]">
	<div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
		<div class="flex items-center gap-12">
			<a href="/" class="group flex items-center gap-3">
				<svg class="h-8 w-8 text-[var(--color-burgundy)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
					<path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
				</svg>
				<span class="font-display text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
					Great Reads
				</span>
			</a>

			<nav class="hidden items-center gap-8 md:flex">
				{#each navLinks as link}
					<a
						href={link.href}
						class="min-h-11 flex items-center text-[0.9375rem] font-normal text-[var(--color-ink-light)] transition-colors duration-200 hover:text-[var(--color-burgundy)] touch-manipulation"
					>
						{link.label}
					</a>
				{/each}
			</nav>
		</div>

		<div class="hidden md:block">
			<UserMenu {session} />
		</div>

		<button
			class="flex min-h-11 min-w-11 items-center justify-center rounded text-[var(--color-ink-light)] hover:bg-[var(--color-paper)] hover:text-[var(--color-burgundy)] touch-manipulation transition-colors md:hidden"
			onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
			aria-label="Toggle menu"
			aria-expanded={mobileMenuOpen}
		>
			{#if mobileMenuOpen}
				<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
					<path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
				</svg>
			{:else}
				<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
					<path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
				</svg>
			{/if}
		</button>
	</div>

	{#if mobileMenuOpen}
		<div class="border-t border-[var(--color-border-light)] bg-[var(--color-cream)] px-6 py-6 md:hidden animate-fade-in">
			<nav class="flex flex-col gap-1">
				{#each navLinks as link}
					<a
						href={link.href}
						class="min-h-12 flex items-center px-3 rounded text-[var(--color-ink-light)] transition-colors hover:bg-[var(--color-paper)] hover:text-[var(--color-burgundy)] touch-manipulation"
						onclick={() => (mobileMenuOpen = false)}
					>
						{link.label}
					</a>
				{/each}
			</nav>
			<div class="mt-6 border-t border-[var(--color-border-light)] pt-6">
				<UserMenu {session} />
			</div>
		</div>
	{/if}
</header>
