<script lang="ts">
	import '@drop-in/graffiti';
	import './styles.css';
	import Header from './Header.svelte';
	import Footer from './Footer.svelte';
	import { page } from '$app/state';
	import { onNavigate } from '$app/navigation';
	import { theme } from '$lib/theme.svelte';
	import HomeHeader from '$lib/HomeHeader.svelte';
	import { SITE_URL, settings } from '$settings';
	import type { PageSeo } from '$types/types';
	import { buildCanonicalUrl, buildJsonLdScriptTag } from '$utils/seo';

	let { children } = $props();

	const seo = $derived((page.data.seo as PageSeo | undefined) ?? {});
	const og_title = $derived(seo.title ?? (page.data.title as string | undefined) ?? settings.app_name);
	const is_home = $derived(page.url.pathname === '/');
	const document_title = $derived(
		is_home
			? `${settings.app_name} — Web Developer, Educator & Syntax Co-Host`
			: `${og_title} | ${settings.app_name}`,
	);
	const description = $derived(seo.description ?? settings.description);
	const canonical = $derived(seo.canonical ?? buildCanonicalUrl(page.url.pathname));
	const og_type = $derived(seo.ogType ?? 'website');
	const og_image = $derived(
		`${SITE_URL}/og${page.url.pathname === '/' ? '/index' : page.url.pathname.replace(/\/+$/, '')}.png`,
	);
	const json_ld_tag = $derived(seo.schema ? buildJsonLdScriptTag(seo.schema) : '');

	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});

	$effect(() => {
		theme.load_state();
	});
</script>

<svelte:head>
	<title>{document_title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	{#if seo.robots}
		<meta name="robots" content={seo.robots} />
	{/if}
	<link rel="alternate" type="application/rss+xml" title={settings.app_name} href={`${SITE_URL}/rss.xml`} />
	<meta property="og:site_name" content={settings.app_name} />
	<meta property="og:type" content={og_type} />
	<meta property="og:title" content={og_title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={og_image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	{#if og_type === 'article'}
		{#if seo.publishedTime}
			<meta property="article:published_time" content={seo.publishedTime} />
		{/if}
		{#if seo.modifiedTime}
			<meta property="article:modified_time" content={seo.modifiedTime} />
		{/if}
		<meta property="article:author" content={settings.author.name} />
		{#if seo.tags}
			{#each seo.tags as tag}
				<meta property="article:tag" content={tag} />
			{/each}
		{/if}
	{/if}
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={og_title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={og_image} />
	<link rel="preload" href="/newake.woff2" as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap"
		rel="stylesheet"
	/>
	{#if json_ld_tag}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html json_ld_tag}
	{/if}
</svelte:head>

{#if is_home}
	<HomeHeader />
{:else}
	<Header />
{/if}

<main id="main">
	<div>
		{@render children()}
	</div>
</main>

<Footer />
