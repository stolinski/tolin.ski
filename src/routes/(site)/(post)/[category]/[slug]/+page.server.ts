import { error, redirect } from '@sveltejs/kit';
import { SITE_URL } from '$settings';
import { get_all_posts, get_related_posts } from '$lib/data/posts';
import { getPostSeoDetails, getShortDemo } from '$lib/server/content';
import type { PageSeo } from '$types/types';
import { buildPostGraph } from '$utils/schema';
import { buildCanonicalUrl, formatDisplayLabel, toIsoDate } from '$utils/seo';

const SLUG_REDIRECTS: Record<string, string> = {
	'posts/utlility-sprinkles': '/posts/utility-sprinkles',
};

export function entries() {
	return get_all_posts().map((post) => ({
		category: post.category,
		slug: post.slug,
	}));
}

export const load = async function ({ params }) {
	const redirectTarget = SLUG_REDIRECTS[`${params.category}/${params.slug}`];
	if (redirectTarget) {
		redirect(301, redirectTarget);
	}

	const post = get_all_posts().find(
		(item) => item.slug === params.slug && item.category === params.category,
	);
	if (!post) {
		error(404, 'Post not found');
	}

	const { description, wordCount, videos } = await getPostSeoDetails(post);
	const canonical = buildCanonicalUrl(`/${post.category}/${post.slug}`);
	const imageUrl = `${SITE_URL}/og/${post.category}/${post.slug}.png`;
	const publishedTime = toIsoDate(post.date);
	const modifiedTime = toIsoDate(post.updated ?? post.date);

	const seo: PageSeo = {
		title: post.title,
		description,
		canonical,
		ogType: 'article',
		publishedTime,
		modifiedTime,
		tags: post.tags,
		schema: buildPostGraph({
			post,
			url: canonical,
			description,
			imageUrl,
			wordCount,
			videos,
		}),
	};

	return {
		title: post.title,
		seo,
		meta: post,
		demo: getShortDemo(post),
		categoryLabel: formatDisplayLabel(post.category),
		relatedPosts: get_related_posts(post, 3),
	};
};
