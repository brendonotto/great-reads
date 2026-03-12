<script lang="ts">
	let { percent }: { percent: number } = $props();

	const clampedPercent = $derived(Math.min(100, Math.max(0, percent || 0)));
</script>

<div class="flex items-center gap-2">
	<div class="h-2 flex-1 overflow-hidden rounded-full bg-[var(--color-border)]">
		<div
			class="h-full rounded-full bg-[var(--color-burgundy)] transition-all duration-300"
			style="width: {clampedPercent}%"
		></div>
	</div>
	<span class="text-xs font-medium text-[var(--color-ink-muted)]">{Math.round(clampedPercent)}%</span>
</div>
