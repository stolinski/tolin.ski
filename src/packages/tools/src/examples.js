import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { visit } from 'unist-util-visit';
import { getHighlighter } from './highlighter.js';

/**
 * Safely serialize a string for embedding inside a Svelte <script> block.
 * @param {string} value
 */
function safeJsonString(value) {
	return JSON.stringify(value)
		.replaceAll('</script', '<\\/script')
		.replaceAll('<!--', '<\\!--');
}

/**
 * @param {{ theme?: import('shiki').ThemeInput }} [options]
 */
export default function remarkDoubleDoller(options = {}) {
	// @ts-ignore - unist tree types
	return async (tree) => {
		/** @type {Set<string>} */
		const demoNames = new Set();

		// First pass: collect all $$ demo embeds
		visit(tree, 'text', (node) => {
			const matches = node.value.match(/\$\$\s*(\S+)/g);
			if (!matches) return;
			for (const match of matches) {
				const parsed = match.match(/\$\$\s*(\S+)/);
				if (parsed?.[1]) {
					demoNames.add(parsed[1]);
				}
			}
		});

		if (demoNames.size === 0) return;

		const highlighter = await getHighlighter({
			customTheme: options.theme,
		});
		const themeName =
			options.theme &&
			typeof options.theme === 'object' &&
			'name' in options.theme &&
			typeof options.theme.name === 'string'
				? options.theme.name
				: 'night-owl';

		/** @type {Map<string, string>} */
		const varByDemo = new Map();
		/** @type {string[]} */
		const declarations = [`import Iframe from '$lib/Iframe.svelte';`];

		let idx = 0;
		for (const demoName of demoNames) {
			const varName = `__demo_${idx++}`;
			varByDemo.set(demoName, varName);

			const demoPath = join(process.cwd(), 'src', 'demo', `${demoName}.html`);
			const raw = await readFile(demoPath, 'utf8');
			const code = highlighter.codeToHtml(raw, {
				lang: 'html',
				theme: themeName,
			});

			declarations.push(
				`const ${varName} = { raw: ${safeJsonString(raw)}, code: ${safeJsonString(code)} };`,
			);
		}

		const scriptAdditions = declarations.join('\n');
		let injectedIntoExistingScript = false;

		// Second pass: add imports + pre-highlighted demo constants into <script>
		visit(tree, (node) => {
			if (
				!injectedIntoExistingScript &&
				node.type === 'html' &&
				node.value.trim().startsWith('<script')
			) {
				node.value = node.value.replace(/<script([^>]*)>/, `<script$1>\n${scriptAdditions}\n`);
				injectedIntoExistingScript = true;
			}
		});

		if (!injectedIntoExistingScript) {
			tree.children.unshift({
				type: 'html',
				value: `<script>\n${scriptAdditions}\n</script>`,
			});
		}

		// Third pass: replace $$ patterns with SSR-ready Iframe components
		visit(tree, 'text', (node, index, parent) => {
			const matches = node.value.match(/\$\$\s*(\S+)/g);
			if (!matches || !parent || typeof index !== 'number') return;

			const newNodes = [];
			let lastIndex = 0;

			for (const match of matches) {
				const parsed = match.match(/\$\$\s*(\S+)/);
				if (!parsed?.[1]) continue;
				const componentName = parsed[1];
				const varName = varByDemo.get(componentName);
				const startIndex = node.value.indexOf(match, lastIndex);

				if (startIndex > lastIndex) {
					newNodes.push({ type: 'text', value: node.value.slice(lastIndex, startIndex) });
				}

				newNodes.push({
					type: 'html',
					value: `<Iframe path="${componentName}" raw={${varName}.raw} code={${varName}.code} />`,
				});

				lastIndex = startIndex + match.length;
			}

			if (lastIndex < node.value.length) {
				newNodes.push({ type: 'text', value: node.value.slice(lastIndex) });
			}

			parent.children.splice(index, 1, ...newNodes);
		});
	};
}
