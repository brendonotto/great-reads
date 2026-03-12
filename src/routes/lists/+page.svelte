<script lang="ts">
	import ListCard from '$lib/components/ListCard.svelte';
	import { invalidateAll } from '$app/navigation';

	let { data } = $props();

	let showCreateModal = $state(false);
	let showRenameModal = $state(false);
	let showDeleteConfirm = $state(false);
	let newListName = $state('');
	let editingListId = $state<string | null>(null);
	let editingListName = $state('');
	let deletingListId = $state<string | null>(null);
	let deletingListName = $state('');
	let loading = $state(false);
	let error = $state<string | null>(null);

	async function createList() {
		if (!newListName.trim()) return;

		loading = true;
		error = null;

		try {
			const response = await fetch('/api/lists', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name: newListName.trim() })
			});

			if (!response.ok) {
				const data = await response.json();
				throw new Error(data.error || 'Failed to create list');
			}

			showCreateModal = false;
			newListName = '';
			await invalidateAll();
		} catch (err) {
			error = err instanceof Error ? err.message : 'An error occurred';
		} finally {
			loading = false;
		}
	}

	function openRenameModal(id: string) {
		const list = data.lists.find((l) => l.id === id);
		if (list) {
			editingListId = id;
			editingListName = list.name;
			showRenameModal = true;
		}
	}

	async function renameList() {
		if (!editingListId || !editingListName.trim()) return;

		loading = true;
		error = null;

		try {
			const response = await fetch(`/api/lists/${editingListId}`, {
				method: 'PATCH',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name: editingListName.trim() })
			});

			if (!response.ok) {
				const data = await response.json();
				throw new Error(data.error || 'Failed to rename list');
			}

			showRenameModal = false;
			editingListId = null;
			editingListName = '';
			await invalidateAll();
		} catch (err) {
			error = err instanceof Error ? err.message : 'An error occurred';
		} finally {
			loading = false;
		}
	}

	function openDeleteConfirm(id: string) {
		const list = data.lists.find((l) => l.id === id);
		if (list) {
			deletingListId = id;
			deletingListName = list.name;
			showDeleteConfirm = true;
		}
	}

	async function deleteList() {
		if (!deletingListId) return;

		loading = true;
		error = null;

		try {
			const response = await fetch(`/api/lists/${deletingListId}`, {
				method: 'DELETE'
			});

			if (!response.ok) {
				const data = await response.json();
				throw new Error(data.error || 'Failed to delete list');
			}

			showDeleteConfirm = false;
			deletingListId = null;
			deletingListName = '';
			await invalidateAll();
		} catch (err) {
			error = err instanceof Error ? err.message : 'An error occurred';
		} finally {
			loading = false;
		}
	}

	function closeModals() {
		showCreateModal = false;
		showRenameModal = false;
		showDeleteConfirm = false;
		newListName = '';
		editingListId = null;
		editingListName = '';
		deletingListId = null;
		deletingListName = '';
		error = null;
	}
</script>

<svelte:head>
	<title>My Lists | Great Reads</title>
</svelte:head>

<div>
	<div class="mb-6 flex items-center justify-between">
		<h1 class="text-2xl font-bold text-gray-900">My Lists</h1>
		<button
			type="button"
			onclick={() => (showCreateModal = true)}
			class="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
		>
			<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
				<path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
			</svg>
			New List
		</button>
	</div>

	{#if data.lists.length === 0}
		<div class="py-12 text-center text-gray-500">
			You don't have any lists yet. Create one to get started!
		</div>
	{:else}
		<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each data.lists as list (list.id)}
				<ListCard
					id={list.id}
					name={list.name}
					bookCount={list._count.books}
					isDefault={list.isDefault}
					onEdit={openRenameModal}
					onDelete={openDeleteConfirm}
				/>
			{/each}
		</div>
	{/if}
</div>

{#if showCreateModal}
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
		role="dialog"
		aria-modal="true"
	>
		<div class="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
			<h2 class="mb-4 text-lg font-semibold text-gray-900">Create New List</h2>

			{#if error}
				<div class="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>
			{/if}

			<form
				onsubmit={(e) => {
					e.preventDefault();
					createList();
				}}
			>
				<label class="block">
					<span class="text-sm font-medium text-gray-700">List Name</span>
					<input
						type="text"
						bind:value={newListName}
						class="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
						placeholder="Enter list name"
						required
					/>
				</label>

				<div class="mt-6 flex justify-end gap-3">
					<button
						type="button"
						onclick={closeModals}
						class="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
					>
						Cancel
					</button>
					<button
						type="submit"
						disabled={loading || !newListName.trim()}
						class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
					>
						{loading ? 'Creating...' : 'Create'}
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}

{#if showRenameModal}
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
		role="dialog"
		aria-modal="true"
	>
		<div class="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
			<h2 class="mb-4 text-lg font-semibold text-gray-900">Rename List</h2>

			{#if error}
				<div class="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>
			{/if}

			<form
				onsubmit={(e) => {
					e.preventDefault();
					renameList();
				}}
			>
				<label class="block">
					<span class="text-sm font-medium text-gray-700">List Name</span>
					<input
						type="text"
						bind:value={editingListName}
						class="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
						placeholder="Enter list name"
						required
					/>
				</label>

				<div class="mt-6 flex justify-end gap-3">
					<button
						type="button"
						onclick={closeModals}
						class="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
					>
						Cancel
					</button>
					<button
						type="submit"
						disabled={loading || !editingListName.trim()}
						class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
					>
						{loading ? 'Saving...' : 'Save'}
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}

{#if showDeleteConfirm}
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
		role="dialog"
		aria-modal="true"
	>
		<div class="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
			<h2 class="mb-2 text-lg font-semibold text-gray-900">Delete List</h2>
			<p class="mb-4 text-gray-600">
				Are you sure you want to delete "{deletingListName}"? This action cannot be undone.
			</p>

			{#if error}
				<div class="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>
			{/if}

			<div class="flex justify-end gap-3">
				<button
					type="button"
					onclick={closeModals}
					class="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
				>
					Cancel
				</button>
				<button
					type="button"
					onclick={deleteList}
					disabled={loading}
					class="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
				>
					{loading ? 'Deleting...' : 'Delete'}
				</button>
			</div>
		</div>
	</div>
{/if}
