<!-- src/routes/films/+layout.svelte -->
<div class="min-h-screen bg-slate-100 text-slate-900">
	<nav class="border-b border-slate-200 bg-white shadow-sm">
		<div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
			<a class="text-xl font-semibold text-slate-900" href="/films">Film Library</a>
			<div class="flex items-center gap-4 text-sm font-medium text-slate-600">
				<a
					class="rounded-md px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900"
					href="/films">Films List</a
				>
				<a
					class="rounded-md px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900"
					href="/films/add">Add Film</a
				>
			</div>
		</div>
	</nav>

	<main class="mx-auto max-w-6xl px-4 py-10">
		<slot />
	</main>
</div>
