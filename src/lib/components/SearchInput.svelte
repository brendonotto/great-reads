<script lang="ts">
	let { onSearch }: { onSearch: (query: string) => void } = $props();

	let value = $state('');
	let debounceTimer: ReturnType<typeof setTimeout> | null = null;

	function handleInput(event: Event) {
		const target = event.target as HTMLInputElement;
		value = target.value;

		if (debounceTimer) clearTimeout(debounceTimer);

		debounceTimer = setTimeout(() => {
			onSearch(value);
		}, 300);
	}

	function handleSubmit(event: Event) {
		event.preventDefault();
		if (debounceTimer) clearTimeout(debounceTimer);
		onSearch(value);
	}
</script>

<form onsubmit={handleSubmit} class="relative">
	<div class="relative">
		<svg
			class="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--color-ink-muted)]"
			fill="none"
			viewBox="0 0 24 24"
			stroke="currentColor"
			stroke-width="1.5"
		>
			<path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
		</svg>
		<input
			type="text"
			{value}
			oninput={handleInput}
			placeholder="Search for books, authors, or subjects..."
			class="input-elegant"
			style="padding-left: 3rem;"
		/>
	</div>
</form>
