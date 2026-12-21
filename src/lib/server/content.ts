import { createHighlighter, type Highlighter } from 'shiki';
import syntax_theme from '$/syntax.js';
import {
	countWords,
	extractFirstParagraph,
	extractYoutubeVideos,
	stripHtml,
	truncateDescription,
} from '$utils/seo';
import type { Post, YoutubeVideo } from '$types/types';

const rawPostsByPath = import.meta.glob<string>('/src/posts/*.md', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const rawDemosByPath = import.meta.glob<string>('/src/demo/*.html', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const shorts = import.meta.glob<{
	tryIt: string;
	comparison?: { label: string; off: string };
	prompt: string;
}>('/src/posts/*.short.json', { eager: true, import: 'default' });

export function getShortDemo(post: Post) {
	if (!post.short) return null;
	const demo = shorts[`/src/posts/${post.slug}.short.json`];
	if (!demo?.prompt || !demo.tryIt) throw new Error(`Missing demo or prompt for ${post.slug}`);
	return demo;
}

let highlighterPromise: Promise<Highlighter> | null = null;

async function getServerHighlighter(): Promise<Highlighter> {
	if (!highlighterPromise) {
		highlighterPromise = createHighlighter({
			themes: [syntax_theme as unknown as Parameters<typeof createHighlighter>[0]['themes'][number]],
			langs: ['html'],
		});
	}
	return highlighterPromise;
}

export async function getAllDemoNames(): Promise<string[]> {
	return Object.keys(rawDemosByPath)
		.map((filePath) => filePath.split('/').at(-1)?.replace(/\.html$/, '') ?? '')
		.filter(Boolean)
		.sort();
}

export async function readDemoRaw(fileName: string): Promise<string | null> {
	if (!/^[a-zA-Z0-9_-]+$/.test(fileName)) return null;
	return rawDemosByPath[`/src/demo/${fileName}.html`] ?? null;
}

export async function getHighlightedDemo(
	fileName: string,
): Promise<{ raw: string; code: string } | null> {
	const raw = await readDemoRaw(fileName);
	if (raw === null) return null;
	const highlighter = await getServerHighlighter();
	const code = highlighter.codeToHtml(raw, {
		lang: 'html',
		theme: 'syntax',
	});
	return { raw, code };
}

export async function readRawPostMarkdown(slug: string): Promise<string | null> {
	if (!/^[a-zA-Z0-9_-]+$/.test(slug)) return null;
	return rawPostsByPath[`/src/posts/${slug}.md`] ?? null;
}

export async function expandMarkdownDemos(markdown: string): Promise<string> {
	const cleaned = markdown
		.replace(/^---[\s\S]*?---\s*/, '')
		.replace(/<svelte:head>[\s\S]*?<\/svelte:head>\s*/gi, '')
		.replace(/<script>[\s\S]*?<\/script>\s*/gi, '')
		.replace(/<!--\s*excerpt\s*-->\s*/gi, '');

	const matches = [...cleaned.matchAll(/^\$\$\s+(\S+)\s*$/gm)];
	if (matches.length === 0) return cleaned.trim();

	let result = cleaned;
	for (const match of matches) {
		const [fullMatch, demoName] = match;
		const demoRaw = await readDemoRaw(demoName);
		if (demoRaw !== null) {
			const block = `\`\`\`html\n${demoRaw.trim()}\n\`\`\``;
			result = result.replace(fullMatch, block);
		}
	}
	return result.trim();
}

export function resolvePostDescription(post: Post, rawMarkdown: string | null): string {
	if (post.description?.trim()) {
		return truncateDescription(post.description);
	}
	if (post.excerpt?.trim()) {
		const plainExcerpt = stripHtml(post.excerpt);
		if (plainExcerpt) return truncateDescription(plainExcerpt);
	}
	if (rawMarkdown) {
		const firstParagraph = extractFirstParagraph(rawMarkdown);
		if (firstParagraph) return truncateDescription(firstParagraph);
	}
	return truncateDescription(`${post.title} — by Scott Tolinski.`);
}

export async function getPostSeoDetails(
	post: Post,
): Promise<{ description: string; wordCount: number; videos: YoutubeVideo[] }> {
	const rawMarkdown = await readRawPostMarkdown(post.slug);
	const description = resolvePostDescription(post, rawMarkdown);
	const wordCount = rawMarkdown ? countWords(rawMarkdown) : 0;
	const videos = rawMarkdown ? extractYoutubeVideos(rawMarkdown, post.title) : [];
	return { description, wordCount, videos };
}
