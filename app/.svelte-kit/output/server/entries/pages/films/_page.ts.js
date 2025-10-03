import { f as filmsEndpoint } from "../../../chunks/films.js";
const load = async ({ fetch, url }) => {
  const selectedTag = url.searchParams.get("tag");
  try {
    const baseResponse = await fetch(filmsEndpoint);
    if (!baseResponse.ok) {
      return {
        films: [],
        availableTags: [],
        selectedTag,
        loadError: `Failed to load films (status ${baseResponse.status})`
      };
    }
    const allFilms = await baseResponse.json();
    let films = allFilms;
    let loadError = null;
    if (selectedTag) {
      const filterResponse = await fetch(`${filmsEndpoint}?tag=${encodeURIComponent(selectedTag)}`);
      if (filterResponse.ok) {
        films = await filterResponse.json();
      } else {
        loadError = `Failed to filter by tag (status ${filterResponse.status})`;
      }
    }
    const availableTags = Array.from(
      new Set(
        allFilms.flatMap((film) => Array.isArray(film.tags) ? film.tags : []).map((tag) => tag.trim()).filter((tag) => tag.length > 0)
      )
    ).sort((a, b) => a.localeCompare(b));
    return { films, availableTags, selectedTag, loadError };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unable to reach film service";
    return {
      films: [],
      availableTags: [],
      selectedTag,
      loadError: message
    };
  }
};
export {
  load
};
