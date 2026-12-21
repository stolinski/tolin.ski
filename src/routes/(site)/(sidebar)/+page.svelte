<script lang="ts">
	import PostListing from '$/lib/PostListing.svelte';
	import ShortList from '$lib/shorts/ShortList.svelte';
	import YoutubeFacade from '$/lib/YoutubeFacade.svelte';

	const { data } = $props();
</script>

<YoutubeFacade id="Q9eh2iJsjxE" title="The Origins of Level Up Tutorials" />

<section class="stack" style="--layout-gap: 4rem;">
	{#if data.shorts.length}
		<div>
			<h2 class="short-title"><a href="/shorts">Browser Shorts ↗</a></h2>
			<ShortList posts={data.shorts} compact />
		</div>
	{/if}
	{#if data.posts?.length > 0}
		{#each data.posts as post (post.slug)}
			<PostListing {post} />
		{/each}
	{:else}
		<p>No posts in this category yet.</p>
	{/if}
</section>

<style>
	section {
		margin-top: 4rem;
	}
</style>
