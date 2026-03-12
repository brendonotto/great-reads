<script lang="ts">
	import FollowButton from '$lib/components/FollowButton.svelte';
	import UserListModal from '$lib/components/UserListModal.svelte';

	let { data } = $props();

	let showFollowersModal = $state(false);
	let showFollowingModal = $state(false);
</script>

<svelte:head>
	<title>{data.user.name || 'User'} - Great Reads</title>
</svelte:head>

<div class="mx-auto max-w-4xl px-4 py-8">
	<div class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
		<div class="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:gap-6">
			{#if data.user.image}
				<img
					src={data.user.image}
					alt={data.user.name || 'User'}
					class="h-24 w-24 shrink-0 rounded-full object-cover"
				/>
			{:else}
				<div
					class="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-gray-200 text-gray-500"
				>
					<svg class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
						/>
					</svg>
				</div>
			{/if}

			<div class="flex-1 text-center sm:text-left">
				<div class="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:justify-between">
					<h1 class="text-2xl font-bold text-gray-900">{data.user.name || 'Anonymous'}</h1>
					{#if data.isLoggedIn && !data.isOwnProfile}
						<FollowButton userId={data.user.id} isFollowing={data.isFollowing} />
					{/if}
				</div>

				<div class="mt-4 flex justify-center gap-6 sm:justify-start">
					<button
						onclick={() => (showFollowersModal = true)}
						class="min-h-11 text-gray-600 hover:text-gray-900 touch-manipulation"
					>
						<span class="font-semibold text-gray-900">{data.user.followerCount}</span> followers
					</button>
					<button
						onclick={() => (showFollowingModal = true)}
						class="min-h-11 text-gray-600 hover:text-gray-900 touch-manipulation"
					>
						<span class="font-semibold text-gray-900">{data.user.followingCount}</span> following
					</button>
				</div>

				<p class="mt-2 text-sm text-gray-500">
					Joined {new Date(data.user.createdAt).toLocaleDateString('en-US', {
						month: 'long',
						year: 'numeric'
					})}
				</p>
			</div>
		</div>
	</div>
</div>

<UserListModal bind:open={showFollowersModal} title="Followers" users={data.followers} />
<UserListModal bind:open={showFollowingModal} title="Following" users={data.following} />
