<script lang="ts">
	let {
		type,
		message,
		dismissible = false,
		onDismiss
	}: {
		type: 'error' | 'success' | 'info' | 'warning';
		message: string;
		dismissible?: boolean;
		onDismiss?: () => void;
	} = $props();

	const typeConfig = {
		error: 'bg-red-50 border-red-200 text-red-800',
		success: 'bg-green-50 border-green-200 text-green-800',
		info: 'bg-blue-50 border-blue-200 text-blue-800',
		warning: 'bg-yellow-50 border-yellow-200 text-yellow-800'
	};
</script>

<div class="rounded-md border p-4 {typeConfig[type]}" role="alert">
	<div class="flex items-start justify-between">
		<p class="text-sm">{message}</p>
		{#if dismissible}
			<button
				type="button"
				class="-mt-1 -mr-1 ml-4 cursor-pointer opacity-70 hover:opacity-100"
				onclick={onDismiss}
				aria-label="Dismiss"
			>
				<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M6 18L18 6M6 6l12 12"
					/>
				</svg>
			</button>
		{/if}
	</div>
</div>
