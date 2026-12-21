import { SITE_URL } from '$settings';
import type { YoutubeVideo } from '$types/types';

const LABEL_OVERRIDES: Record<string, string> = {
	ai: 'AI',
	css: 'CSS',
	html: 'HTML',
	js: 'JS',
	gpu: 'GPU',
	waapi: 'WAAPI',
	sqlite: 'SQLite',
	youtube: 'YouTube',
	javascript: 'JavaScript',
	typescript: 'TypeScript',
	denverscript: 'DenverScript',
	'dev-tools': 'Dev Tools',
	'local-first': 'Local-First',
	'utility-css': 'Utility CSS',
	'svelte-5': 'Svelte 5',
	'svelte-summit': 'Svelte Summit',
	'scroll-snap': 'Scroll Snap',
	'slide-show': 'Slide Show',
	'cool-treats': 'Cool Treats',
	'guest-spots': 'Guest Spots',
	'mobile-nav': 'Mobile Nav',
	'color-scheme': 'Color Scheme',
	cssonly: 'CSS Only',
	viewtransitions: 'View Transitions',
	slideshow: 'Slide Show',
	swiperindicators: 'Swiper Indicators',
};

export function formatDisplayLabel(slug: string): string {
	const normalized = slug.trim().toLowerCase().replaceAll('_', '-');
	if (LABEL_OVERRIDES[normalized]) {
		return LABEL_OVERRIDES[normalized];
	}
	return normalized
		.split('-')
		.filter(Boolean)
		.map((word) => {
			if (LABEL_OVERRIDES[word]) return LABEL_OVERRIDES[word];
			return word.charAt(0).toUpperCase() + word.slice(1);
		})
		.join(' ');
}

export function formatDemoTitle(fileName: string): string {
	const [rawGroup, ...rest] = fileName.split('-');
	const group = formatDisplayLabel(rawGroup.replaceAll('_', '-'));
	const rawVariant = rest.join('-');
	if (!rawVariant) return group;
	const variantKey = rawVariant.toLowerCase();
	if (LABEL_OVERRIDES[variantKey]) {
		return `${group}: ${LABEL_OVERRIDES[variantKey]}`;
	}
	const spacedVariant = rawVariant
		.replace(/([a-z])([A-Z])/g, '$1 $2')
		.replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
		.split(/[\s_-]+/)
		.filter(Boolean)
		.map((part) => LABEL_OVERRIDES[part.toLowerCase()] ?? part.charAt(0).toUpperCase() + part.slice(1))
		.join(' ');
	return `${group}: ${spacedVariant}`;
}

export function stripHtml(input: string): string {
	return input
		.replace(/<script[\s\S]*?<\/script>/gi, ' ')
		.replace(/<style[\s\S]*?<\/style>/gi, ' ')
		.replace(/<[^>]+>/g, ' ')
		.replace(/&amp;/g, '&')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#x3C;/gi, '<')
		.replace(/&#39;/g, "'")
		.replace(/&nbsp;/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

export function stripMarkdown(input: string): string {
	return input
		.replace(/^---[\s\S]*?---\s*/, '')
		.replace(/<svelte:head>[\s\S]*?<\/svelte:head>/gi, ' ')
		.replace(/<script[\s\S]*?<\/script>/gi, ' ')
		.replace(/<style[\s\S]*?<\/style>/gi, ' ')
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/^\$\$\s+\S+$/gm, ' ')
		.replace(/<[^>]+>/g, ' ')
		.replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
		.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
		.replace(/[#>*_`~]/g, '')
		.replace(/\s+/g, ' ')
		.trim();
}

export function truncateDescription(text: string, maxLength = 158): string {
	const cleaned = text.replace(/\s+/g, ' ').trim();
	if (cleaned.length <= maxLength) return cleaned;
	const sliced = cleaned.slice(0, maxLength - 1);
	const lastSpace = sliced.lastIndexOf(' ');
	const base = lastSpace > maxLength * 0.6 ? sliced.slice(0, lastSpace) : sliced;
	return `${base.replace(/[,.;:\-–—]+$/, '').trim()}…`;
}

export function extractFirstParagraph(rawMarkdown: string): string {
	const body = rawMarkdown
		.replace(/^---[\s\S]*?---\s*/, '')
		.replace(/<svelte:head>[\s\S]*?<\/svelte:head>/gi, '')
		.replace(/<script[\s\S]*?<\/script>/gi, '')
		.replace(/```[\s\S]*?```/g, '')
		.replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
		.replace(/<!--\s*excerpt\s*-->/gi, '');

	const blocks = body
		.split(/\n\s*\n/)
		.map((block) => block.trim())
		.filter(
			(block) =>
				block.length > 0 &&
				!block.startsWith('#') &&
				!block.startsWith('$$') &&
				!block.startsWith('___') &&
				!block.startsWith('---') &&
				!block.startsWith('- ') &&
				!block.startsWith('* '),
		);

	for (const block of blocks) {
		const plain = stripMarkdown(block);
		if (plain.length >= 25) {
			return plain;
		}
	}
	return '';
}

export function extractYoutubeVideos(rawContent: string, fallbackTitle: string): YoutubeVideo[] {
	const videos: YoutubeVideo[] = [];
	const seen = new Set<string>();
	const iframeRegex = /<iframe\b[^>]*src=["']https?:\/\/(?:www\.)?youtube\.com\/embed\/([a-zA-Z0-9_-]{11})[^"']*["'][^>]*>/gi;

	for (const match of rawContent.matchAll(iframeRegex)) {
		const id = match[1];
		if (!id || seen.has(id)) continue;
		seen.add(id);
		const tag = match[0];
		const titleMatch = tag.match(/\btitle=["']([^"']+)["']/i);
		const rawTitle = titleMatch?.[1]?.trim();
		const title =
			rawTitle && rawTitle.toLowerCase() !== 'youtube video player' ? rawTitle : fallbackTitle;
		videos.push({ id, title });
	}
	return videos;
}

export function countWords(rawMarkdown: string): number {
	const plain = stripMarkdown(rawMarkdown);
	if (!plain) return 0;
	return plain.split(/\s+/).filter(Boolean).length;
}

export function toIsoDate(dateStr: string): string {
	const cleaned = dateStr.trim().replace(/^['"]|['"]$/g, '');
	if (/^\d{4}-\d{2}-\d{2}$/.test(cleaned)) {
		return cleaned;
	}
	const parsed = new Date(cleaned);
	if (Number.isNaN(parsed.getTime())) {
		return cleaned;
	}
	return parsed.toISOString().slice(0, 10);
}

export function toIsoDateTime(dateStr: string): string {
	return `${toIsoDate(dateStr)}T00:00:00Z`;
}

export function formatReadableDate(dateStr: string): string {
	const iso = toIsoDate(dateStr);
	const [year, month, day] = iso.split('-').map(Number);
	if (!year || !month || !day) return dateStr;
	const date = new Date(Date.UTC(year, month - 1, day));
	return new Intl.DateTimeFormat('en-US', {
		month: 'short',
		day: 'numeric',
		year: 'numeric',
		timeZone: 'UTC',
	}).format(date);
}

export function buildCanonicalUrl(pathname: string): string {
	if (!pathname || pathname === '/') return `${SITE_URL}/`;
	const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
	return `${SITE_URL}${normalized.replace(/\/+$/, '')}`;
}

export function escapeXml(value: string): string {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
}

export function serializeJsonLd(data: Record<string, unknown>): string {
	return JSON.stringify(data).replaceAll('<', '\\u003c');
}

export function buildJsonLdScriptTag(data: Record<string, unknown>): string {
	return `<script type="application/ld+json">${serializeJsonLd(data)}</` + `script>`;
}
