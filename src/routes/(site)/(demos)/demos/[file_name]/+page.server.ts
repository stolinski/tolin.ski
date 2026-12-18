import { error } from '@sveltejs/kit';
import { SITE_URL, settings } from '$settings';
import { getAllDemoNames, getHighlightedDemo } from '$lib/server/content';
import type { PageSeo } from '$types/types';
import { buildDemoGraph } from '$utils/schema';
import { buildCanonicalUrl, formatDemoTitle } from '$utils/seo';

export async function entries() {
	const demoNames = await getAllDemoNames();
	return demoNames.map((file_name) => ({ file_name }));
}

export const load = async function ({ params }) {
	const demo = await getHighlightedDemo(params.file_name);
	if (!demo) {
		error(404, 'Demo not found');
	}

	const title = formatDemoTitle(params.file_name);
	const canonical = buildCanonicalUrl(`/demos/${params.file_name}`);
	const imageUrl = `${SITE_URL}/og/demos/${params.file_name}.png`;
	const description = `Live interactive ${title} demo with full HTML and CSS source code by ${settings.app_name}.`;

	const seo: PageSeo = {
		title,
		description,
		canonical,
		ogType: 'article',
		schema: buildDemoGraph({
			title,
			description,
			url: canonical,
			imageUrl,
		}),
	};

	return {
		title,
		seo,
		file_name: params.file_name,
		raw: demo.raw,
		code: demo.code,
	};
};
