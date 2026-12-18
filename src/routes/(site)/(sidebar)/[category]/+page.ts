import type { Component } from 'svelte';

export const load = async function ({ data, params }) {
	const category = (await import(`$/categories/${params.category}.md`)) as {
		default: Component;
	};

	return {
		...data,
		content: category.default,
	};
};
