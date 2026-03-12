<script lang="ts">
	import CurrentlyReading from '$lib/components/CurrentlyReading.svelte';

	let { data } = $props();
</script>

<div class="texture-paper min-h-[calc(100vh-200px)]">
	<!-- Hero Section -->
	<section class="relative py-16 md:py-24">
		<div class="mx-auto max-w-4xl text-center">
			<!-- Decorative element -->
			<div class="mb-8 flex justify-center animate-fade-in">
				<svg class="h-12 w-12 text-[var(--color-burgundy)] opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
					<path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
				</svg>
			</div>

			<h1 class="font-display text-5xl font-semibold leading-tight text-[var(--color-ink)] md:text-6xl lg:text-7xl animate-fade-in-up">
				Your Reading<br />
				<span class="italic text-[var(--color-burgundy)]">Journey</span> Awaits
			</h1>

			<p class="mx-auto mt-6 max-w-xl font-body text-lg text-[var(--color-ink-light)] leading-relaxed animate-fade-in-up animation-delay-100">
				Discover remarkable books, curate your personal library, and track every page of your literary adventures.
			</p>

			{#if !data.session}
				<div class="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center animate-fade-in-up animation-delay-200">
					<a href="/signin" class="btn-primary">
						Begin Your Journey
					</a>
					<a href="/search" class="btn-secondary">
						Explore Books
					</a>
				</div>
			{:else}
				<div class="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center animate-fade-in-up animation-delay-200">
					<a href="/search" class="btn-primary">
						Discover Books
					</a>
					<a href="/my-books" class="btn-secondary">
						My Library
					</a>
				</div>
			{/if}
		</div>

		<!-- Decorative quote -->
		<div class="mx-auto mt-20 max-w-2xl text-center animate-fade-in-up animation-delay-300">
			<blockquote class="font-display text-xl italic text-[var(--color-ink-muted)] leading-relaxed">
				"A reader lives a thousand lives before he dies. The man who never reads lives only one."
			</blockquote>
			<cite class="mt-3 block text-sm font-body text-[var(--color-ink-muted)] not-italic">
				— George R.R. Martin
			</cite>
		</div>
	</section>

	<!-- Currently Reading Section (authenticated users) -->
	{#if data.session}
		<section class="py-16 animate-fade-in-up animation-delay-400">
			<div class="mb-8 flex items-center gap-4">
				<div class="h-px flex-1 bg-[var(--color-border)]"></div>
				<h2 class="font-display text-2xl font-semibold text-[var(--color-ink)]">Currently Reading</h2>
				<div class="h-px flex-1 bg-[var(--color-border)]"></div>
			</div>
			<CurrentlyReading books={data.currentlyReading} />
		</section>
	{/if}

	<!-- Features Section (unauthenticated) -->
	{#if !data.session}
		<section class="py-16">
			<!-- Section header -->
			<div class="mb-12 text-center animate-fade-in-up animation-delay-300">
				<div class="ornament mb-4">
					<span class="font-display text-sm uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
						Features
					</span>
				</div>
				<h2 class="font-display text-3xl font-semibold text-[var(--color-ink)]">
					Everything You Need
				</h2>
			</div>

			<div class="grid gap-8 md:grid-cols-3 animate-fade-in-up animation-delay-400">
				<!-- Discover -->
				<div class="card-elegant p-8 text-center">
					<div class="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-paper)]">
						<svg class="h-7 w-7 text-[var(--color-burgundy)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
							<path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
						</svg>
					</div>
					<h3 class="font-display text-xl font-semibold text-[var(--color-ink)]">Discover</h3>
					<p class="mt-3 text-[var(--color-ink-light)] leading-relaxed">
						Search millions of titles from Open Library's vast collection
					</p>
				</div>

				<!-- Collect -->
				<div class="card-elegant p-8 text-center">
					<div class="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-paper)]">
						<svg class="h-7 w-7 text-[var(--color-burgundy)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
							<path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
						</svg>
					</div>
					<h3 class="font-display text-xl font-semibold text-[var(--color-ink)]">Collect</h3>
					<p class="mt-3 text-[var(--color-ink-light)] leading-relaxed">
						Organize your books into thoughtfully curated reading lists
					</p>
				</div>

				<!-- Track -->
				<div class="card-elegant p-8 text-center">
					<div class="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-paper)]">
						<svg class="h-7 w-7 text-[var(--color-burgundy)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
							<path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
						</svg>
					</div>
					<h3 class="font-display text-xl font-semibold text-[var(--color-ink)]">Track</h3>
					<p class="mt-3 text-[var(--color-ink-light)] leading-relaxed">
						Monitor your progress with ratings, notes, and reading stats
					</p>
				</div>
			</div>
		</section>
	{/if}
</div>
