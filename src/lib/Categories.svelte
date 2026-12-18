<script lang="ts">
	const {
		categories,
	}: {
		categories: {
			name: string;
			slug: string;
			metadata: {
				icon: string;
			};
		}[];
	} = $props();
</script>

<section class="stack">
	<h2 class="h6">Categories</h2>
	<ul>
		{#each categories as category}
			<li>
				<a href="/{category.slug}">{category?.metadata?.icon} {category.name}</a>
			</li>
		{/each}
	</ul>
</section>

<style>
	ul {
		list-style: none;
		padding: 0;
		margin: 0;
		a {
			text-decoration: none;
			color: var(--fg);
		}
	}
</style>
