<!-- src/routes/films/[id]/+page.svelte -->
<script lang="ts">
	import { goto, invalidateAll } from '$app/navigation';
	import type { Film } from '$lib/films';
	import { filmsEndpoint, resolveImageUrl } from '$lib/films';

	export let data: { film: Film };
	const { film } = data;

	let isDeleting = false;
	let deleteError = '';

	const handleDelete = async () => {
		deleteError = '';
		if (isDeleting) return;
		const confirmed = window.confirm(`Delete "${film.name}"? This cannot be undone.`);
		if (!confirmed) return;

		isDeleting = true;
		try {
			const response = await fetch(`${filmsEndpoint}${film.id}/`, {
				method: 'DELETE'
			});

			if (!response.ok) {
				const payload = await response.json().catch(() => ({}));
				const detail = payload?.detail || 'Failed to delete film';
				throw new Error(detail);
			}

			await invalidateAll();
			await goto('/films');
		} catch (error) {
			deleteError = error instanceof Error ? error.message : 'Unexpected error';
		} finally {
			isDeleting = false;
		}
	};
</script>

<div class="space-y-6">
	<a href="/films" class="text-sm font-medium text-blue-600 hover:text-blue-700">← Back to list</a>

	<div class="space-y-4">
		<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
			<div>
				<h1 class="text-3xl font-semibold text-slate-900">{film.name}</h1>
				<p class="mt-1 text-sm text-slate-600">Directed by {film.director}</p>
				{#if film.tags?.length}
					<ul class="mt-3 flex flex-wrap gap-2">
						{#each film.tags as tag}
							<li
								class="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium uppercase tracking-wide text-blue-700"
							>
								{tag}
							</li>
						{/each}
					</ul>
				{/if}
			</div>
			<div class="flex flex-wrap gap-3">
				<a
					href={`/films/${film.id}/edit`}
					class="inline-flex items-center rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
				>
					Edit
				</a>
				<button
					type="button"
					on:click={handleDelete}
					disabled={isDeleting}
					class="inline-flex items-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-70"
				>
					{#if isDeleting}
						Deleting…
					{:else}
						Delete
					{/if}
				</button>
			</div>
		</div>

		{#if deleteError}
			<p class="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-600">
				{deleteError}
			</p>
		{/if}
	</div>

	<div class="grid gap-6 lg:grid-cols-[minmax(280px,380px)_1fr]">
		{#if film.image}
			<img
				src={resolveImageUrl(film.image)}
				alt={film.name}
				class="h-full w-full rounded-lg border border-slate-200 object-cover"
			/>
		{:else}
			<div
				class="flex min-h-[240px] items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-100 text-sm font-semibold uppercase tracking-wide text-slate-500"
			>
				No image available
			</div>
		{/if}

		<div class="space-y-4">
			<p class="text-sm leading-relaxed text-slate-700">{film.description}</p>
		</div>
	</div>
</div>
