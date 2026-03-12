<script lang="ts">
	const currentYear = new Date().getFullYear();
</script>

<footer class="border-t border-[var(--color-border-light)] bg-[var(--color-paper)]">
	<div class="mx-auto max-w-6xl px-6 py-12">
		<div class="flex flex-col items-center gap-8">
			<!-- Logo and tagline -->
			<div class="text-center">
				<a href="/" class="inline-flex items-center gap-2 group">
					<svg class="h-6 w-6 text-[var(--color-burgundy)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
						<path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
					</svg>
					<span class="font-display text-xl font-semibold text-[var(--color-ink)]">Great Reads</span>
				</a>
				<p class="mt-2 font-display text-[var(--color-ink-muted)] italic">
					Track your reading journey
				</p>
			</div>

			<!-- Decorative divider -->
			<div class="ornament text-[var(--color-ink-muted)]">
				<svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
					<path d="M12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2Z"/>
				</svg>
			</div>

			<!-- Links -->
			<nav class="flex flex-wrap justify-center gap-8 text-sm">
				<a href="/search" class="text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-burgundy)]">
					Discover
				</a>
				<a href="/my-books" class="text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-burgundy)]">
					My Library
				</a>
				<a href="/lists" class="text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-burgundy)]">
					Collections
				</a>
				<a href="/feed" class="text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-burgundy)]">
					Feed
				</a>
			</nav>

			<!-- Copyright -->
			<p class="text-sm text-[var(--color-ink-muted)]">
				© {currentYear} Great Reads. Crafted with care for book lovers.
			</p>
		</div>
	</div>
</footer>
