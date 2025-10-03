const apiBase = "http://localhost:8001/api";
const apiBaseUrl = apiBase.replace(/\/$/, "");
const filmsEndpoint = `${apiBaseUrl}/films/`;
function resolveImageUrl(image) {
  if (!image) return null;
  try {
    const base = apiBaseUrl.replace(/\/?api$/, "");
    const url = new URL(image, base.endsWith("/") ? base : `${base}/`);
    return url.toString();
  } catch (error) {
    return image;
  }
}
export {
  filmsEndpoint as f,
  resolveImageUrl as r
};
