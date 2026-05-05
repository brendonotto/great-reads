<script lang="ts">
	import { getBookHref } from '$lib/utils/book-links';

	type FeedItemData = {
		id: string;
		user: {
			id: string;
			name: string | null;
			image: string | null;
		};
		book: {
			id: string;
			title: string;
			coverUrl: string | null;
			source: 'GOOGLE_BOOKS' | 'OPEN_LIBRARY';
			sourceId: string;
		};
		status: 'TO_READ' | 'READING' | 'COMPLETED';
		rating: number | null;
		updatedAt: string;
	};

	let { item }: { item: FeedItemData } = $props();

	function getActionText(status: string, rating: number | null): string {
		if (rating) {
			return `rated ${rating} star${rating === 1 ? '' : 's'}`;
		}
		switch (status) {
			case 'TO_READ':
				return 'wants to read';
			case 'READING':
				return 'started reading';
			case 'COMPLETED':
				return 'finished';
			default:
				return 'updated';
		}
	}

	function getRelativeTime(dateString: string): string {
		const date = new Date(dateString);
		const now = new Date();
		const diffMs = now.getTime() - date.getTime();
		const diffSeconds = Math.floor(diffMs / 1000);
		const diffMinutes = Math.floor(diffSeconds / 60);
		const diffHours = Math.floor(diffMinutes / 60);
		const diffDays = Math.floor(diffHours / 24);
		const diffWeeks = Math.floor(diffDays / 7);
		const diffMonths = Math.floor(diffDays / 30);

		if (diffSeconds < 60) return 'just now';
		if (diffMinutes < 60) return `${diffMinutes} minute${diffMinutes === 1 ? '' : 's'} ago`;
		if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;
		if (diffDays < 7) return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`;
		if (diffWeeks < 4) return `${diffWeeks} week${diffWeeks === 1 ? '' : 's'} ago`;
		return `${diffMonths} month${diffMonths === 1 ? '' : 's'} ago`;
	}
</script>

<div class="flex gap-3 rounded-lg border border-gray-200 bg-white p-3 shadow-sm sm:gap-4 sm:p-4">
	<a href={getBookHref({ source: item.book.source, sourceId: item.book.sourceId })} class="shrink-0 touch-manipulation">
		{#if item.book.coverUrl}
			<img
				src={item.book.coverUrl}
				alt={item.book.title}
				class="h-20 w-14 rounded object-cover"
			/>
		{:else}
			<div class="flex h-20 w-14 items-center justify-center rounded bg-gray-200">
				<svg class="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="1.5"
						d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
					/>
				</svg>
			</div>
		{/if}
	</a>

	<div class="flex flex-1 flex-col">
		<div class="flex items-start gap-2">
			{#if item.user.image}
				<img
					src={item.user.image}
					alt={item.user.name || 'User'}
					class="h-8 w-8 rounded-full"
				/>
			{:else}
				<div class="flex h-8 w-8 items-center justify-center rounded-full bg-gray-300">
					<svg class="h-4 w-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
					</svg>
				</div>
			{/if}
			<div class="flex-1">
				<p class="text-sm text-gray-900">
					<span class="font-medium">{item.user.name || 'Anonymous'}</span>
					<span class="text-gray-600"> {getActionText(item.status, item.rating)} </span>
					<a
						href={getBookHref({ source: item.book.source, sourceId: item.book.sourceId })}
						class="font-medium text-blue-600 hover:underline"
					>
						{item.book.title}
					</a>
				</p>
				{#if item.rating}
					<div class="mt-1 flex gap-0.5">
						{#each [1, 2, 3, 4, 5] as star}
							<span class={star <= item.rating ? 'text-yellow-400' : 'text-gray-300'}>★</span>
						{/each}
					</div>
				{/if}
				<p class="mt-1 text-xs text-gray-500">{getRelativeTime(item.updatedAt)}</p>
			</div>
		</div>
	</div>
</div>
