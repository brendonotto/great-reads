<script lang="ts">
	let { 
		bookId, 
		pageCount, 
		initialProgressPages, 
		initialProgressPercent,
		onProgressChange
	}: { 
		bookId: string;
		pageCount: number | null;
		initialProgressPages: number | null;
		initialProgressPercent: number | null;
		onProgressChange?: (pages: number | null, percent: number | null) => void;
	} = $props();

	let currentPage = $state(initialProgressPages ?? 0);
	let isSaving = $state(false);
	let saveTimeout: ReturnType<typeof setTimeout> | null = null;

	let progressPercent = $derived(
		pageCount && currentPage > 0 
			? Math.min(Math.round((currentPage / pageCount) * 100), 100)
			: initialProgressPercent ?? 0
	);

	async function saveProgress() {
		if (saveTimeout) clearTimeout(saveTimeout);
		
		saveTimeout = setTimeout(async () => {
			isSaving = true;
			const percent = pageCount ? Math.min(Math.round((currentPage / pageCount) * 100), 100) : null;
			
			try {
				const response = await fetch(`/api/user-books/${bookId}`, {
					method: 'PATCH',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ 
						progressPages: currentPage || null,
						progressPercent: percent
					})
				});

				if (response.ok) {
					onProgressChange?.(currentPage || null, percent);
				}
			} finally {
				isSaving = false;
			}
		}, 500);
	}

	function handleInput(e: Event) {
		const target = e.target as HTMLInputElement;
		const value = parseInt(target.value) || 0;
		currentPage = Math.max(0, pageCount ? Math.min(value, pageCount) : value);
		saveProgress();
	}
</script>

<div class="space-y-3">
	<div class="flex items-center gap-4">
		<div class="flex items-center gap-2">
			<label for="current-page" class="text-sm text-[var(--color-ink-muted)]">Page</label>
			<input
				id="current-page"
				type="number"
				min="0"
				max={pageCount ?? undefined}
				value={currentPage}
				oninput={handleInput}
				class="w-20 rounded border border-[var(--color-border)] bg-[var(--color-paper)] px-2 py-1.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-burgundy)] focus:outline-none"
			/>
			{#if pageCount}
				<span class="text-sm text-[var(--color-ink-muted)]">of {pageCount}</span>
			{/if}
		</div>

		<div class="flex items-center gap-2">
			<span class="text-sm font-medium text-[var(--color-burgundy)]">{progressPercent}%</span>
			{#if isSaving}
				<span class="text-xs text-[var(--color-ink-muted)]">saving...</span>
			{/if}
		</div>
	</div>

	{#if pageCount}
		<div class="h-2 w-full overflow-hidden rounded-full bg-[var(--color-border)]">
			<div 
				class="h-full rounded-full bg-[var(--color-burgundy)] transition-all duration-300"
				style="width: {progressPercent}%"
			></div>
		</div>
	{/if}
</div>
