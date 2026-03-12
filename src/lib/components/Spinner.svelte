<script lang="ts">
	let { size = 'md' }: { size?: 'sm' | 'md' | 'lg' } = $props();

	const sizeClasses = {
		sm: 'h-4 w-4 border-2',
		md: 'h-8 w-8 border-2',
		lg: 'h-12 w-12 border-3'
	};
</script>

<div class="flex items-center justify-center">
	<div
		class="animate-spin rounded-full border-gray-300 border-t-blue-600 {sizeClasses[size]}"
	></div>
</div>
