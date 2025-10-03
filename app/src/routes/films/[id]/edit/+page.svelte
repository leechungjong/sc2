<!-- src/routes/films/[id]/edit/+page.svelte -->
<script lang="ts">
	import { goto, invalidateAll } from '$app/navigation';
	import type { Film } from '$lib/films';
	import { filmsEndpoint, resolveImageUrl } from '$lib/films';

	export let data: { film: Film };
	const { film } = data;

	let name = film.name;
	let director = film.director;
	let description = film.description;
	let imagePreview = resolveImageUrl(film.image);
	let tagsInput = film.tags.join(', ');
	let imageFile: File | null = null;
	let errorMessage = '';
	let isSubmitting = false;

	const handleImageChange = (event: Event) => {
		const target = event.currentTarget as HTMLInputElement;
		imageFile = target.files?.[0] ?? null;
		if (imageFile) {
			imagePreview = URL.createObjectURL(imageFile);
		}
	};

	const handleSubmit = async () => {
		errorMessage = '';
		isSubmitting = true;

		try {
			const formData = new FormData();
			formData.append('name', name);
			formData.append('director', director);
			formData.append('description', description);
			const tags = tagsInput
				.split(',')
				.map((tag) => tag.trim())
				.filter((tag) => tag.length > 0);
			tags.forEach((tag) => formData.append('tags', tag));
			if (imageFile) {
				formData.append('image', imageFile);
			}

			const response = await fetch(`${filmsEndpoint}${film.id}/`, {
				method: 'PATCH',
				body: formData
			});

			if (!response.ok) {
				const payload = await response.json().catch(() => ({}));
				const detail = payload?.detail || 'Failed to update film';
				throw new Error(detail);
			}

			await invalidateAll();
			await goto(`/films/${film.id}`);
		} catch (error) {
			errorMessage = error instanceof Error ? error.message : 'Unexpected error';
		} finally {
			isSubmitting = false;
		}
	};
</script>

<div class="space-y-6">
	<header class="space-y-2">
		<h2 class="text-3xl font-semibold text-slate-900">Edit Film</h2>
		<p class="text-sm text-slate-600">Update the film information below and save your changes.</p>
	</header>

	<div class="max-w-2xl space-y-6">
		{#if imagePreview}
			<img
				src={imagePreview}
				alt={name}
				class="h-48 w-full rounded-lg border border-slate-200 object-cover"
			/>
		{/if}

		<form
			class="space-y-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
			on:submit|preventDefault={handleSubmit}
		>
			<div class="space-y-1">
				<label class="text-sm font-medium text-slate-700" for="name">Name</label>
				<input
					id="name"
					type="text"
					required
					bind:value={name}
					class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
				/>
			</div>
			<div class="space-y-1">
				<label class="text-sm font-medium text-slate-700" for="director">Director</label>
				<input
					id="director"
					type="text"
					required
					bind:value={director}
					class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
				/>
			</div>
			<div class="space-y-1">
				<label class="text-sm font-medium text-slate-700" for="description">Description</label>
				<textarea
					id="description"
					required
					rows={4}
					bind:value={description}
					class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
				></textarea>
			</div>
			<div class="space-y-1">
				<label class="text-sm font-medium text-slate-700" for="tags">Tags</label>
				<input
					id="tags"
					type="text"
					placeholder="Comma-separated tags"
					bind:value={tagsInput}
					class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
				/>
				<p class="text-xs text-slate-500">Separate tags with commas.</p>
			</div>
			<div class="space-y-1">
				<label class="text-sm font-medium text-slate-700" for="image">Replace poster</label>
				<input
					id="image"
					type="file"
					accept="image/*"
					on:change={handleImageChange}
					class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm transition file:mr-4 file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:text-sm file:font-medium focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
				/>
			</div>

			{#if errorMessage}
				<p class="text-sm text-red-600">{errorMessage}</p>
			{/if}

			<div class="flex items-center justify-between">
				<a
					href={`/films/${film.id}`}
					class="text-sm font-medium text-slate-500 transition hover:text-slate-700">Cancel</a
				>
				<button
					type="submit"
					disabled={isSubmitting}
					class="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
				>
					{#if isSubmitting}
						Saving…
					{:else}
						Save changes
					{/if}
				</button>
			</div>
		</form>
	</div>
</div>
