import { createHighlighter } from 'shiki';

/** @type {Promise<Awaited<ReturnType<typeof createHighlighter>>> | null} */
let highlighterPromise = null;
/** @type {Set<string>} */
const loadedThemeNames = new Set();

/**
 * @param {{themes?: string[], langs?: string[], customTheme?: import('shiki').ThemeInput}} options
 */
export async function getHighlighter(options = {}) {
	if (!highlighterPromise) {
		highlighterPromise = createHighlighter({
			themes: options.themes || ['night-owl'],
			langs: options.langs || ['html', 'javascript', 'typescript', 'css', 'svelte', 'jsx', 'bash'],
		});
	}
	const highlighter = await highlighterPromise;
	if (options.customTheme) {
		const themeName =
			typeof options.customTheme === 'object' &&
			options.customTheme !== null &&
			'name' in options.customTheme &&
			typeof options.customTheme.name === 'string'
				? options.customTheme.name
				: 'custom';
		if (!loadedThemeNames.has(themeName)) {
			await highlighter.loadTheme(options.customTheme);
			loadedThemeNames.add(themeName);
		}
	}
	return highlighter;
}
