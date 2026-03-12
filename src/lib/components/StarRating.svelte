<script lang="ts">
	let {
		rating = 0,
		readonly = false,
		onRatingChange
	}: {
		rating?: number;
		readonly?: boolean;
		onRatingChange?: (rating: number) => void;
	} = $props();

	let hoverRating = $state(0);

	function handleClick(star: number) {
		if (readonly) return;
		onRatingChange?.(star);
	}

	function handleMouseEnter(star: number) {
		if (readonly) return;
		hoverRating = star;
	}

	function handleMouseLeave() {
		hoverRating = 0;
	}

	let displayRating = $derived(hoverRating || rating);
</script>

<div
	class="inline-flex gap-0.5"
	role="group"
	aria-label="Rating: {rating} out of 5 stars"
	onmouseleave={handleMouseLeave}
>
	{#each [1, 2, 3, 4, 5] as star}
		<button
			type="button"
			class="text-xl transition-colors {readonly
				? 'cursor-default'
				: 'cursor-pointer hover:scale-110'} {star <= displayRating
				? 'text-yellow-400'
				: 'text-gray-300'}"
			onclick={() => handleClick(star)}
			onmouseenter={() => handleMouseEnter(star)}
			disabled={readonly}
			aria-label="{star} star{star !== 1 ? 's' : ''}"
		>
			★
		</button>
	{/each}
</div>
