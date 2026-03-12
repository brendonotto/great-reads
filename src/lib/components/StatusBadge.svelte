<script lang="ts">
	import type { ReadingStatus } from '$lib/server/prisma';

	let { status }: { status: ReadingStatus } = $props();

	const statusConfig = {
		TO_READ: { label: 'To Read', class: 'bg-[var(--color-paper)] text-[var(--color-ink-muted)] border border-[var(--color-border)]' },
		READING: { label: 'Reading', class: 'bg-[var(--color-burgundy)]/10 text-[var(--color-burgundy)] border border-[var(--color-burgundy)]/20' },
		COMPLETED: { label: 'Completed', class: 'bg-[var(--color-forest)]/10 text-[var(--color-forest)] border border-[var(--color-forest)]/20' }
	};

	const config = $derived(statusConfig[status]);
</script>

<span class="inline-flex rounded-full px-2 py-0.5 text-xs font-medium {config.class}">
	{config.label}
</span>
