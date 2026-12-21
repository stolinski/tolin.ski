import { SITE_URL, settings } from '$settings';
import type { BreadcrumbItem, Post, YoutubeVideo } from '$types/types';
import { formatDisplayLabel, toIsoDate, toIsoDateTime } from './seo';

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function buildPersonNode(): Record<string, unknown> {
	return {
		'@type': 'Person',
		'@id': PERSON_ID,
		name: settings.author.name,
		alternateName: settings.author.alternateName,
		url: `${SITE_URL}/`,
		jobTitle: settings.author.jobTitle,
		description: settings.author.description,
		worksFor: {
			'@type': 'Organization',
			name: settings.author.worksFor.name,
			url: settings.author.worksFor.url,
		},
		knowsAbout: [...settings.author.knowsAbout],
		sameAs: [...settings.author.sameAs],
	};
}

export function buildWebsiteNode(): Record<string, unknown> {
	return {
		'@type': 'WebSite',
		'@id': WEBSITE_ID,
		url: `${SITE_URL}/`,
		name: settings.app_name,
		description: settings.description,
		inLanguage: 'en-US',
		author: { '@id': PERSON_ID },
		publisher: { '@id': PERSON_ID },
	};
}

export function buildBreadcrumbNode(
	pageUrl: string,
	items: BreadcrumbItem[],
): Record<string, unknown> {
	return {
		'@type': 'BreadcrumbList',
		'@id': `${pageUrl}#breadcrumb`,
		itemListElement: items.map((item, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: item.name,
			item: item.url,
		})),
	};
}

function buildVideoNodes(
	pageUrl: string,
	videos: YoutubeVideo[],
	uploadDate: string,
	description: string,
): Record<string, unknown>[] {
	return videos.map((video) => ({
		'@type': 'VideoObject',
		'@id': `${pageUrl}#video-${video.id}`,
		name: video.title,
		description,
		thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
		embedUrl: `https://www.youtube.com/embed/${video.id}`,
		contentUrl: `https://www.youtube.com/watch?v=${video.id}`,
		uploadDate: toIsoDateTime(uploadDate),
		author: { '@id': PERSON_ID },
	}));
}

export function buildHomeGraph(posts: Post[], featuredVideo: YoutubeVideo): Record<string, unknown> {
	const pageUrl = `${SITE_URL}/`;
	return {
		'@context': 'https://schema.org',
		'@graph': [
			buildPersonNode(),
			buildWebsiteNode(),
			{
				'@type': 'ProfilePage',
				'@id': `${pageUrl}#webpage`,
				url: pageUrl,
				name: settings.app_name,
				description: settings.description,
				isPartOf: { '@id': WEBSITE_ID },
				mainEntity: { '@id': PERSON_ID },
				inLanguage: 'en-US',
			},
			{
				'@type': 'ItemList',
				'@id': `${pageUrl}#posts`,
				name: 'Recent writing, talks, and demos by Scott Tolinski',
				numberOfItems: posts.length,
				itemListElement: posts.slice(0, 15).map((post, index) => ({
					'@type': 'ListItem',
					position: index + 1,
					url: `${SITE_URL}/${post.category}/${post.slug}`,
					name: post.title,
				})),
			},
			...buildVideoNodes(
				pageUrl,
				[featuredVideo],
				'2024-05-01',
				'The Origins of Level Up Tutorials by Scott Tolinski.',
			),
		],
	};
}

export function buildPostGraph(params: {
	post: Post;
	url: string;
	description: string;
	imageUrl: string;
	wordCount: number;
	videos: YoutubeVideo[];
}): Record<string, unknown> {
	const { post, url, description, imageUrl, wordCount, videos } = params;
	const categoryLabel = formatDisplayLabel(post.category);
	const isTechnical = post.category === 'cool-treats' || post.category === 'projects';
	const publishedIso = toIsoDate(post.date);
	const modifiedIso = toIsoDate(post.updated ?? post.date);

	const breadcrumbs: BreadcrumbItem[] = [
		{ name: 'Home', url: `${SITE_URL}/` },
		{ name: categoryLabel, url: `${SITE_URL}/${post.category}` },
		{ name: post.title, url },
	];

	const articleNode: Record<string, unknown> = {
		'@type': isTechnical ? 'TechArticle' : 'BlogPosting',
		'@id': `${url}#article`,
		headline: post.title,
		description,
		url,
		mainEntityOfPage: { '@id': `${url}#webpage` },
		datePublished: publishedIso,
		dateModified: modifiedIso,
		author: { '@id': PERSON_ID },
		publisher: { '@id': PERSON_ID },
		image: {
			'@type': 'ImageObject',
			url: imageUrl,
			width: 1200,
			height: 630,
		},
		articleSection: categoryLabel,
		keywords: post.tags.join(', '),
		wordCount,
		inLanguage: 'en-US',
	};

	const videoNodes = buildVideoNodes(url, videos, publishedIso, description);
	if (post.short) {
		const media = `${SITE_URL}/short-assets/${post.slug}`;
		videoNodes.push({
			'@type': 'VideoObject',
			'@id': `${url}#video`,
			name: post.title,
			description,
			thumbnailUrl: `${media}/poster.jpg`,
			contentUrl: `${media}/short.mp4`,
			duration: 'PT10S',
			uploadDate: toIsoDateTime(post.date),
			author: { '@id': PERSON_ID },
		});
	}
	if (videoNodes.length > 0) {
		articleNode.video = videoNodes.map((node) => ({ '@id': node['@id'] }));
	}

	return {
		'@context': 'https://schema.org',
		'@graph': [
			buildPersonNode(),
			buildWebsiteNode(),
			{
				'@type': 'WebPage',
				'@id': `${url}#webpage`,
				url,
				name: post.title,
				description,
				isPartOf: { '@id': WEBSITE_ID },
				breadcrumb: { '@id': `${url}#breadcrumb` },
				mainEntity: { '@id': `${url}#article` },
				inLanguage: 'en-US',
			},
			articleNode,
			buildBreadcrumbNode(url, breadcrumbs),
			...videoNodes,
		],
	};
}

export function buildCollectionGraph(params: {
	name: string;
	description: string;
	url: string;
	breadcrumbs: BreadcrumbItem[];
	items: { name: string; url: string }[];
}): Record<string, unknown> {
	const { name, description, url, breadcrumbs, items } = params;
	return {
		'@context': 'https://schema.org',
		'@graph': [
			buildPersonNode(),
			buildWebsiteNode(),
			{
				'@type': 'CollectionPage',
				'@id': `${url}#webpage`,
				url,
				name,
				description,
				isPartOf: { '@id': WEBSITE_ID },
				breadcrumb: { '@id': `${url}#breadcrumb` },
				mainEntity: { '@id': `${url}#list` },
				inLanguage: 'en-US',
			},
			{
				'@type': 'ItemList',
				'@id': `${url}#list`,
				name,
				numberOfItems: items.length,
				itemListElement: items.map((item, index) => ({
					'@type': 'ListItem',
					position: index + 1,
					name: item.name,
					url: item.url,
				})),
			},
			buildBreadcrumbNode(url, breadcrumbs),
		],
	};
}

export function buildDemoGraph(params: {
	title: string;
	description: string;
	url: string;
	imageUrl: string;
}): Record<string, unknown> {
	const { title, description, url, imageUrl } = params;
	const breadcrumbs: BreadcrumbItem[] = [
		{ name: 'Home', url: `${SITE_URL}/` },
		{ name: 'Demos', url: `${SITE_URL}/demos` },
		{ name: title, url },
	];
	return {
		'@context': 'https://schema.org',
		'@graph': [
			buildPersonNode(),
			buildWebsiteNode(),
			{
				'@type': 'TechArticle',
				'@id': `${url}#demo`,
				headline: title,
				description,
				url,
				author: { '@id': PERSON_ID },
				publisher: { '@id': PERSON_ID },
				image: {
					'@type': 'ImageObject',
					url: imageUrl,
					width: 1200,
					height: 630,
				},
				articleSection: 'Demos',
				inLanguage: 'en-US',
			},
			buildBreadcrumbNode(url, breadcrumbs),
		],
	};
}
