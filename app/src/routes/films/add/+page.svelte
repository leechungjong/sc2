<!-- src/routes/films/add/+page.svelte -->
<script lang="ts">
	import { goto } from '$app/navigation';
	import { filmsEndpoint } from '$lib/films';

	let name = '';
	let director = '';
	let description = '';
	let tagsInput = '';
	let imageFile: File | null = null;
	let imagePreview: string | null = null;
	let fileInput: HTMLInputElement | null = null;
	let errorMessage = '';
	let isSubmitting = false;

	const resetForm = () => {
		name = '';
		director = '';
		description = '';
		tagsInput = '';
		imageFile = null;
		if (imagePreview) {
			URL.revokeObjectURL(imagePreview);
			imagePreview = null;
		}
		if (fileInput) {
			fileInput.value = '';
		}
	};

	const handleImageChange = (event: Event) => {
		const target = event.currentTarget as HTMLInputElement;
		const file = target.files?.[0] ?? null;
		if (imagePreview) {
			URL.revokeObjectURL(imagePreview);
			imagePreview = null;
		}
		imageFile = file;
		if (file) {
			imagePreview = URL.createObjectURL(file);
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

			const response = await fetch(filmsEndpoint, {
				method: 'POST',
				body: formData
			});

			if (!response.ok) {
				const payload = await response.json().catch(() => ({}));
				const detail = payload?.detail || 'Failed to save film';
				throw new Error(detail);
			}

			resetForm();
			await goto('/films', { invalidateAll: true });
		} catch (error) {
			errorMessage = error instanceof Error ? error.message : 'Unexpected error';
		} finally {
			isSubmitting = false;
		}
	};
</script>

<div class="space-y-6">
	<header class="space-y-2">
		<h2 class="text-3xl font-semibold text-slate-900">Add a Film</h2>
		<p class="text-sm text-slate-600">
			Enter the film details below and submit to add it to the list.
		</p>
	</header>

	<div class="max-w-lg space-y-4 sm:mx-6">
		{#if imagePreview}
			<img
				src={imagePreview}
				alt="Selected poster preview"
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
					placeholder="The Godfather"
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
					placeholder="Francis Ford Coppola"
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
					placeholder="Brief summary of the film"
					bind:value={description}
					class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
				></textarea>
			</div>
			<div class="space-y-1">
				<label class="text-sm font-medium text-slate-700" for="tags">Tags</label>
				<input
					id="tags"
					type="text"
					placeholder="Comma-separated tags (e.g. Crime, Classic)"
					bind:value={tagsInput}
					class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
				/>
				<p class="text-xs text-slate-500">Separate tags with commas.</p>
			</div>
			<div class="space-y-1">
				<label class="text-sm font-medium text-slate-700" for="image">Poster image</label>
				<input
					id="image"
					type="file"
					accept="image/*"
					bind:this={fileInput}
					on:change={handleImageChange}
					class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm transition file:mr-4 file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:text-sm file:font-medium focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
				/>
			</div>

			{#if errorMessage}
				<p class="text-sm text-red-600">{errorMessage}</p>
			{/if}

			<div class="flex items-center justify-end gap-3">
				<a
					href="/films"
					class="inline-flex items-center rounded-md px-4 py-2 text-sm font-medium text-slate-500 transition hover:text-slate-700"
				>
					Cancel
				</a>
				<button
					type="submit"
					disabled={isSubmitting}
					class="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
				>
					{#if isSubmitting}
						Submitting…
					{:else}
						Submit
					{/if}
				</button>
			</div>
		</form>
	</div>
</div>
