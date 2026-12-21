import { SITE_URL } from '$settings';
import type { PageServerLoad } from './$types';
import { buildCollectionGraph } from '$utils/schema';

export const load: PageServerLoad = async ({ parent }) => {
	const { posts } = await parent();
	const shorts = posts.filter((post) => post.short);
	const title = 'Browser Shorts';
	const canonical = `${SITE_URL}/shorts`;
	return {
		title,
		shorts,
		seo: {
			title,
			canonical,
			description:
				'Ten-second browser tips with working demos, code and prompts to find uses in your own app.',
			schema: buildCollectionGraph({
				name: title,
				description: 'Browser features in action, with live demos and code.',
				url: canonical,
				breadcrumbs: [
					{ name: 'Home', url: SITE_URL + '/' },
					{ name: title, url: canonical },
				],
				items: shorts.map((post) => ({
					name: post.title,
					url: `${SITE_URL}/${post.category}/${post.slug}`,
				})),
			}),
		},
	};
};
