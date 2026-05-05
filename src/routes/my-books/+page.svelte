<script lang="ts">
	// TODO: Consider adding pull-to-refresh for mobile using a library like svelte-pull-to-refresh
	import StatusBadge from '$lib/components/StatusBadge.svelte';
	import { getBookHref } from '$lib/utils/book-links';
	import type { ReadingStatus } from '$lib/server/prisma';
	import { invalidateAll } from '$app/navigation';

	let { data } = $props();

	type TabFilter = 'all' | ReadingStatus;
	let activeTab = $state<TabFilter>('all');

	const tabs: { value: TabFilter; label: string }[] = [
		{ value: 'all', label: 'All' },
		{ value: 'TO_READ', label: 'To Read' },
		{ value: 'READING', label: 'Reading' },
		{ value: 'COMPLETED', label: 'Completed' }
	];

	const filteredBooks = $derived(
		activeTab === 'all'
			? data.userBooks
			: data.userBooks.filter((ub) => ub.status === activeTab)
	);

	const counts = $derived({
		all: data.userBooks.length,
		TO_READ: data.userBooks.filter((ub) => ub.status === 'TO_READ').length,
		READING: data.userBooks.filter((ub) => ub.status === 'READING').length,
		COMPLETED: data.userBooks.filter((ub) => ub.status === 'COMPLETED').length
	});
</script>

<svelte:head>
	<title>My Books | Great Reads</title>
</svelte:head>

<div>
	<h1 class="mb-6 text-2xl font-bold text-gray-900">My Books</h1>

	<div class="mb-6 border-b border-gray-200">
		<nav class="-mb-px flex gap-4">
			{#each tabs as tab}
				<button
					type="button"
					onclick={() => (activeTab = tab.value)}
					class="border-b-2 px-2 py-3 min-h-11 text-sm font-medium transition-colors touch-manipulation
						{activeTab === tab.value
						? 'border-blue-600 text-blue-600'
						: 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'}"
				>
					{tab.label}
					<span
						class="ml-1.5 rounded-full px-2 py-0.5 text-xs
							{activeTab === tab.value ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}"
					>
						{counts[tab.value]}
					</span>
				</button>
			{/each}
		</nav>
	</div>

	{#if filteredBooks.length === 0}
		<div class="py-12 text-center text-gray-500">
			{#if activeTab === 'all'}
				You haven't added any books yet. Search for books to get started!
			{:else}
				No books in this category.
			{/if}
		</div>
	{:else}
		<div class="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
			{#each filteredBooks as userBook (userBook.id)}
				<a
					href={getBookHref({ source: userBook.book.source, sourceId: userBook.book.sourceId })}
					class="group flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md touch-manipulation"
				>
					<div class="aspect-[2/3] w-full bg-gray-100">
						{#if userBook.book.coverUrl}
							<img
								src={userBook.book.coverUrl}
								alt={userBook.book.title}
								class="h-full w-full object-cover"
							/>
						{:else}
							<div class="flex h-full w-full items-center justify-center bg-gray-200">
								<svg
									class="h-12 w-12 text-gray-400"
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
					<div class="flex flex-1 flex-col p-3">
						<div class="mb-2">
							<StatusBadge status={userBook.status} />
						</div>
						<h3
							class="line-clamp-2 text-sm font-medium text-gray-900 group-hover:text-blue-600"
						>
							{userBook.book.title}
						</h3>
						{#if userBook.book.authorName}
							<p class="mt-1 line-clamp-1 text-xs text-gray-600">{userBook.book.authorName}</p>
						{/if}
					</div>
				</a>
			{/each}
		</div>
	{/if}
</div>
