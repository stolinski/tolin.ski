export type PostStatus = 'LIVE' | 'DRAFT';

export type Post = {
	title: string;
	slug: string;
	date: string;
	updated?: string;
	description?: string;
	tags: string[];
	status: PostStatus;
	short?: string;
	excerpt?: string;
	category: string;
};

export type Category = {
	name: string;
	description?: string;
	slug: string;
	metadata: {
		icon: string;
		description?: string;
	};
};

export type BreadcrumbItem = {
	name: string;
	url: string;
};

export type YoutubeVideo = {
	id: string;
	title: string;
};

export type PageSeo = {
	title?: string;
	description?: string;
	canonical?: string;
	robots?: string;
	ogType?: 'website' | 'article';
	publishedTime?: string;
	modifiedTime?: string;
	tags?: string[];
	schema?: Record<string, unknown>;
};
