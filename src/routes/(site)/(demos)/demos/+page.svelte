<script lang="ts">
	const { data } = $props();
</script>

<section class="layout-readable center stack" style="--layout-max-width: 72ch">
	<h1>All Demos</h1>

	{#each data.demos as group (group.label)}
		<section class="stack" style="--layout-gap: var(--pad-s)">
			<h2 class="h3">{group.label}</h2>
			<ul>
				{#each group.items as child (child.path)}
					<li><a href={`/demos/${child.path}`}>{child.name}</a></li>
				{/each}
			</ul>
		</section>
	{/each}
</section>
