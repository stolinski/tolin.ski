import type { PageSeo } from '$types/types';

export const load = async function () {
	const seo: PageSeo = {
		title: 'GPU vs CPU CSS Animation Demo',
		description: 'Interactive demo comparing CSS left transition against GPU-accelerated translate.',
		robots: 'noindex, follow',
	};

	return {
		title: seo.title,
		seo,
	};
};
