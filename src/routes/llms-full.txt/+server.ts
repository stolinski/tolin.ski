import { SITE_URL, settings } from '$settings';
import { get_all_posts } from '$lib/data/posts';
import {
	expandMarkdownDemos,
	getShortDemo,
	readRawPostMarkdown,
	resolvePostDescription,
} from '$lib/server/content';
import { formatDisplayLabel, toIsoDate } from '$utils/seo';

export const prerender = true;

export async function GET() {
	const posts = get_all_posts();

	const sections: string[] = [
		`# ${settings.app_name} — Full Site Content (${SITE_URL})`,
		'',
		`> ${settings.description}`,
		'',
		`Author: ${settings.author.name} (${settings.author.jobTitle})`,
		`Profiles: ${settings.author.sameAs.join(', ')}`,
		'',
		'---',
		'',
	];

	for (const post of posts) {
		const raw = await readRawPostMarkdown(post.slug);
		if (!raw) continue;

		const description = resolvePostDescription(post, raw);
		const body = await expandMarkdownDemos(raw);
		const demo = getShortDemo(post);
		const media = `${SITE_URL}/short-assets/${post.slug}`;
		const url = `${SITE_URL}/${post.category}/${post.slug}`;

		sections.push(
			`## ${post.title}`,
			'',
			`- URL: ${url}`,
			`- Category: ${formatDisplayLabel(post.category)}`,
			`- Published: ${toIsoDate(post.date)}`,
			...(post.updated ? [`- Updated: ${toIsoDate(post.updated)}`] : []),
			`- Tags: ${post.tags.join(', ')}`,
			`- Summary: ${description}`,
			'',
			body,
			...(demo ? [
				'', `[Video](${media}/short.mp4) · [Live demo](${media}/demo/)`, demo.tryIt,
				'', '### Send your agent this prompt', '', '```text', demo.prompt, '```',
			] : []),
			'',
			'---',
			'',
		);
	}

	return new Response(sections.join('\n'), {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
		},
	});
}
