<script lang="ts">
	import { signIn } from '@auth/sveltekit/client';
</script>

<svelte:head>
	<title>Sign In | Great Reads</title>
</svelte:head>

<div class="flex min-h-[calc(100vh-200px)] items-center justify-center">
	<div class="w-full max-w-md animate-fade-in-up">
		<!-- Card -->
		<div class="card-elegant p-10 text-center">
			<!-- Logo -->
			<div class="mb-8">
				<svg class="mx-auto h-12 w-12 text-[var(--color-burgundy)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
					<path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
				</svg>
			</div>

			<h1 class="font-display text-3xl font-semibold text-[var(--color-ink)]">
				Welcome Back
			</h1>
			<p class="mt-2 text-[var(--color-ink-muted)]">
				Sign in to continue your reading journey
			</p>

			<!-- Divider -->
			<div class="my-8 ornament">
				<svg class="h-3 w-3 text-[var(--color-ink-muted)]" viewBox="0 0 24 24" fill="currentColor">
					<path d="M12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2Z"/>
				</svg>
			</div>

			<!-- Google Sign In -->
			<button
				onclick={() => signIn('google', { redirectTo: '/' })}
				class="flex w-full items-center justify-center gap-3 rounded-sm border border-[var(--color-border)] bg-white px-6 py-4 font-medium text-[var(--color-ink)] transition-all hover:border-[var(--color-ink-light)] hover:shadow-md"
			>
				<svg class="h-5 w-5" viewBox="0 0 24 24">
					<path
						fill="#4285F4"
						d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
					/>
					<path
						fill="#34A853"
						d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
					/>
					<path
						fill="#FBBC05"
						d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
					/>
					<path
						fill="#EA4335"
						d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
					/>
				</svg>
				Continue with Google
			</button>

			<!-- Terms -->
			<p class="mt-8 text-xs text-[var(--color-ink-muted)] leading-relaxed">
				By signing in, you agree to our Terms of Service and Privacy Policy
			</p>
		</div>

		<!-- Back to home -->
		<div class="mt-8 text-center">
			<a href="/" class="text-sm text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-burgundy)]">
				← Back to home
			</a>
		</div>
	</div>
</div>
