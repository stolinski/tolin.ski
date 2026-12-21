import type { Post, PostStatus } from '$types/types';

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null;
}

function isPostStatus(value: unknown): value is PostStatus {
	return value === 'LIVE' || value === 'DRAFT';
}

function parsePostMetadata(raw: unknown, slug: string): Post | null {
	if (!isRecord(raw)) return null;
	if (
		typeof raw.title !== 'string' ||
		typeof raw.date !== 'string' ||
		typeof raw.category !== 'string' ||
		!isPostStatus(raw.status)
	) {
		return null;
	}

	const tags = Array.isArray(raw.tags)
		? raw.tags.filter((tag): tag is string => typeof tag === 'string')
		: [];

	return {
		title: raw.title,
		slug,
		date: raw.date,
		updated: typeof raw.updated === 'string' ? raw.updated : undefined,
		description: typeof raw.description === 'string' ? raw.description : undefined,
		tags,
		status: raw.status,
		short: typeof raw.short === 'string' ? raw.short : undefined,
		excerpt: typeof raw.excerpt === 'string' ? raw.excerpt : undefined,
		category: raw.category,
	};
}

export function get_all_posts(): Post[] {
	const posts: Post[] = [];

	const metadataByPath = import.meta.glob<unknown>('/src/posts/*.md', {
		eager: true,
		import: 'metadata',
	});

	for (const [path, metadata] of Object.entries(metadataByPath)) {
		const slug = path.split('/').at(-1)?.replace('.md', '');
		if (!slug) continue;

		const post = parsePostMetadata(metadata, slug);
		if (post && post.status === 'LIVE') {
			posts.push(post);
		}
	}

	return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function get_all_tags_from_posts(posts: Post[]): [string, number][] {
	const tagCounts = new Map<string, number>();

	for (const post of posts) {
		for (const tag of post.tags) {
			tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
		}
	}
	return Array.from(tagCounts.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export function get_all_posts_in_category(category: string): Post[] {
	return get_all_posts().filter((post) => post.category === category);
}

export function get_related_posts(current: Pick<Post, 'slug' | 'category' | 'tags'>, limit = 3): Post[] {
	const currentTags = new Set(current.tags.map((tag) => tag.toLowerCase()));

	return get_all_posts()
		.filter((candidate) => candidate.slug !== current.slug)
		.map((candidate) => {
			let score = 0;
			for (const tag of candidate.tags) {
				if (currentTags.has(tag.toLowerCase())) score += 3;
			}
			if (candidate.category === current.category) score += 1;
			return { candidate, score };
		})
		.filter(({ score }) => score > 0)
		.sort(
			(a, b) =>
				b.score - a.score ||
				new Date(b.candidate.date).getTime() - new Date(a.candidate.date).getTime(),
		)
		.slice(0, limit)
		.map(({ candidate }) => candidate);
}
