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
	let copyLabel = $state<'Copy' | 'Copied' | 'Copy manually'>('Copy');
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
			copyLabel = 'Copied';
		} catch {
			expanded = true;
			await tick();
			const range = document.createRange();
			range.selectNodeContents(prompt);
			window.getSelection()?.removeAllRanges();
			window.getSelection()?.addRange(range);
			copyLabel = 'Copy manually';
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
		<a href="{media}/demo/" data-sveltekit-reload target="_blank" rel="noopener">Open demo</a>
	</div>
	<p>{demo.tryIt}</p>
	<div class="request">
		<details bind:open={expanded}>
			<summary>Agent prompt</summary>
			<p bind:this={prompt}>{demo.prompt}</p>
		</details>
		<button
			type="button"
			class="ghost"
			aria-label={copyLabel === 'Copy' ? 'Copy agent prompt' : copyLabel}
			aria-live="polite"
			onclick={copyPrompt}>{copyLabel}</button
		>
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
	label {
		cursor: pointer;
	}
	input {
		width: 1.2em;
		height: 1.2em;
		accent-color: var(--fg);
	}
	.request {
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: center;
		column-gap: var(--pad-s);
		border-block: var(--border-1);
		padding-block: var(--pad-s);
	}
	details {
		display: contents;
	}
	summary {
		padding-inline: 0;
		font-weight: var(--fw-semibold);
		line-height: var(--lh-s);
	}
	button {
		grid-area: 1 / 2;
	}
	details::details-content,
	details p {
		grid-column: 1 / -1;
	}
	details p {
		white-space: pre-wrap;
		padding-inline: 0;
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
