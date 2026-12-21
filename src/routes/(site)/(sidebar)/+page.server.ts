import { settings } from '$settings';
import type { PageSeo } from '$types/types';
import { buildHomeGraph } from '$utils/schema';

export const load = async function ({ parent }) {
	const { posts: allPosts } = await parent();
	const posts = allPosts.filter(post => !post.short);
	const shorts = allPosts.filter(post => post.short).slice(0, 3);
	const seo: PageSeo = {
		title: settings.app_name,
		description: settings.description,
		ogType: 'website',
		schema: buildHomeGraph(posts, {
			id: 'Q9eh2iJsjxE',
			title: 'The Origins of Level Up Tutorials',
		}),
	};

	return {
		title: settings.app_name,
		seo,
		posts,
		shorts,
	};
};
