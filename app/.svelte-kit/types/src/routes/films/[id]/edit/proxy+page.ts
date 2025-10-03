// @ts-nocheck
// src/routes/films/[id]/edit/+page.ts
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import type { Film } from '$lib/films';
import { filmsEndpoint } from '$lib/films';

export const load = async ({ params, fetch }: Parameters<PageLoad>[0]) => {
	const id = Number(params.id);

	if (!Number.isInteger(id) || id <= 0) {
		throw error(400, 'Invalid film id');
	}

	let response: Response;
	try {
		response = await fetch(`${filmsEndpoint}${id}/`);
	} catch (err) {
		const message = err instanceof Error ? err.message : 'Unable to reach film service';
		throw error(503, message);
	}

	if (response.status === 404) {
		throw error(404, 'Film not found');
	}

	if (!response.ok) {
		throw error(response.status, 'Failed to load film');
	}

	const film = (await response.json()) as Film;
	return { film };
};
