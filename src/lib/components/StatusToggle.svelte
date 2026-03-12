<script lang="ts">
	import type { ReadingStatus } from '$lib/server/prisma';

	let {
		bookId,
		currentStatus,
		onStatusChange
	}: {
		bookId: string;
		currentStatus: ReadingStatus | null;
		onStatusChange?: (status: ReadingStatus) => void;
	} = $props();

	let loading = $state(false);

	const statuses: { value: ReadingStatus; label: string }[] = [
		{ value: 'TO_READ', label: 'To Read' },
		{ value: 'READING', label: 'Reading' },
		{ value: 'COMPLETED', label: 'Completed' }
	];

	async function handleStatusChange(newStatus: ReadingStatus) {
		if (loading || newStatus === currentStatus) return;

		loading = true;
		try {
			const isUpdate = currentStatus !== null;
			const url = isUpdate ? `/api/user-books/${bookId}` : '/api/user-books';
			const method = isUpdate ? 'PATCH' : 'POST';

			const response = await fetch(url, {
				method,
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(isUpdate ? { status: newStatus } : { bookId, status: newStatus })
			});

			if (response.ok) {
				onStatusChange?.(newStatus);
			}
		} finally {
			loading = false;
		}
	}
</script>

<div class="inline-flex rounded-lg border border-gray-200 bg-white p-1">
	{#each statuses as { value, label }}
		<button
			type="button"
			disabled={loading}
			onclick={() => handleStatusChange(value)}
			class="rounded-md px-3 py-2 min-h-11 text-sm font-medium transition-colors disabled:opacity-50 touch-manipulation
				{currentStatus === value
				? 'bg-blue-600 text-white'
				: 'text-gray-600 hover:bg-gray-100'}"
		>
			{label}
		</button>
	{/each}
</div>
