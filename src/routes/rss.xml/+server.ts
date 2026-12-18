import { SITE_URL, settings } from '$settings';
import { get_all_posts } from '$lib/data/posts';
import { readRawPostMarkdown, resolvePostDescription } from '$lib/server/content';
import { escapeXml, toIsoDate } from '$utils/seo';

export const prerender = true;

function toRfc2822(dateStr: string): string {
	const iso = toIsoDate(dateStr);
	const parsed = new Date(`${iso}T12:00:00Z`);
	return Number.isNaN(parsed.getTime()) ? new Date().toUTCString() : parsed.toUTCString();
}

export async function GET() {
	const posts = get_all_posts();
	const lastBuildDate = posts[0] ? toRfc2822(posts[0].updated ?? posts[0].date) : new Date().toUTCString();

	const items: string[] = [];
	for (const post of posts) {
		const raw = await readRawPostMarkdown(post.slug);
		const description = resolvePostDescription(post, raw);
		const url = `${SITE_URL}/${post.category}/${post.slug}`;
		const categories = [post.category, ...post.tags]
			.map((tag) => `      <category>${escapeXml(tag)}</category>`)
			.join('\n');

		items.push(
			`    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <pubDate>${escapeXml(toRfc2822(post.date))}</pubDate>
      <description>${escapeXml(description)}</description>
${categories}
    </item>`,
		);
	}

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(settings.app_name)}</title>
    <link>${SITE_URL}/</link>
    <description>${escapeXml(settings.description)}</description>
    <language>en-us</language>
    <lastBuildDate>${escapeXml(lastBuildDate)}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/rss+xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
		},
	});
}
