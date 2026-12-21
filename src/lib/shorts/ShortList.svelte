<script lang="ts">
	import type { Post } from '$types/types';
	import { formatReadableDate, toIsoDate } from '$utils/seo';
	import Excerpt from '$lib/Excerpt.svelte';

	const { posts, compact = false }: { posts: Post[]; compact?: boolean } = $props();
</script>

<ol class:compact>
	{#each posts as post (post.slug)}
		<li>
			<a href="/{post.category}/{post.slug}">
				<img
					src="/short-assets/{post.slug}/poster.jpg"
					loading="lazy"
					width="540"
					height="960"
					alt=""
				/>
				<span>{post.title}</span>
			</a>
			{#if !compact && post.excerpt}
				<Excerpt slug={post.slug} excerpt={post.excerpt} view="LIST" />
			{/if}
			<small
				>#{post.short} &nbsp;·&nbsp;
				<time datetime={toIsoDate(post.date)}>{formatReadableDate(post.date)}</time></small
			>
		</li>
	{/each}
</ol>

<style>
	ol {
		padding: 0;
		margin: 0;
		list-style: none;
		container-type: inline-size;
	}
	li {
		--preview: clamp(6.5rem, 24cqi, 10rem);
		--gap: var(--pad-l);
		display: grid;
		align-content: center;
		row-gap: var(--pad-s);
		position: relative;
		min-block-size: calc(var(--preview) * 16 / 9 + var(--pad-l) * 2);
		padding-block: var(--pad-l);
		padding-inline-start: calc(var(--preview) + var(--gap));
		border-block-end: 1px solid color-mix(in oklab, var(--fg), transparent 82%);
	}
	.compact li {
		--preview: 3.5rem;
		--gap: var(--pad-m);
		min-block-size: calc(var(--preview) * 16 / 9 + var(--pad-m) * 2);
		padding-block: var(--pad-m);
	}
	img {
		position: absolute;
		width: var(--preview);
		height: auto;
		inset-inline-start: 0;
		top: 50%;
		translate: 0 -50%;
		border-radius: var(--br-m);
	}
	a {
		font-size: clamp(1.16rem, 3.55cqi, 1.65rem);
		line-height: 1.12;
		font-weight: 740;
		letter-spacing: -0.025em;
		text-wrap: balance;
		text-decoration: none;
	}
	.compact a {
		font-size: 1.12em;
	}
	a:hover,
	a:focus-visible {
		text-decoration: underline;
		text-underline-offset: 0.15em;
	}
	small {
		opacity: 0.72;
		font-variant-numeric: tabular-nums;
	}
	@container (width < 28rem) {
		li {
			--preview: 5rem;
			--gap: var(--pad-m);
		}
	}
</style>
