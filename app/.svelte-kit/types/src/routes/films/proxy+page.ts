// @ts-nocheck
import type { PageLoad } from './$types';
import type { Film } from '$lib/films';
import { filmsEndpoint } from '$lib/films';

export const load = async ({ fetch, url }: Parameters<PageLoad>[0]) => {
	const selectedTag = url.searchParams.get('tag');

	try {
		const baseResponse = await fetch(filmsEndpoint);

		if (!baseResponse.ok) {
			return {
				films: [] as Film[],
				availableTags: [] as string[],
				selectedTag,
				loadError: `Failed to load films (status ${baseResponse.status})`
			};
		}

		const allFilms = (await baseResponse.json()) as Film[];
		let films = allFilms;
		let loadError: string | null = null;

		if (selectedTag) {
			const filterResponse = await fetch(`${filmsEndpoint}?tag=${encodeURIComponent(selectedTag)}`);
			if (filterResponse.ok) {
				films = (await filterResponse.json()) as Film[];
			} else {
				loadError = `Failed to filter by tag (status ${filterResponse.status})`;
			}
		}

		const availableTags = Array.from(
			new Set(
				allFilms
					.flatMap((film) => (Array.isArray(film.tags) ? film.tags : []))
					.map((tag) => tag.trim())
					.filter((tag) => tag.length > 0)
			)
		).sort((a, b) => a.localeCompare(b));

		return { films, availableTags, selectedTag, loadError };
	} catch (err) {
		const message = err instanceof Error ? err.message : 'Unable to reach film service';
		return {
			films: [] as Film[],
			availableTags: [] as string[],
			selectedTag,
			loadError: message
		};
	}
};
