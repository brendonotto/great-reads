<script lang="ts">
	import type { Session } from '@auth/sveltekit';

	interface List {
		id: string;
		name: string;
	}

	let { bookId, session }: { bookId: string; session: Session } = $props();

	let lists = $state<List[]>([]);
	let isOpen = $state(false);
	let isLoading = $state(true);
	let error = $state<string | null>(null);
	let successMessage = $state<string | null>(null);
	let addingToListId = $state<string | null>(null);

	async function fetchLists() {
		try {
			const response = await fetch('/api/lists');
			if (!response.ok) {
				throw new Error('Failed to fetch lists');
			}
			lists = await response.json();
		} catch (e) {
			error = 'Failed to load lists';
		} finally {
			isLoading = false;
		}
	}

	async function addToList(listId: string, listName: string) {
		addingToListId = listId;
		error = null;
		successMessage = null;

		try {
			const response = await fetch(`/api/lists/${listId}/books`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ bookId })
			});

			if (!response.ok) {
				const data = await response.json();
				throw new Error(data.error || 'Failed to add book to list');
			}

			successMessage = `Added to ${listName}`;
			isOpen = false;
			setTimeout(() => (successMessage = null), 3000);
		} catch (e) {
			error = e instanceof Error ? e.message : 'Failed to add book to list';
		} finally {
			addingToListId = null;
		}
	}

	function toggleDropdown() {
		isOpen = !isOpen;
		if (isOpen && lists.length === 0 && !error) {
			fetchLists();
		}
	}

	function handleClickOutside(event: MouseEvent) {
		const target = event.target as HTMLElement;
		if (!target.closest('.add-to-list-dropdown')) {
			isOpen = false;
		}
	}
</script>

<svelte:window onclick={handleClickOutside} />

<div class="add-to-list-dropdown relative inline-block">
	<button
		type="button"
		onclick={toggleDropdown}
		class="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
	>
		<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
		</svg>
		Add to List
		<svg
			class="h-4 w-4 transition-transform {isOpen ? 'rotate-180' : ''}"
			fill="none"
			viewBox="0 0 24 24"
			stroke="currentColor"
		>
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
		</svg>
	</button>

	{#if isOpen}
		<div
			class="absolute left-0 z-10 mt-2 w-56 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5"
		>
			<div class="py-1">
				{#if isLoading}
					<div class="px-4 py-2 text-sm text-gray-500">Loading lists...</div>
				{:else if error}
					<div class="px-4 py-2 text-sm text-red-600">{error}</div>
				{:else if lists.length === 0}
					<div class="px-4 py-2 text-sm text-gray-500">No lists found</div>
				{:else}
					{#each lists as list}
						<button
							type="button"
							onclick={() => addToList(list.id, list.name)}
							disabled={addingToListId === list.id}
							class="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 disabled:opacity-50"
						>
							{#if addingToListId === list.id}
								Adding...
							{:else}
								{list.name}
							{/if}
						</button>
					{/each}
				{/if}
			</div>
		</div>
	{/if}

	{#if successMessage}
		<div class="absolute left-0 mt-2 rounded-md bg-green-50 px-3 py-2 text-sm text-green-700">
			{successMessage}
		</div>
	{/if}
</div>
