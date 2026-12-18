<script lang="ts">
	let { id, title }: { id: string; title: string } = $props();
	let isPlaying = $state(false);
</script>

{#if isPlaying}
	<iframe
		{title}
		width="100%"
		class="youtube"
		src={`https://www.youtube.com/embed/${id}?autoplay=1`}
		frameborder="0"
		allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
		allowfullscreen
	></iframe>
{:else}
	<button
		type="button"
		class="youtube-facade youtube"
		onclick={() => (isPlaying = true)}
		aria-label={`Play video: ${title}`}
	>
		<img
			src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
			alt={title}
			width="1280"
			height="720"
			fetchpriority="high"
		/>
		<span class="play-badge" aria-hidden="true">
			<svg viewBox="0 0 68 48" width="68" height="48">
				<path
					d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55C3.97 2.33 2.27 4.81 1.48 7.74.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"
					fill="#111"
					fill-opacity="0.82"
				/>
				<path d="M45 24 27 14v20" fill="#fff" />
			</svg>
		</span>
	</button>
{/if}

<style>
	.youtube-facade {
		position: relative;
		display: block;
		width: 100%;
		padding: 0;
		border: 0;
		background: #000;
		cursor: pointer;
		overflow: hidden;
		border-radius: var(--br-m);
	}

	.youtube-facade img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.play-badge {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		transition: transform 160ms ease;
	}

	.youtube-facade:hover .play-badge,
	.youtube-facade:focus-visible .play-badge {
		transform: scale(1.08);
	}
</style>
