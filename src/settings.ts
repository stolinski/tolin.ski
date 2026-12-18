export const SITE_URL = 'https://tolin.ski';

export const settings = {
	app_name: 'Scott Tolinski',
	site_url: SITE_URL,
	tagline: 'Web developer, educator, and co-host of the Syntax podcast.',
	description:
		'Scott Tolinski is a web developer, educator, co-host of the Syntax podcast, and creator of Level Up Tutorials. Notes, native web demos, conference talks, and projects.',
	author: {
		name: 'Scott Tolinski',
		alternateName: 'stolinski',
		jobTitle: 'Web Developer, Educator & Podcast Co-Host',
		description:
			'Web developer, educator, co-host of the Syntax podcast, creator of Level Up Tutorials, and maintainer of Graffiti CSS.',
		worksFor: {
			name: 'Sentry (Syntax.fm)',
			url: 'https://syntax.fm',
		},
		knowsAbout: [
			'Web Development',
			'CSS',
			'HTML',
			'JavaScript',
			'TypeScript',
			'Svelte',
			'Web Platform APIs',
			'Local-First Software',
			'AI Coding Agents',
		],
		sameAs: [
			'https://syntax.fm',
			'https://github.com/stolinski',
			'https://bsky.app/profile/tolin.ski',
			'https://www.youtube.com/@SyntaxFM',
			'https://www.youtube.com/@LevelUpTutorials',
			'https://x.com/stolinski',
		],
	},
} as const;
