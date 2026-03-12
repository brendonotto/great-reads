<script lang="ts">
	import { page } from '$app/stores';
</script>

<div class="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
	<h1 class="text-6xl font-bold text-gray-900">{$page.status}</h1>

	{#if $page.status === 404}
		<h2 class="mt-4 text-2xl font-semibold text-gray-700">Page not found</h2>
		<p class="mt-2 text-gray-500">The page you're looking for doesn't exist or has been moved.</p>
	{:else}
		<h2 class="mt-4 text-2xl font-semibold text-gray-700">Something went wrong</h2>
		<p class="mt-2 text-gray-500">
			{$page.error?.message || 'An unexpected error occurred.'}
		</p>
	{/if}

	<a
		href="/"
		class="mt-8 inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
	>
		<svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
			<path
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				d="M10 19l-7-7m0 0l7-7m-7 7h18"
			/>
		</svg>
		Go back home
	</a>
</div>
