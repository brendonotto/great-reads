<script lang="ts">
	type User = {
		id: string;
		name: string | null;
		image: string | null;
	};

	let {
		open = $bindable(false),
		title,
		users
	}: {
		open: boolean;
		title: string;
		users: User[];
	} = $props();

	function closeModal() {
		open = false;
	}

	function handleBackdropClick(e: MouseEvent) {
		if (e.target === e.currentTarget) {
			closeModal();
		}
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') {
			closeModal();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
		onclick={handleBackdropClick}
		onkeydown={handleKeydown}
		role="dialog"
		aria-modal="true"
		aria-labelledby="modal-title"
		tabindex="-1"
	>
		<div class="max-h-[80vh] w-full max-w-md overflow-hidden rounded-lg bg-white shadow-xl">
			<div class="flex items-center justify-between border-b border-gray-200 px-4 py-3">
				<h2 id="modal-title" class="text-lg font-semibold text-gray-900">{title}</h2>
				<button
					onclick={closeModal}
					class="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
					aria-label="Close"
				>
					<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M6 18L18 6M6 6l12 12"
						/>
					</svg>
				</button>
			</div>
			<div class="max-h-96 overflow-y-auto p-4">
				{#if users.length === 0}
					<p class="py-8 text-center text-gray-500">No users yet</p>
				{:else}
					<ul class="space-y-3">
						{#each users as user}
							<li>
								<a
									href={`/users/${user.id}`}
									onclick={closeModal}
									class="flex items-center gap-3 rounded-lg p-2 hover:bg-gray-50"
								>
									{#if user.image}
										<img
											src={user.image}
											alt={user.name || 'User'}
											class="h-10 w-10 rounded-full object-cover"
										/>
									{:else}
										<div
											class="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-gray-500"
										>
											<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
												<path
													stroke-linecap="round"
													stroke-linejoin="round"
													stroke-width="2"
													d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
												/>
											</svg>
										</div>
									{/if}
									<span class="font-medium text-gray-900">{user.name || 'Anonymous'}</span>
								</a>
							</li>
						{/each}
					</ul>
				{/if}
			</div>
		</div>
	</div>
{/if}
