<script lang="ts">
	import type { BookResult } from '$lib/types/books';
	import { getBookHref } from '$lib/utils/book-links';
	import type { ReadingStatus } from '$lib/server/prisma';
	import ReadingStatusDropdown from './ReadingStatusDropdown.svelte';

	type BookCardBook = Pick<
		BookResult,
		'source' | 'sourceId' | 'title' | 'authorName' | 'coverUrl' | 'firstPublishYear' | 'pageCount' | 'description'
	>;

	let { book, rating, showRemove, onRemove, showStatusDropdown = false, currentStatus }: {
		book: BookCardBook;
		rating?: number;
		showRemove?: boolean;
		onRemove?: () => void;
		showStatusDropdown?: boolean;
		currentStatus?: ReadingStatus | null;
	} = $props();

	const bookUrl = $derived(getBookHref({ source: book.source, sourceId: book.sourceId }));
</script>

<div class="group relative">
	<a href={bookUrl} class="block touch-manipulation">
		<!-- Book cover -->
		<div class="relative mb-4 overflow-hidden rounded-sm bg-[var(--color-paper)]">
			{#if book.coverUrl}
				<div class="book-shadow aspect-[2/3] overflow-hidden">
					<img
						src={book.coverUrl}
						alt={book.title}
						class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
						loading="lazy"
					/>
				</div>
			{:else}
				<div class="book-shadow aspect-[2/3] flex flex-col items-center justify-center border border-[var(--color-border)] bg-gradient-to-br from-[var(--color-paper)] to-[var(--color-parchment)] p-4">
					<svg class="mb-3 h-10 w-10 text-[var(--color-ink-muted)] opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
						<path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
					</svg>
					<span class="text-center font-display text-xs text-[var(--color-ink-muted)] leading-tight line-clamp-3">
						{book.title}
					</span>
				</div>
			{/if}
		</div>

		<!-- Book info -->
		<div>
			<h3 class="font-display text-base font-medium leading-snug text-[var(--color-ink)] line-clamp-2 group-hover:text-[var(--color-burgundy)] transition-colors">
				{book.title}
			</h3>
			{#if book.authorName}
				<p class="mt-1 text-sm text-[var(--color-ink-muted)] line-clamp-1">
					{book.authorName}
				</p>
			{/if}

			<!-- Rating -->
			{#if rating}
				<div class="mt-2 flex items-center gap-0.5">
					{#each Array(5) as _, i}
						<svg
							class="h-3.5 w-3.5 {i < rating ? 'text-[var(--color-gold)]' : 'text-[var(--color-border)]'}"
							fill="currentColor"
							viewBox="0 0 20 20"
						>
							<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
						</svg>
					{/each}
				</div>
			{/if}

			<!-- Reading status dropdown -->
			{#if showStatusDropdown}
				<div class="mt-2">
					<ReadingStatusDropdown {book} {currentStatus} />
				</div>
			{/if}
		</div>
	</a>

	<!-- Remove button -->
	{#if showRemove && onRemove}
		<button
			onclick={(e) => { e.preventDefault(); onRemove(); }}
			class="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[var(--color-ink-muted)] opacity-0 shadow-sm backdrop-blur transition-all hover:bg-white hover:text-red-600 group-hover:opacity-100 touch-manipulation"
			aria-label="Remove from list"
		>
			<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
				<path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
			</svg>
		</button>
	{/if}
</div>
