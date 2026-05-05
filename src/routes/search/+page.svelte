<script lang="ts">
	import SearchInput from '$lib/components/SearchInput.svelte';
	import BookCard from '$lib/components/BookCard.svelte';
	import type { BookResult } from '$lib/types/books';

	let { data } = $props();

	let results = $state<BookResult[]>([]);
	let loading = $state(false);
	let error = $state<string | null>(null);
	let hasSearched = $state(false);

	const isAuthenticated = $derived(!!data.session);

	async function handleSearch(query: string) {
		if (!query.trim()) {
			results = [];
			hasSearched = false;
			error = null;
			return;
		}

		loading = true;
		error = null;
		hasSearched = true;

		try {
			const response = await fetch(`/api/books/search?q=${encodeURIComponent(query)}`);
			if (!response.ok) {
				const data = await response.json();
				throw new Error(data.error || 'Failed to search books');
			}
			results = await response.json();
		} catch (err) {
			error = err instanceof Error ? err.message : 'An error occurred';
			results = [];
		} finally {
			loading = false;
		}
	}
</script>

<svelte:head>
	<title>Discover Books | Great Reads</title>
</svelte:head>

<div class="texture-paper min-h-[calc(100vh-200px)]">
	<!-- Header -->
	<div class="mb-12 text-center animate-fade-in">
		<h1 class="font-display text-4xl font-semibold text-[var(--color-ink)] md:text-5xl">
			Discover Books
		</h1>
		<p class="mt-3 text-[var(--color-ink-light)]">
			Search millions of titles powered by Google Books
		</p>
	</div>

	<!-- Search -->
	<div class="mx-auto max-w-2xl mb-12 animate-fade-in-up animation-delay-100">
		<SearchInput onSearch={handleSearch} />
	</div>

	<!-- Results -->
	{#if loading}
		<div class="flex flex-col items-center justify-center py-16 animate-fade-in">
			<div class="relative">
				<div class="h-12 w-12 rounded-full border-2 border-[var(--color-border)]"></div>
				<div class="absolute inset-0 h-12 w-12 rounded-full border-2 border-transparent border-t-[var(--color-burgundy)] animate-spin"></div>
			</div>
			<p class="mt-4 font-display text-[var(--color-ink-muted)] italic">Searching the library...</p>
		</div>
	{:else if error}
		<div class="mx-auto max-w-md rounded border border-red-200 bg-red-50 p-6 text-center animate-fade-in">
			<p class="text-red-800">{error}</p>
		</div>
	{:else if hasSearched && results.length === 0}
		<div class="py-16 text-center animate-fade-in">
			<svg class="mx-auto h-16 w-16 text-[var(--color-border)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
				<path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
			</svg>
			<p class="mt-4 font-display text-xl text-[var(--color-ink-muted)]">No books found</p>
			<p class="mt-2 text-sm text-[var(--color-ink-muted)]">Try a different search term</p>
		</div>
	{:else if results.length > 0}
		<div class="animate-fade-in-up animation-delay-200">
			<p class="mb-6 text-sm text-[var(--color-ink-muted)]">
				Found {results.length} {results.length === 1 ? 'book' : 'books'}
			</p>
			<div class="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
				{#each results as book, i (`${book.source}:${book.sourceId}`)}
					<div class="animate-fade-in-up" style="animation-delay: {Math.min(i * 50, 300)}ms">
						<BookCard {book} showStatusDropdown={isAuthenticated} />
					</div>
				{/each}
			</div>
		</div>
	{:else}
		<!-- Empty state before search -->
		<div class="py-16 text-center animate-fade-in-up animation-delay-200">
			<div class="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-paper)]">
				<svg class="h-12 w-12 text-[var(--color-ink-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
					<path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
				</svg>
			</div>
			<p class="font-display text-2xl text-[var(--color-ink)]">Find your next great read</p>
			<p class="mt-2 text-[var(--color-ink-muted)]">Search by title, author, or subject</p>
		</div>
	{/if}
</div>
