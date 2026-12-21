<script lang="ts">
	import PostTags from '$/lib/PostTags.svelte';
	import ShortDemo from '$lib/shorts/ShortDemo.svelte';
	import Excerpt from '$/lib/Excerpt.svelte';
	import { settings } from '$settings';
	import { formatReadableDate, toIsoDate } from '$utils/seo';

	const { data } = $props();
	const Content = $derived(data.content);
	const publishedIso = $derived(toIsoDate(data.meta.date));
	const updatedIso = $derived(data.meta.updated ? toIsoDate(data.meta.updated) : null);
</script>

<section class="layout-readable center" style="--layout-max-width: 72ch">
	<article class="stack post-page">
		<nav class="breadcrumbs fs-xs" aria-label="Breadcrumb">
			<a href="/">Home</a>
			<span aria-hidden="true">/</span>
			<a href="/{data.meta.category}">{data.categoryLabel}</a>
			{#if data.meta.short}
				<span aria-hidden="true">/</span>
				<a href="/shorts">Browser Shorts</a>
			{/if}
		</nav>

		<h1 class:short-title={data.meta.short}>{data.meta.title}</h1>

		<p class="byline fs-xs">
			<span>By <a href="/" rel="author">{settings.author.name}</a></span>
			<span aria-hidden="true">·</span>
			<time datetime={publishedIso}>{formatReadableDate(data.meta.date)}</time>
			{#if updatedIso && updatedIso !== publishedIso}
				<span aria-hidden="true">·</span>
				<span>Updated <time datetime={updatedIso}>{formatReadableDate(updatedIso)}</time></span>
			{/if}
		</p>

		{#if data.meta.excerpt}
			<Excerpt slug={data.meta.slug} excerpt={data.meta.excerpt} view="PAGE" />
		{/if}
		<PostTags slug={data.meta.slug} tags={data.meta.tags} />

		<div class="post-content" class:short-article={data.meta.short}>
			{#if data.demo}
				{#key data.meta.slug}
					<ShortDemo post={data.meta} demo={data.demo} />
				{/key}
			{/if}
			<Content />
		</div>
	</article>

	{#if data.relatedPosts.length > 0}
		<nav class="related-posts stack" aria-labelledby="related-heading">
			<h2 id="related-heading" class="h4">Related</h2>
			<ul class="related-list">
				{#each data.relatedPosts as related (related.slug)}
					<li>
						<a href="/{related.category}/{related.slug}">{related.title}</a>
						<time class="fs-xs" datetime={toIsoDate(related.date)}>
							{formatReadableDate(related.date)}
						</time>
					</li>
				{/each}
			</ul>
		</nav>
	{/if}
</section>

<style>
	.post-page {
		--layout-gap: var(--pad-m);
	}

	.breadcrumbs,
	.byline {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
		margin: 0;
		opacity: 0.78;
	}

	.breadcrumbs a,
	.byline a {
		text-decoration: none;
	}

	.breadcrumbs a:hover,
	.byline a:hover {
		text-decoration: underline;
		text-underline-offset: 0.18em;
	}

	.post-content {
		margin-top: var(--vs-l);
	}

	.related-posts {
		margin-block-start: var(--vs-xl);
		padding-block-start: var(--pad-l);
		border-block-start: 1px solid color-mix(in oklab, var(--fg), transparent 86%);
	}

	.related-list {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: var(--pad-s);
	}

	.related-list li {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: baseline;
		gap: 0.5rem 1rem;
	}

	.related-list time {
		opacity: 0.72;
	}
</style>
