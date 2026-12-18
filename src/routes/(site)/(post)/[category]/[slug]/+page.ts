import type { Component } from 'svelte';

export const load = async function ({ data, params }) {
	const post = (await import(`$/posts/${params.slug}.md`)) as {
		default: Component;
		metadata?: Record<string, unknown>;
	};

	return {
		...data,
		content: post.default,
	};
};
