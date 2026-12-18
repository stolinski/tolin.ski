<script lang="ts">
	import { settings } from '$settings';
</script>

<header>
	<nav class="links" aria-label="Elsewhere">
		<div class="flex">
			<a href="https://syntax.fm" rel="me">The Syntax Podcast</a>
			<a href="https://github.com/stolinski" rel="me">GitHub</a>
			<a href="https://bsky.app/profile/tolin.ski" rel="me">Bluesky</a>
			<a href="https://www.youtube.com/@SyntaxFM" rel="me">YouTube</a>
		</div>
	</nav>
	<section class="hero">
		<h1>{settings.app_name}</h1>
		<p class="tagline">{settings.tagline}</p>
	</section>
</header>

<style>
	.links {
		background: var(--tint-or-shade);
		padding: var(--vs-s) var(--vs-m);
		a {
			text-decoration: none;
			&:hover {
				color: var(--yellow-5);
			}
		}
	}

	.hero {
		text-align: center;
		padding: var(--vs-xl) var(--vs-m);
		h1 {
			--fl: 6;
			margin: 0;
		}
		.tagline {
			margin: var(--pad-s) auto 0;
			max-width: 48ch;
			opacity: 0.8;
		}
	}
</style>
