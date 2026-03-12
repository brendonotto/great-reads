<script lang="ts">
	// TODO: Consider adding pull-to-refresh for mobile using a library like svelte-pull-to-refresh
	import FeedItem from '$lib/components/FeedItem.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Feed - Great Reads</title>
</svelte:head>

<div class="mx-auto max-w-2xl px-4 py-8">
	<h1 class="mb-6 text-2xl font-bold text-gray-900">Activity Feed</h1>

	{#if !data.hasFollowing}
		<div class="rounded-lg border border-gray-200 bg-white p-8 text-center">
			<svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
			</svg>
			<h2 class="mt-4 text-lg font-medium text-gray-900">No activity yet</h2>
			<p class="mt-2 text-sm text-gray-600">Follow some readers to see their activity!</p>
			<a
				href="/search"
				class="mt-4 inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
			>
				Discover readers
			</a>
		</div>
	{:else if data.feedItems.length === 0}
		<div class="rounded-lg border border-gray-200 bg-white p-8 text-center">
			<svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
			</svg>
			<h2 class="mt-4 text-lg font-medium text-gray-900">No recent activity</h2>
			<p class="mt-2 text-sm text-gray-600">The readers you follow haven't updated their books yet.</p>
		</div>
	{:else}
		<div class="flex flex-col gap-4">
			{#each data.feedItems as item (item.id)}
				<FeedItem {item} />
			{/each}
		</div>
	{/if}
</div>
