<script lang="ts">
	import { browser, dev } from '$app/env';
	import { resolve } from '$app/paths';
	import './layout.css';

	let { children } = $props();

	if (browser && 'serviceWorker' in navigator) {
		const root = resolve('/(site)');
		const scope = root.endsWith('/') ? root : `${root}/`;
		navigator.serviceWorker.register(`${scope}sw.js`, { scope }).catch(() => {});
	}
</script>

<svelte:head>
	{#if !dev}
		<script
			defer
			src="https://analytics.rednaw.nl/script.js"
			data-website-id="75720b76-2086-4fbb-884c-b258fd9d7729"
			data-exclude-search="true"
		></script>
	{/if}
</svelte:head>

{@render children()}
