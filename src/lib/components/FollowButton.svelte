<script lang="ts">
	let {
		userId,
		isFollowing: initialIsFollowing
	}: {
		userId: string;
		isFollowing: boolean;
	} = $props();

	let isFollowing = $state(initialIsFollowing);
	let loading = $state(false);

	async function toggleFollow() {
		loading = true;
		const previousState = isFollowing;
		isFollowing = !isFollowing;

		try {
			const response = await fetch(`/api/users/${userId}/follow`, {
				method: previousState ? 'DELETE' : 'POST'
			});

			if (!response.ok) {
				isFollowing = previousState;
			}
		} catch {
			isFollowing = previousState;
		} finally {
			loading = false;
		}
	}
</script>

<button
	onclick={toggleFollow}
	disabled={loading}
	class="rounded-lg px-4 py-2 min-h-11 text-sm font-medium transition-colors disabled:opacity-50 touch-manipulation {isFollowing
		? 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
		: 'bg-blue-600 text-white hover:bg-blue-700'}"
>
	{isFollowing ? 'Following' : 'Follow'}
</button>
