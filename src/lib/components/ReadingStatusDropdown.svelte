<script lang="ts">
	import type { ReadingStatus } from '$lib/server/prisma';
	import type { BookResult } from '$lib/types/books';

	type BookData = Pick<
		BookResult,
		'source' | 'sourceId' | 'title' | 'authorName' | 'coverUrl' | 'firstPublishYear' | 'pageCount' | 'description'
	>;

	let { book, currentStatus, onStatusChange }: {
		book: BookData;
		currentStatus?: ReadingStatus | null;
		onStatusChange?: (status: ReadingStatus) => void;
	} = $props();

	let isOpen = $state(false);
	let isLoading = $state(false);
	let error = $state<string | null>(null);
	let localStatus = $state<ReadingStatus | null>(currentStatus ?? null);

	const statusOptions: { value: ReadingStatus; label: string; icon: string }[] = [
		{ value: 'TO_READ', label: 'Want to Read', icon: '📚' },
		{ value: 'READING', label: 'Reading', icon: '📖' },
		{ value: 'COMPLETED', label: 'Completed', icon: '✓' }
	];

	const currentOption = $derived(statusOptions.find(s => s.value === localStatus));

	async function setStatus(status: ReadingStatus) {
		if (status === localStatus) {
			isOpen = false;
			return;
		}

		isLoading = true;
		error = null;

		try {
			const response = await fetch('/api/user-books/by-source', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					source: book.source,
					sourceId: book.sourceId,
					status,
					title: book.title,
					authorName: book.authorName,
					coverUrl: book.coverUrl,
					firstPublishYear: book.firstPublishYear,
					pageCount: book.pageCount,
					description: book.description
				})
			});

			if (!response.ok) {
				const data = await response.json();
				throw new Error(data.error || 'Failed to update status');
			}

			localStatus = status;
			onStatusChange?.(status);
			isOpen = false;
		} catch (e) {
			error = e instanceof Error ? e.message : 'Failed to update status';
		} finally {
			isLoading = false;
		}
	}

	function toggleDropdown(e: MouseEvent) {
		e.preventDefault();
		e.stopPropagation();
		isOpen = !isOpen;
	}

	function handleClickOutside(event: MouseEvent) {
		const target = event.target as HTMLElement;
		if (!target.closest('.reading-status-dropdown')) {
			isOpen = false;
		}
	}

	function handleOptionClick(e: MouseEvent, status: ReadingStatus) {
		e.preventDefault();
		e.stopPropagation();
		setStatus(status);
	}
</script>

<svelte:window onclick={handleClickOutside} />

<div class="reading-status-dropdown relative">
	<button
		type="button"
		onclick={toggleDropdown}
		disabled={isLoading}
		class="flex items-center justify-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-all touch-manipulation
			{localStatus
				? 'bg-[var(--color-burgundy)]/10 text-[var(--color-burgundy)] hover:bg-[var(--color-burgundy)]/20'
				: 'bg-[var(--color-paper)] text-[var(--color-ink-muted)] border border-[var(--color-border)] hover:border-[var(--color-burgundy)] hover:text-[var(--color-burgundy)]'}"
		aria-label="Set reading status"
	>
		{#if isLoading}
			<span class="animate-spin">⏳</span>
		{:else if currentOption}
			<span>{currentOption.icon}</span>
			<span class="hidden sm:inline">{currentOption.label}</span>
		{:else}
			<svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
				<path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
			</svg>
			<span class="hidden sm:inline">Add</span>
		{/if}
	</button>

	{#if isOpen}
		<div class="absolute right-0 z-20 mt-1 w-40 rounded-lg border border-[var(--color-border)] bg-[var(--color-cream)] shadow-lg">
			<div class="py-1">
				{#each statusOptions as option}
					<button
						type="button"
						onclick={(e) => handleOptionClick(e, option.value)}
						disabled={isLoading}
						class="flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition-colors hover:bg-[var(--color-paper)] disabled:opacity-50
							{option.value === localStatus ? 'text-[var(--color-burgundy)] font-medium' : 'text-[var(--color-ink)]'}"
					>
						<span>{option.icon}</span>
						<span>{option.label}</span>
						{#if option.value === localStatus}
							<svg class="ml-auto h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
								<path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
							</svg>
						{/if}
					</button>
				{/each}
			</div>
		</div>
	{/if}

	{#if error}
		<div class="absolute right-0 z-20 mt-1 rounded-md bg-red-50 px-2 py-1 text-xs text-red-700">
			{error}
		</div>
	{/if}
</div>
