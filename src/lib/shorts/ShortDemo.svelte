<script lang="ts">
	import { tick } from 'svelte';
	import type { Post } from '$types/types';
	import type { getShortDemo } from '$lib/server/content';

	const {
		post,
		demo,
	}: {
		post: Post;
		demo: NonNullable<ReturnType<typeof getShortDemo>>;
	} = $props();
	const media = $derived(`/short-assets/${post.slug}`);
	let frame: HTMLIFrameElement;
	let prompt: HTMLParagraphElement;
	let expanded = $state(false);
	let copyLabel = $state('Copy agent prompt');
	let comparisonOn = $state(true);

	function compare() {
		const doc = frame?.contentDocument;
		if (!doc || !demo.comparison) return;
		doc.getElementById('without-feature')?.remove();
		if (!comparisonOn) {
			const style = doc.createElement('style');
			style.id = 'without-feature';
			style.textContent = demo.comparison.off;
			doc.head.append(style);
		}
	}

	async function copyPrompt() {
		try {
			await navigator.clipboard.writeText(demo.prompt);
			copyLabel = 'Prompt copied';
		} catch {
			expanded = true;
			await tick();
			const range = document.createRange();
			range.selectNodeContents(prompt);
			window.getSelection()?.removeAllRanges();
			window.getSelection()?.addRange(range);
			copyLabel = 'Select and copy below';
		}
	}
</script>

<section aria-label="Browser Short {post.short}" class="stack">
	<div class="pair">
		<video
			width="1080"
			height="1920"
			controls
			playsinline
			preload="none"
			loop
			aria-label={post.title}
			poster="{media}/poster.jpg"
			src="{media}/short.mp4"
		>
			<track kind="captions" src="{media}/captions.vtt" srclang="en" label="English" />
		</video>
		<iframe
			bind:this={frame}
			src="{media}/demo/"
			title="Try it — {post.title}"
			sandbox="allow-same-origin allow-downloads"
			onload={compare}
		></iframe>
	</div>
	<div class="controls">
		{#if demo.comparison}
			<label>
				<input
					type="checkbox"
					checked={comparisonOn}
					oninput={(event) => {
						comparisonOn = event.currentTarget.checked;
						compare();
					}}
				/>
				<code>{demo.comparison.label}</code>
			</label>
		{/if}
		<a href="{media}/demo/" data-sveltekit-reload target="_blank" rel="noopener">Open demo ↗</a>
	</div>
	<p>{demo.tryIt}</p>
	<div class="request">
		<button onclick={copyPrompt} aria-live="polite">{copyLabel}</button>
		<details bind:open={expanded}>
			<summary>Agent prompt</summary>
			<p bind:this={prompt}>{demo.prompt}</p>
		</details>
	</div>
</section>

<style>
	section {
		--layout-gap: var(--pad-m);
		container-type: inline-size;
	}
	.pair {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--pad-m);
	}
	video,
	iframe {
		display: block;
		width: 100%;
		border: 0;
		border-radius: var(--br-l);
		background: #111;
	}
	video {
		aspect-ratio: 9 / 16;
		align-self: start;
		object-fit: contain;
	}
	iframe {
		height: 100%;
		min-height: 44rem;
		background: white;
	}
	.controls,
	label {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: var(--pad-s);
	}
	.controls a {
		margin-inline-start: auto;
	}
	label,
	button,
	summary {
		cursor: pointer;
	}
	input {
		width: 1.2em;
		height: 1.2em;
		accent-color: var(--fg);
	}
	.request {
		border-block: 1px solid color-mix(in oklab, var(--fg), transparent 78%);
		padding-block: var(--pad-m);
	}
	summary,
	button {
		font-weight: 650;
		line-height: 1.4;
		padding-block: 0.65em;
	}
	button {
		float: right;
		margin-inline-start: 0.5em;
		background: var(--fg);
		color: var(--bg);
		padding-inline: 1em;
		border-radius: var(--br-m);
		border: 0;
	}
	details p {
		clear: both;
		white-space: pre-wrap;
		margin-block: var(--pad-m) 0;
	}
	@container (width < 38rem) {
		.pair {
			grid-template-columns: minmax(0, 1fr);
			justify-items: center;
		}
		video,
		iframe {
			max-width: 25rem;
		}
	}
</style>
