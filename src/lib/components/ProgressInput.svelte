<script lang="ts">
	let {
		bookId,
		currentPages = null,
		currentPercent = null,
		totalPages = null,
		onProgressChange
	}: {
		bookId: string;
		currentPages?: number | null;
		currentPercent?: number | null;
		totalPages?: number | null;
		onProgressChange?: (data: { progressPages?: number; progressPercent?: number }) => void;
	} = $props();

	let mode: 'pages' | 'percent' = $state(totalPages ? 'pages' : 'percent');
	let pagesValue = $state(currentPages ?? 0);
	let percentValue = $state(currentPercent ?? 0);
	let debounceTimer: ReturnType<typeof setTimeout> | null = null;
	let isSaving = $state(false);

	function toggleMode() {
		mode = mode === 'pages' ? 'percent' : 'pages';
	}

	async function saveProgress(pages: number | null, percent: number | null) {
		isSaving = true;
		try {
			const body: { progressPages?: number; progressPercent?: number } = {};

			if (pages !== null) {
				body.progressPages = pages;
				if (totalPages && totalPages > 0) {
					body.progressPercent = Math.min(100, (pages / totalPages) * 100);
				}
			}

			if (percent !== null) {
				body.progressPercent = Math.min(100, Math.max(0, percent));
			}

			const response = await fetch(`/api/user-books/${bookId}`, {
				method: 'PATCH',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(body)
			});

			if (response.ok) {
				onProgressChange?.(body);
			}
		} finally {
			isSaving = false;
		}
	}

	function handlePagesChange(e: Event) {
		const target = e.target as HTMLInputElement;
		const value = parseInt(target.value) || 0;
		pagesValue = Math.max(0, totalPages ? Math.min(value, totalPages) : value);

		if (debounceTimer) clearTimeout(debounceTimer);
		debounceTimer = setTimeout(() => {
			saveProgress(pagesValue, null);
		}, 500);
	}

	function handlePercentChange(e: Event) {
		const target = e.target as HTMLInputElement;
		const value = parseFloat(target.value) || 0;
		percentValue = Math.max(0, Math.min(100, value));

		if (debounceTimer) clearTimeout(debounceTimer);
		debounceTimer = setTimeout(() => {
			saveProgress(null, percentValue);
		}, 500);
	}
</script>

<div class="flex items-center gap-2">
	{#if mode === 'pages'}
		<div class="flex items-center gap-1">
			<input
				type="number"
				min="0"
				max={totalPages ?? undefined}
				value={pagesValue}
				oninput={handlePagesChange}
				class="w-16 rounded border border-gray-300 px-2 py-1 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
			/>
			{#if totalPages}
				<span class="text-sm text-gray-500">/ {totalPages}</span>
			{/if}
		</div>
	{:else}
		<div class="flex items-center gap-1">
			<input
				type="number"
				min="0"
				max="100"
				step="1"
				value={percentValue}
				oninput={handlePercentChange}
				class="w-16 rounded border border-gray-300 px-2 py-1 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
			/>
			<span class="text-sm text-gray-500">%</span>
		</div>
	{/if}

	<button
		type="button"
		onclick={toggleMode}
		class="rounded bg-gray-100 px-2 py-1 text-xs text-gray-600 hover:bg-gray-200"
	>
		{mode === 'pages' ? '%' : 'pg'}
	</button>

	{#if isSaving}
		<span class="text-xs text-gray-400">Saving...</span>
	{/if}
</div>
