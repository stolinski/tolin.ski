import { SITE_URL } from '$settings';
import { get_all_categories } from '$lib/data/categories';
import { get_all_posts, get_all_tags_from_posts } from '$lib/data/posts';
import { getAllDemoNames } from '$lib/server/content';
import { escapeXml, toIsoDate } from '$utils/seo';

export const prerender = true;

const MIN_POSTS_FOR_INDEXED_TAG = 3;

type SitemapEntry = {
	loc: string;
	lastmod?: string;
};

export async function GET() {
	const posts = get_all_posts();
	const categories = get_all_categories();
	const tags = get_all_tags_from_posts(posts);
	const demos = await getAllDemoNames();

	const latestPostDate = posts[0] ? toIsoDate(posts[0].updated ?? posts[0].date) : undefined;

	const entries: SitemapEntry[] = [{ loc: `${SITE_URL}/`, lastmod: latestPostDate }];

	for (const category of categories) {
		const categoryPosts = posts.filter((post) => post.category === category.slug);
		const lastmod = categoryPosts[0]
			? toIsoDate(categoryPosts[0].updated ?? categoryPosts[0].date)
			: latestPostDate;
		entries.push({ loc: `${SITE_URL}/${category.slug}`, lastmod });
	}

	for (const post of posts) {
		entries.push({
			loc: `${SITE_URL}/${post.category}/${post.slug}`,
			lastmod: toIsoDate(post.updated ?? post.date),
		});
	}

	for (const [tag, count] of tags) {
		if (count < MIN_POSTS_FOR_INDEXED_TAG) continue;
		const tagPosts = posts.filter((post) => post.tags.includes(tag));
		const lastmod = tagPosts[0] ? toIsoDate(tagPosts[0].updated ?? tagPosts[0].date) : latestPostDate;
		entries.push({ loc: `${SITE_URL}/tags/${encodeURIComponent(tag)}`, lastmod });
	}

	const latestShort = posts.find(post => post.short);
	if (latestShort) entries.push({ loc: `${SITE_URL}/shorts`, lastmod: toIsoDate(latestShort.date) });
	entries.push({ loc: `${SITE_URL}/demos`, lastmod: latestPostDate });
	for (const demo of demos) {
		entries.push({ loc: `${SITE_URL}/demos/${demo}` });
	}

	const urlNodes = entries
		.map(({ loc, lastmod }) => {
			const lastmodTag = lastmod ? `\n    <lastmod>${escapeXml(lastmod)}</lastmod>` : '';
			return `  <url>\n    <loc>${escapeXml(loc)}</loc>${lastmodTag}\n  </url>`;
		})
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlNodes}\n</urlset>\n`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
		},
	});
}
