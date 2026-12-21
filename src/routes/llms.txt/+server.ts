import { SITE_URL, settings } from '$settings';
import { get_all_posts } from '$lib/data/posts';
import { getAllDemoNames, readRawPostMarkdown, resolvePostDescription } from '$lib/server/content';
import { formatDemoTitle, formatDisplayLabel, toIsoDate } from '$utils/seo';

export const prerender = true;

const CATEGORY_ORDER = ['posts', 'cool-treats', 'talks', 'projects', 'guest-spots'];

export async function GET() {
	const posts = get_all_posts();
	const demos = await getAllDemoNames();

	const lines: string[] = [
		`# ${settings.app_name}`,
		'',
		`> ${settings.description}`,
		'',
		'## Identity & Profiles',
		'',
		`- Website: ${SITE_URL}/`,
		...settings.author.sameAs.map((url) => `- ${url}`),
		'',
		`- [Browser Shorts](${SITE_URL}/shorts): Short videos, live examples, code and prompts for reviewing an app.`,
		'',
		'## Machine-Readable Feeds',
		'',
		`- [Full Markdown Corpus](${SITE_URL}/llms-full.txt): Complete text and code of every published post and embedded demo.`,
		`- [RSS Feed](${SITE_URL}/rss.xml): Latest posts, demos, and talks.`,
		`- [Sitemap](${SITE_URL}/sitemap.xml): Canonical index of all public pages.`,
		'',
	];

	for (const category of CATEGORY_ORDER) {
		const categoryPosts = posts.filter((post) => post.category === category);
		if (categoryPosts.length === 0) continue;

		lines.push(`## ${formatDisplayLabel(category)}`, '');
		for (const post of categoryPosts) {
			const raw = await readRawPostMarkdown(post.slug);
			const description = resolvePostDescription(post, raw);
			const url = `${SITE_URL}/${post.category}/${post.slug}`;
			lines.push(`- [${post.title}](${url}) (${toIsoDate(post.date)}): ${description}`);
		}
		lines.push('');
	}

	lines.push('## Interactive Web Platform Demos', '');
	lines.push(`- [All Demos Index](${SITE_URL}/demos): ${demos.length} zero-dependency HTML & CSS demos.`);
	for (const demo of demos) {
		lines.push(`- [${formatDemoTitle(demo)}](${SITE_URL}/demos/${demo})`);
	}
	lines.push('');

	return new Response(lines.join('\n'), {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
		},
	});
}
