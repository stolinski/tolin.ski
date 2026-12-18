<script lang="ts">
	import Iframe from '$/lib/Iframe.svelte';
	const { data } = $props();
</script>

<section class="layout-readable center stack" style="--layout-max-width: 72ch">
	<nav class="breadcrumbs fs-xs" aria-label="Breadcrumb">
		<a href="/">Home</a>
		<span aria-hidden="true">/</span>
		<a href="/demos">Demos</a>
	</nav>

	<h1>{data.title}</h1>

	<div class="demo-wrap">
		<Iframe path={data.file_name} raw={data.raw} code={data.code} title={data.title} />
	</div>
</section>

<style>
	.breadcrumbs {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		opacity: 0.78;
	}

	.breadcrumbs a {
		text-decoration: none;
	}

	.breadcrumbs a:hover {
		text-decoration: underline;
		text-underline-offset: 0.18em;
	}

	.demo-wrap {
		padding-block: 1rem;
	}

	:global(iframe) {
		width: 100%;
	}
</style>
