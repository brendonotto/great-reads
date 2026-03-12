<script lang="ts">
	import '../app.css';
	import { pwaInfo } from 'virtual:pwa-info';
	import favicon from '$lib/assets/favicon.svg';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';

	let { children, data } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	{#if pwaInfo?.webManifest?.href}
		<link rel="manifest" href={pwaInfo.webManifest.href} />
	{/if}
</svelte:head>

<div class="flex min-h-screen flex-col bg-[var(--color-cream)]">
	<Header session={data.session} />

	<main class="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
		{@render children()}
	</main>

	<Footer />
</div>
