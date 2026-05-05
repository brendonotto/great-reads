<script lang="ts">
	import type { PageData } from './$types';
	import BookCard from '$lib/components/BookCard.svelte';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>{data.list.name} - Great Reads</title>
</svelte:head>

<div class="mx-auto max-w-6xl px-4 py-8">
	<div class="mb-8">
		<p class="text-sm text-gray-500">Shared by {data.list.user.name || 'Anonymous'}</p>
		<h1 class="mt-2 text-3xl font-bold text-gray-900">{data.list.name}</h1>
		{#if data.list.description}
			<p class="mt-2 text-gray-600">{data.list.description}</p>
		{/if}
	</div>

	{#if data.list.books.length === 0}
		<p class="text-gray-500">No books in this list yet.</p>
	{:else}
		<div class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
			{#each data.list.books as listBook (listBook.id)}
				<BookCard
					book={{
						source: listBook.book.source,
						sourceId: listBook.book.sourceId,
						title: listBook.book.title,
						authorName: listBook.book.authorName,
						coverUrl: listBook.book.coverUrl,
						firstPublishYear: listBook.book.firstPublishYear,
						pageCount: listBook.book.pageCount,
						description: listBook.book.description
					}}
				/>
			{/each}
		</div>
	{/if}
</div>
