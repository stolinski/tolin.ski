import { error } from '@sveltejs/kit';
import { SITE_URL, settings } from '$settings';
import { get_all_categories } from '$lib/data/categories';
import { get_all_posts_in_category } from '$lib/data/posts';
import type { PageSeo } from '$types/types';
import { buildCollectionGraph } from '$utils/schema';
import { buildCanonicalUrl, formatDisplayLabel } from '$utils/seo';

export function entries() {
	return get_all_categories().map((category) => ({
		category: category.slug,
	}));
}

export const load = async function ({ params }) {
	const categoryInfo = get_all_categories().find((item) => item.slug === params.category);
	if (!categoryInfo) {
		error(404, 'Category not found');
	}

	const name = formatDisplayLabel(params.category);
	const posts = get_all_posts_in_category(params.category);
	const canonical = buildCanonicalUrl(`/${params.category}`);
	const description =
		categoryInfo.description ?? `${name} by ${settings.app_name}. Notes, demos, talks, and projects.`;

	const seo: PageSeo = {
		title: name,
		description,
		canonical,
		ogType: 'website',
		schema: buildCollectionGraph({
			name,
			description,
			url: canonical,
			breadcrumbs: [
				{ name: 'Home', url: `${SITE_URL}/` },
				{ name, url: canonical },
			],
			items: posts.map((post) => ({
				name: post.title,
				url: `${SITE_URL}/${post.category}/${post.slug}`,
			})),
		}),
	};

	return {
		title: name,
		seo,
		category: name,
		posts,
	};
};
