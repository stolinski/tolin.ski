import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = '.svelte-kit/cloudflare';
const read = (file) => readFileSync(join(ROOT, file), 'utf8');
const index = read('shorts.html');
const home = read('index.html');
const corpus = read('llms-full.txt');
const articles = readdirSync('src/posts').filter((file) => file.endsWith('.short.json'));
const slugs = articles.map((file) => file.slice(0, -'.short.json'.length));
assert.ok(slugs.length > 0);
assert.deepEqual(readdirSync(join(ROOT, 'short-assets')).sort(), slugs.toSorted());
assert.ok(home.includes('href="/shorts"'));
assert.equal(
	home.match(/src="\/short-assets\/[^"]+\/poster.jpg"/g)?.length,
	Math.min(3, slugs.length),
);
assert.ok(read('sitemap.xml').includes('<loc>https://tolin.ski/shorts</loc>'));
/** @type {{ include: string[], exclude: string[] }} */
const routes = JSON.parse(read('_routes.json'));
assert.ok(routes.exclude.includes('/short-assets/*'));
assert.ok(routes.include.length + routes.exclude.length <= 100);
for (const wildcard of routes.exclude.filter((path) => path.endsWith('/*'))) {
	const prefix = wildcard.slice(0, -1);
	assert.deepEqual(
		routes.exclude.filter((path) => path.startsWith(prefix)),
		[wildcard],
		`Overlapping Cloudflare Pages rules under ${prefix}`,
	);
}

for (const slug of slugs) {
	const url = '/cool-treats/' + slug;
	const post = read(url + '.html');
	const media = '/short-assets/' + slug;
	const { prompt } = JSON.parse(readFileSync('src/posts/' + slug + '.short.json'));
	assert.ok(prompt && corpus.includes(prompt), slug + ' prompt missing from full Markdown');
	assert.equal(index.split('href="' + url + '"').length, 2, slug + ' archive link count');
	assert.ok(post.includes('Copy agent prompt') && post.includes('class="shiki'), slug);
	assert.ok(post.includes('rel="canonical" href="https://tolin.ski' + url + '"'), slug);
	assert.ok(existsSync(join(ROOT, 'og', url + '.png')), slug);
	for (const path of ['/demo/', '/short.mp4', '/captions.vtt', '/poster.jpg']) {
		assert.ok(post.includes(media + path), slug + path);
		assert.ok(
			existsSync(join(ROOT, media, path === '/demo/' ? '/demo/index.html' : path)),
			slug + path,
		);
	}
	for (const feed of ['rss.xml', 'sitemap.xml', 'llms.txt', 'llms-full.txt']) {
		assert.ok(read(feed).includes('https://tolin.ski' + url), feed + ' missing ' + slug);
	}
}
console.log(
	'Verified the archive, homepage, article assets and feeds for ' + slugs.length + ' Shorts.',
);
