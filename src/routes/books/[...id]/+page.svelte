<script lang="ts">
	import AddToListDropdown from '$lib/components/AddToListDropdown.svelte';
	import StarRating from '$lib/components/StarRating.svelte';
	import NotesEditor from '$lib/components/NotesEditor.svelte';
	import StatusBadge from '$lib/components/StatusBadge.svelte';
	import ProgressEditor from '$lib/components/ProgressEditor.svelte';

	let { data } = $props();

	let book = $derived(data.book);
	let session = $derived(data.session);
	let userBook = $derived(data.userBook);
	let localUserBook = $state<typeof data.userBook | null>(null);
	let largeCoverUrl = $derived(book.coverUrl?.replace('-M.jpg', '-L.jpg') ?? null);

	let currentUserBook = $derived(localUserBook ?? userBook);

	async function handleRatingChange(newRating: number) {
		const response = await fetch(`/api/user-books/${book.id}`, {
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ rating: newRating })
		});

		if (response.ok) {
			const updated = await response.json();
			localUserBook = updated;
		}
	}
</script>

<svelte:head>
	<title>{book.title} | Great Reads</title>
</svelte:head>

<div class="mx-auto max-w-4xl px-4 py-8">
	<div class="flex flex-col gap-8 md:flex-row">
		<div class="flex-shrink-0">
			{#if largeCoverUrl}
				<img
					src={largeCoverUrl}
					alt="Cover of {book.title}"
					class="h-auto w-full max-w-xs rounded-lg shadow-lg md:w-64"
				/>
			{:else}
				<div
					class="flex h-96 w-full max-w-xs items-center justify-center rounded-lg bg-gray-200 text-gray-500 md:w-64"
				>
					<svg class="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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

		<div class="flex-1">
			<div class="flex flex-wrap items-center gap-3">
				<h1 class="text-3xl font-bold text-gray-900">{book.title}</h1>
				{#if currentUserBook && (currentUserBook.status === 'READING' || currentUserBook.status === 'COMPLETED')}
					<StatusBadge status={currentUserBook.status} />
				{/if}
			</div>

			{#if book.authorName}
				<p class="mt-2 text-lg text-gray-600">by {book.authorName}</p>
			{/if}

			{#if book.description}
				<div class="mt-6">
					<p class="text-[var(--color-ink-light)] leading-relaxed whitespace-pre-line">{book.description}</p>
				</div>
			{/if}

			<div class="mt-4 flex flex-wrap gap-4 text-sm text-gray-500">
				{#if book.firstPublishYear}
					<div class="flex items-center gap-1">
						<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
							/>
						</svg>
						<span>First published {book.firstPublishYear}</span>
					</div>
				{/if}

				{#if book.pageCount}
					<div class="flex items-center gap-1">
						<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
							/>
						</svg>
						<span>{book.pageCount} pages</span>
					</div>
				{/if}
			</div>

			{#if session}
				<div class="mt-6">
					<AddToListDropdown bookId={book.id} {session} />
				</div>
			{/if}

			{#if currentUserBook}
				<div class="mt-8 space-y-6 border-t border-gray-200 pt-6">
					{#if currentUserBook.status === 'READING'}
						<div>
							<h3 class="text-sm font-medium text-gray-700">Reading Progress</h3>
							<div class="mt-2">
								<ProgressEditor 
									bookId={book.id}
									pageCount={book.pageCount}
									initialProgressPages={currentUserBook.progressPages}
									initialProgressPercent={currentUserBook.progressPercent}
								/>
							</div>
						</div>
					{/if}

					<div>
						<h3 class="text-sm font-medium text-gray-700">Your Rating</h3>
						<div class="mt-2">
							<StarRating rating={currentUserBook.rating ?? 0} onRatingChange={handleRatingChange} />
						</div>
					</div>

					<div>
						<h3 class="text-sm font-medium text-gray-700">Your Notes</h3>
						<div class="mt-2">
							<NotesEditor bookId={book.id} initialNotes={currentUserBook.notes ?? ''} />
						</div>
					</div>
				</div>
			{/if}
		</div>
	</div>
</div>
