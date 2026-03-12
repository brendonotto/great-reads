<script lang="ts">
	let {
		bookId,
		initialNotes = '',
		onSave
	}: {
		bookId: string;
		initialNotes?: string;
		onSave?: (notes: string) => void;
	} = $props();

	let notes = $state(initialNotes);
	let saveStatus = $state<'idle' | 'saving' | 'saved'>('idle');
	let debounceTimer: ReturnType<typeof setTimeout> | null = null;

	async function saveNotes() {
		saveStatus = 'saving';
		try {
			const response = await fetch(`/api/user-books/${bookId}`, {
				method: 'PATCH',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ notes })
			});

			if (response.ok) {
				saveStatus = 'saved';
				onSave?.(notes);
				setTimeout(() => {
					if (saveStatus === 'saved') saveStatus = 'idle';
				}, 2000);
			} else {
				saveStatus = 'idle';
			}
		} catch {
			saveStatus = 'idle';
		}
	}

	function handleInput() {
		if (debounceTimer) clearTimeout(debounceTimer);
		debounceTimer = setTimeout(saveNotes, 1000);
	}

	function handleBlur() {
		if (debounceTimer) {
			clearTimeout(debounceTimer);
			debounceTimer = null;
		}
		if (notes !== initialNotes) {
			saveNotes();
		}
	}
</script>

<div class="space-y-2">
	<textarea
		bind:value={notes}
		oninput={handleInput}
		onblur={handleBlur}
		placeholder="Add your notes about this book..."
		class="w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
		rows="4"
	></textarea>
	<div class="h-5 text-xs text-gray-500">
		{#if saveStatus === 'saving'}
			<span class="text-blue-600">Saving...</span>
		{:else if saveStatus === 'saved'}
			<span class="text-green-600">Saved</span>
		{/if}
	</div>
</div>
