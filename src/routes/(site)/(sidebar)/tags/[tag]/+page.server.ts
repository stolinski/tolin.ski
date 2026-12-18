import { error, redirect } from '@sveltejs/kit';
import { SITE_URL, settings } from '$settings';
import { get_all_posts, get_all_tags_from_posts } from '$lib/data/posts';
import { get_all_post_by_tag } from '$lib/data/tags';
import type { PageSeo } from '$types/types';
import { buildCollectionGraph } from '$utils/schema';
import { buildCanonicalUrl, formatDisplayLabel } from '$utils/seo';

const MIN_POSTS_FOR_INDEXED_TAG = 3;

const TAG_REDIRECTS: Record<string, string> = {
	WAAPI: 'waapi',
	podcasting: 'podcast',
};

export function entries() {
	return get_all_tags_from_posts(get_all_posts()).map(([tag]) => ({ tag }));
}

export const load = async function ({ params }) {
	const redirectTag = TAG_REDIRECTS[params.tag];
	if (redirectTag) {
		redirect(301, `/tags/${redirectTag}`);
	}

	const posts = get_all_post_by_tag(params.tag);
	if (posts.length === 0) {
		error(404, 'Tag not found');
	}

	const tag = formatDisplayLabel(params.tag);
	const canonical = buildCanonicalUrl(`/tags/${encodeURIComponent(params.tag)}`);
	const description = `${posts.length} ${posts.length === 1 ? 'post' : 'posts'} tagged ${tag} by ${settings.app_name}.`;

	const seo: PageSeo = {
		title: tag,
		description,
		canonical,
		robots: posts.length < MIN_POSTS_FOR_INDEXED_TAG ? 'noindex, follow' : undefined,
		ogType: 'website',
		schema: buildCollectionGraph({
			name: `${tag} — ${settings.app_name}`,
			description,
			url: canonical,
			breadcrumbs: [
				{ name: 'Home', url: `${SITE_URL}/` },
				{ name: tag, url: canonical },
			],
			items: posts.map((post) => ({
				name: post.title,
				url: `${SITE_URL}/${post.category}/${post.slug}`,
			})),
		}),
	};

	return {
		title: tag,
		seo,
		tag,
		posts,
	};
};
