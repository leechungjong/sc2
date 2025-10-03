// src/lib/films.ts
export type Film = {
	id: number;
	name: string;
	director: string;
	description: string;
	image: string | null;
	tags: string[];
};

const DEFAULT_API_BASE = 'http://localhost:8001/api';
const apiBase = import.meta.env.VITE_API_BASE_URL ?? DEFAULT_API_BASE;

export const apiBaseUrl = apiBase.replace(/\/$/, '');

export const filmsEndpoint = `${apiBaseUrl}/films/`;

export function resolveImageUrl(image: string | null): string | null {
	if (!image) return null;
	try {
		const base = apiBaseUrl.replace(/\/?api$/, '');
		const url = new URL(image, base.endsWith('/') ? base : `${base}/`);
		return url.toString();
	} catch (error) {
		return image;
	}
}
