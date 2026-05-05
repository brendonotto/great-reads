<script lang="ts">
	import ProgressBar from './ProgressBar.svelte';
import { getBookHref } from '$lib/utils/book-links';

	type ReadingBook = {
		id: string;
		bookId: string;
		progressPercent: number | null;
		book: {
			id: string;
			source: 'GOOGLE_BOOKS' | 'OPEN_LIBRARY';
			sourceId: string;
			title: string;
			authorName: string | null;
			coverUrl: string | null;
			pageCount: number | null;
		};
	};

	let { books }: { books: ReadingBook[] } = $props();
</script>

{#if books.length > 0}
	<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
		{#each books as userBook}
			<a
				href={getBookHref({ source: userBook.book.source, sourceId: userBook.book.sourceId })}
				class="card-elegant flex gap-4 p-4 transition-shadow hover:shadow-md"
			>
				<div class="h-24 w-16 flex-shrink-0 overflow-hidden rounded bg-[var(--color-paper)]">
					{#if userBook.book.coverUrl}
						<img
							src={userBook.book.coverUrl}
							alt={userBook.book.title}
							class="h-full w-full object-cover"
						/>
					{:else}
						<div class="flex h-full w-full items-center justify-center bg-[var(--color-parchment)]">
							<svg
								class="h-6 w-6 text-[var(--color-ink-muted)]"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="1.5"
									d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
								/>
							</svg>
						</div>
					{/if}
				</div>
				<div class="flex min-w-0 flex-1 flex-col justify-between">
					<div>
						<h3 class="line-clamp-1 font-display text-base font-medium text-[var(--color-ink)]">
							{userBook.book.title}
						</h3>
						{#if userBook.book.authorName}
							<p class="line-clamp-1 text-sm text-[var(--color-ink-muted)]">{userBook.book.authorName}</p>
						{/if}
					</div>
					<ProgressBar percent={userBook.progressPercent ?? 0} />
				</div>
			</a>
		{/each}
	</div>
{/if}
