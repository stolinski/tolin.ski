import type { Category } from '$types/types';
import { formatDisplayLabel } from '$utils/seo';

function isCategoryMetadata(value: unknown): value is { icon: string; description?: string } {
	return (
		typeof value === 'object' &&
		value !== null &&
		'icon' in value &&
		typeof (value as { icon: unknown }).icon === 'string'
	);
}

export function get_all_categories(): Category[] {
	const categories: Category[] = [];

	const metadataByPath = import.meta.glob<unknown>('/src/categories/*.md', {
		eager: true,
		import: 'metadata',
	});

	for (const [path, metadata] of Object.entries(metadataByPath)) {
		const slug = path.split('/').at(-1)?.replace('.md', '');
		if (!slug || !isCategoryMetadata(metadata)) continue;

		categories.push({
			name: formatDisplayLabel(slug),
			description: metadata.description,
			slug,
			metadata,
		});
	}

	return categories.sort((a, b) => a.name.localeCompare(b.name));
}
