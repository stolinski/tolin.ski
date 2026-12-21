<script lang="ts">
	import ShortList from '$lib/shorts/ShortList.svelte';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
</script>

<h1 class="short-title">Browser Shorts</h1>
<ShortList posts={data.shorts} />
