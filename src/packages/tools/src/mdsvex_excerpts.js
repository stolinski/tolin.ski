import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkHtml from 'remark-html';

/**
 * @param {Array<{type: string, value?: string}>} data
 * @returns {Array<{type: string, value?: string}>}
 */
function remove_html_elements(data) {
	let script_index = -1;
	let excerpt_index = -1;
	let yaml_index = -1;

	data.forEach((/** @type {{type: string, value?: string}} */ item, /** @type {number} */ index) => {
		if (item.type === 'html' && item.value?.trim().startsWith('<script')) {
			script_index = index;
		}
		if (item.type === 'html' && item.value?.trim() === '<!-- excerpt -->') {
			excerpt_index = index;
		}
		if (item.type === 'yaml') {
			yaml_index = index;
		}
	});

	let start_index = script_index !== -1 ? script_index : yaml_index;
	let end_index = excerpt_index !== -1 ? excerpt_index : data.length;
	if (start_index !== -1 && end_index !== -1 && start_index < end_index) {
		return data.filter((/** @type {{type: string, value?: string}} */ item, /** @type {number} */ index) => {
			if (index <= start_index || index >= end_index) {
				return true;
			}
			return false;
		});
	}

	return data;
}

/**
 * Converts excerpt markdown into HTML.
 * @param {string} markdown
 * @returns {Promise<string>}
 */
const markdown_to_html = async (markdown) => {
	const file = await unified().use(remarkParse).use(remarkHtml).process(markdown);
	return String(file);
};

/**
 * Extracts excerpt markdown before <!-- excerpt -->, stripping script/head blocks.
 * @param {string} markdown
 * @returns {string}
 */
const extract = (markdown) => {
	const frontmatterEnd = markdown.indexOf('---', 3) + 3;
	const withoutFrontmatter = markdown.slice(frontmatterEnd).trim();
	const excerptIndex = withoutFrontmatter.indexOf('<!-- excerpt -->');

	const rawExcerpt =
		excerptIndex !== -1 ? withoutFrontmatter.slice(0, excerptIndex) : withoutFrontmatter;

	return rawExcerpt
		.replace(/<script[\s\S]*?<\/script>/gi, '')
		.replace(/<svelte:head>[\s\S]*?<\/svelte:head>/gi, '')
		.trim();
};

export function dropInExcerpt() {
	// @ts-ignore - mdsvex plugin types
	return async function transform(tree, file) {
		let new_tree = tree.children;
		if (file.contents.includes('<!-- excerpt -->')) {
			const pre_excerpt = extract(file.contents);
			const html = await markdown_to_html(pre_excerpt);
			if (file.data.fm) {
				file.data.fm.excerpt = html;
			} else {
				file.data.fm = {
					excerpt: html,
				};
			}
			new_tree = remove_html_elements(tree.children);
		} else if (file.data.fm?.description && !file.data.fm.excerpt) {
			file.data.fm.excerpt = await markdown_to_html(String(file.data.fm.description));
		}
		tree.children = new_tree;
		return tree;
	};
}
