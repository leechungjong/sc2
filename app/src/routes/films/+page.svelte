<!-- app/src/routes/films/add/+page.svelte -->
<script lang="ts">
	import type { Film } from '$lib/films';
	import { resolveImageUrl } from '$lib/films';

	export let data: {
		films: Film[];
		availableTags: string[];
		selectedTag: string | null;
		loadError?: string | null;
	};

	let films = data.films;
	let availableTags = data.availableTags;
	let selectedTag = data.selectedTag;
	let loadError = data.loadError ?? null;

	let filteredFilms: Film[] = films;

	$: films = data.films;
	$: availableTags = data.availableTags;
	$: selectedTag = data.selectedTag;
	$: loadError = data.loadError ?? null;
	$: filteredFilms = selectedTag
		? films.filter((film) =>
				film.tags?.some((tag) => tag.trim().toLowerCase() === selectedTag?.trim()?.toLowerCase())
			)
		: films;

	const handleTagClick = (tag: string) => {
		const normalized = tag.trim().toLowerCase();
		const current = selectedTag?.trim()?.toLowerCase() ?? null;
		const nextTag = current === normalized ? null : normalized;
		selectedTag = nextTag;
		const search = nextTag ? `?tag=${encodeURIComponent(nextTag)}` : '';
		if (typeof window !== 'undefined') {
			window.location.href = `/films${search}`;
		}
	};
</script>

<div class="space-y-8">
	<header class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
		<h1 class="text-3xl font-semibold text-slate-900">Film List</h1>
		<a
			href="/films/add"
			class="inline-flex w-max items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
		>
			<span class="text-base leading-none">＋</span> Add film
		</a>
	</header>

	{#if loadError}
		<p class="rounded-md border border-amber-300 bg-amber-50 p-4 text-sm text-amber-700">
			{loadError}
		</p>
	{/if}

	{#if availableTags.length}
		<div class="flex flex-wrap gap-2">
			{#each availableTags as tag}
				<button
					type="button"
					on:click={() => handleTagClick(tag)}
					class={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium transition ${
						tag === selectedTag
							? 'bg-blue-600 text-white hover:bg-blue-700'
							: 'bg-slate-200 text-slate-700 hover:bg-slate-300'
					}`}
				>
					#{tag}
					{#if tag === selectedTag}
						<span class="text-[10px] uppercase">(clear)</span>
					{/if}
				</button>
			{/each}
		</div>
	{/if}

	{#if filteredFilms.length}
		<section class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each filteredFilms as film (film.id)}
				<article
					class="flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
				>
					{#if film.image}
						<img
							src={resolveImageUrl(film.image)}
							alt={film.name}
							class="h-48 w-full object-cover"
						/>
					{:else}
						<div
							class="flex h-48 items-center justify-center bg-slate-200 text-xs font-semibold uppercase tracking-wide text-slate-500"
						>
							No image
						</div>
					{/if}
					<div class="flex flex-1 flex-col justify-between gap-4 p-4">
						<div class="space-y-2">
							<h2 class="text-lg font-semibold text-slate-900">{film.name}</h2>
							<p class="text-sm text-slate-600">Directed by {film.director}</p>
							<p class="line-clamp-3 text-sm text-slate-500">{film.description}</p>
							{#if film.tags?.length}
								<ul class="flex flex-wrap gap-2 pt-1">
									{#each film.tags as tag}
										<li
											class="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-blue-700"
										>
											{tag}
										</li>
									{/each}
								</ul>
							{/if}
						</div>
						<div class="flex items-center justify-between">
							<span class="text-xs uppercase tracking-wide text-slate-400">ID #{film.id}</span>
							<a
								href={`/films/${film.id}`}
								class="inline-flex items-center justify-center rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-blue-700"
							>
								View
							</a>
						</div>
					</div>
				</article>
			{/each}
		</section>
	{:else}
		<p
			class="rounded-md border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500"
		>
			{selectedTag ? `No films with tag "${selectedTag}".` : 'No films available yet.'}
		</p>
	{/if}
</div>
