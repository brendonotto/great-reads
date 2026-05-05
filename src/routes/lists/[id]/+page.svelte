<script lang="ts">
	import type { PageData } from './$types';
	import BookCard from '$lib/components/BookCard.svelte';
	import { dndzone, type DndEvent } from 'svelte-dnd-action';
	import { flip } from 'svelte/animate';

	let { data }: { data: PageData } = $props();

	let removedBookIds = $state<string[]>([]);
	let items = $state(data.list.books.filter((lb) => !removedBookIds.includes(lb.bookId)));
	let isDragging = $state(false);

	$effect(() => {
		items = data.list.books.filter((lb) => !removedBookIds.includes(lb.bookId));
	});

	function handleDndConsider(e: CustomEvent<DndEvent<(typeof items)[0]>>) {
		items = e.detail.items;
		isDragging = true;
	}

	async function handleDndFinalize(e: CustomEvent<DndEvent<(typeof items)[0]>>) {
		items = e.detail.items;
		isDragging = false;

		const bookIds = items.map((item) => item.bookId);
		await fetch(`/api/lists/${data.list.id}/reorder`, {
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ bookIds })
		});
	}

	let showShareModal = $state(false);
	let shareUrl = $state('');
	let copied = $state(false);
	let sharing = $state(false);

	async function removeBook(bookId: string) {
		const response = await fetch(`/api/lists/${data.list.id}/books/${bookId}`, {
			method: 'DELETE'
		});

		if (response.ok) {
			removedBookIds = [...removedBookIds, bookId];
			items = items.filter((lb) => lb.bookId !== bookId);
		}
	}

	async function shareList() {
		sharing = true;
		try {
			const response = await fetch(`/api/lists/${data.list.id}/share`, {
				method: 'POST'
			});

			if (response.ok) {
				const result = await response.json();
				shareUrl = `${window.location.origin}${result.shareUrl}`;
				showShareModal = true;
			}
		} finally {
			sharing = false;
		}
	}

	async function copyLink() {
		await navigator.clipboard.writeText(shareUrl);
		copied = true;
		setTimeout(() => (copied = false), 2000);
	}

	function closeModal() {
		showShareModal = false;
		copied = false;
	}
</script>

<svelte:head>
	<title>{data.list.name} - Great Reads</title>
</svelte:head>

<div class="mx-auto max-w-6xl px-4 py-8">
	<div class="mb-8">
		<a href="/lists" class="text-sm text-blue-600 hover:underline">&larr; Back to Lists</a>
		<div class="mt-2 flex items-start justify-between gap-4">
			<div>
				<h1 class="text-3xl font-bold text-gray-900">{data.list.name}</h1>
				{#if data.list.description}
					<p class="mt-2 text-gray-600">{data.list.description}</p>
				{/if}
			</div>
			<button
				type="button"
				onclick={shareList}
				disabled={sharing}
				class="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 min-h-11 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50 touch-manipulation"
			>
				<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
				</svg>
				{sharing ? 'Sharing...' : 'Share'}
			</button>
		</div>
	</div>

	{#if items.length === 0}
		<p class="text-gray-500">No books in this list yet.</p>
	{:else}
		<div
			class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
			use:dndzone={{ items, flipDurationMs: 200, dropTargetStyle: {} }}
			onconsider={handleDndConsider}
			onfinalize={handleDndFinalize}
		>
			{#each items as listBook (listBook.id)}
				<div class="relative" animate:flip={{ duration: 200 }}>
					<div
						class="absolute top-2 left-2 z-10 flex min-h-11 min-w-11 cursor-grab items-center justify-center rounded-full bg-white/90 text-gray-400 shadow-sm transition-colors hover:bg-gray-100 hover:text-gray-600 active:cursor-grabbing touch-manipulation"
						title="Drag to reorder"
					>
						<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8h16M4 16h16" />
						</svg>
					</div>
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
						showStatusDropdown={true}
					/>
					<button
						type="button"
						onclick={() => removeBook(listBook.bookId)}
						class="absolute top-2 right-2 z-10 flex min-h-11 min-w-11 items-center justify-center rounded-full bg-white/90 text-gray-500 shadow-sm transition-colors hover:bg-red-100 hover:text-red-600 touch-manipulation"
						title="Remove from list"
					>
						<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
						</svg>
					</button>
				</div>
			{/each}
		</div>
	{/if}
</div>

{#if showShareModal}
	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
		onclick={closeModal}
		onkeydown={(e) => e.key === 'Escape' && closeModal()}
		role="dialog"
		aria-modal="true"
		aria-labelledby="share-dialog-title"
		tabindex="-1"
	>
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div class="mx-4 w-full max-w-md rounded-lg bg-white p-6 shadow-xl" onclick={(e) => e.stopPropagation()} onkeydown={(e) => e.stopPropagation()}>
			<div class="mb-4 flex items-center justify-between">
				<h2 id="share-dialog-title" class="text-lg font-semibold text-gray-900">Share List</h2>
				<button
					type="button"
					onclick={closeModal}
					class="text-gray-400 hover:text-gray-600"
					aria-label="Close dialog"
				>
					<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
					</svg>
				</button>
			</div>
			<p class="mb-4 text-sm text-gray-600">Anyone with this link can view your list.</p>
			<div class="flex gap-2">
				<input
					type="text"
					readonly
					value={shareUrl}
					class="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700"
				/>
				<button
					type="button"
					onclick={copyLink}
					class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
				>
					{copied ? 'Copied!' : 'Copy link'}
				</button>
			</div>
		</div>
	</div>
{/if}
