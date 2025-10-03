import { error } from "@sveltejs/kit";
import { f as filmsEndpoint } from "../../../../../chunks/films.js";
const load = async ({ params, fetch }) => {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw error(400, "Invalid film id");
  }
  let response;
  try {
    response = await fetch(`${filmsEndpoint}${id}/`);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unable to reach film service";
    throw error(503, message);
  }
  if (response.status === 404) {
    throw error(404, "Film not found");
  }
  if (!response.ok) {
    throw error(response.status, "Failed to load film");
  }
  const film = await response.json();
  return { film };
};
export {
  load
};
