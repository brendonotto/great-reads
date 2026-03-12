<script lang="ts">
	import { signIn, signOut } from '@auth/sveltekit/client';
	import type { Session } from '@auth/sveltekit';

	let { session }: { session: Session | null } = $props();

	let menuOpen = $state(false);
	let imageError = $state(false);

	function handleImageError() {
		imageError = true;
	}
</script>

{#if session?.user}
	<div class="relative">
		<button
			onclick={() => (menuOpen = !menuOpen)}
			class="flex items-center gap-3 rounded-sm px-3 py-2 transition-colors hover:bg-[var(--color-paper)] touch-manipulation"
			aria-expanded={menuOpen}
		>
			{#if session.user.image && !imageError}
				<img
					src={session.user.image}
					alt=""
					class="h-8 w-8 rounded-full border border-[var(--color-border)] object-cover"
					onerror={handleImageError}
				/>
			{:else}
				<div class="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-burgundy)] text-sm font-medium text-[var(--color-cream)]">
					{session.user.name?.[0]?.toUpperCase() || 'U'}
				</div>
			{/if}
			<span class="hidden text-sm font-medium text-[var(--color-ink)] sm:block">
				{session.user.name || 'User'}
			</span>
			<svg class="h-4 w-4 text-[var(--color-ink-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
				<path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
			</svg>
		</button>

		{#if menuOpen}
			<div class="absolute right-0 top-full mt-2 w-48 card-elegant py-2 z-50 animate-fade-in">
				<a
					href="/users/{session.user.id}"
					class="block px-4 py-2.5 text-sm text-[var(--color-ink-light)] transition-colors hover:bg-[var(--color-paper)] hover:text-[var(--color-burgundy)]"
					onclick={() => (menuOpen = false)}
				>
					View Profile
				</a>
				<a
					href="/my-books"
					class="block px-4 py-2.5 text-sm text-[var(--color-ink-light)] transition-colors hover:bg-[var(--color-paper)] hover:text-[var(--color-burgundy)]"
					onclick={() => (menuOpen = false)}
				>
					My Library
				</a>
				<a
					href="/lists"
					class="block px-4 py-2.5 text-sm text-[var(--color-ink-light)] transition-colors hover:bg-[var(--color-paper)] hover:text-[var(--color-burgundy)]"
					onclick={() => (menuOpen = false)}
				>
					My Collections
				</a>
				<div class="my-2 border-t border-[var(--color-border-light)]"></div>
				<button
					onclick={() => signOut()}
					class="block w-full px-4 py-2.5 text-left text-sm text-[var(--color-ink-light)] transition-colors hover:bg-[var(--color-paper)] hover:text-[var(--color-burgundy)]"
				>
					Sign Out
				</button>
			</div>
		{/if}
	</div>

	<!-- Click outside to close -->
	{#if menuOpen}
		<button
			class="fixed inset-0 z-40 cursor-default"
			onclick={() => (menuOpen = false)}
			aria-label="Close menu"
		></button>
	{/if}
{:else}
	<a
		href="/signin"
		class="inline-flex items-center gap-2 rounded-sm border border-[var(--color-burgundy)] bg-transparent px-5 py-2.5 text-sm font-medium text-[var(--color-burgundy)] transition-all hover:bg-[var(--color-burgundy)] hover:text-[var(--color-cream)]"
	>
		Sign In
	</a>
{/if}
