import { SITE_URL, settings } from '$settings';
import { getAllDemoNames } from '$lib/server/content';
import type { PageSeo } from '$types/types';
import { buildCollectionGraph } from '$utils/schema';
import { buildCanonicalUrl, formatDemoTitle, formatDisplayLabel } from '$utils/seo';

type DemoItem = {
	name: string;
	path: string;
};

type DemoGroup = {
	label: string;
	items: DemoItem[];
};

export const load = async function () {
	const demoNames = await getAllDemoNames();
	const grouped = new Map<string, DemoItem[]>();

	for (const fileName of demoNames) {
		const [groupKey] = fileName.split('-');
		const label = formatDisplayLabel(groupKey.replaceAll('_', '-'));
		const list = grouped.get(label) ?? [];
		list.push({
			name: formatDemoTitle(fileName),
			path: fileName,
		});
		grouped.set(label, list);
	}

	const demos: DemoGroup[] = Array.from(grouped.entries()).map(([label, items]) => ({
		label,
		items,
	}));

	const title = 'All Demos';
	const canonical = buildCanonicalUrl('/demos');
	const description = `Interactive zero-dependency HTML, CSS, and Web Platform API demos with source code by ${settings.app_name}.`;

	const seo: PageSeo = {
		title,
		description,
		canonical,
		ogType: 'website',
		schema: buildCollectionGraph({
			name: `${title} — ${settings.app_name}`,
			description,
			url: canonical,
			breadcrumbs: [
				{ name: 'Home', url: `${SITE_URL}/` },
				{ name: 'Demos', url: canonical },
			],
			items: demoNames.map((fileName) => ({
				name: formatDemoTitle(fileName),
				url: `${SITE_URL}/demos/${fileName}`,
			})),
		}),
	};

	return {
		title,
		seo,
		demos,
	};
};
