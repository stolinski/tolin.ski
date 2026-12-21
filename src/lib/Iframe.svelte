<script lang="ts">
	import { formatDemoTitle } from '$utils/seo';

	let {
		path,
		raw = '',
		code = '',
		title,
	}: {
		path: string;
		raw?: string;
		code?: string;
		title?: string;
	} = $props();

	const iframeTitle = $derived(title ?? `${formatDemoTitle(path)} live demo`);

	function fitToContent(frame: HTMLIFrameElement) {
		const fit = () => {
			const contentHeight = frame.contentDocument?.documentElement.scrollHeight;
			if (contentHeight && contentHeight > frame.clientHeight) {
				frame.style.height = `${contentHeight}px`;
			}
		};
		if (frame.contentDocument?.readyState === 'complete') fit();
		frame.addEventListener('load', fit);
		return () => frame.removeEventListener('load', fit);
	}
</script>

<div class="demo stack">
	{#if raw}
		<div class="demo-preview">
			<iframe class="demo-frame" srcdoc={raw} title={iframeTitle} loading="lazy" {@attach fitToContent}></iframe>
		</div>
	{/if}
	{#if code}
		<div class="demo-code">
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html code}
		</div>
	{/if}
</div>

<style>
	.demo {
		--layout-gap: var(--pad-m);
	}

	.demo-preview {
		border: 1px solid color-mix(in oklab, var(--fg), transparent 86%);
		border-radius: var(--br-l);
		background: var(--tint-or-shade);
		overflow: hidden;
	}

	.demo-frame {
		display: block;
		width: 100%;
		min-height: clamp(18rem, 42vh, 32rem);
		border: 0;
		background: transparent;
	}

	.demo-code :global(pre.shiki) {
		margin: 0;
		overflow-x: auto;
		padding: var(--pad-m);
		border-radius: var(--br-l);
		border: 1px solid color-mix(in oklab, var(--fg), transparent 86%);
		font-size: 0.875rem;
		line-height: 1.5;
		max-width: 100%;
	}

	.demo-code :global(pre.shiki code) {
		padding: 0;
		background: transparent;
	}
</style>
