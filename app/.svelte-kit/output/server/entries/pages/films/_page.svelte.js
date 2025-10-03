import { y as ensure_array_like, z as attr_class, F as bind_props } from "../../../chunks/index2.js";
import { r as resolveImageUrl } from "../../../chunks/films.js";
import { e as escape_html } from "../../../chunks/escaping.js";
import { a as attr } from "../../../chunks/attributes.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let data = $$props["data"];
    let films = data.films;
    let availableTags = data.availableTags;
    let selectedTag = data.selectedTag;
    let loadError = data.loadError ?? null;
    let filteredFilms = films;
    films = data.films;
    availableTags = data.availableTags;
    selectedTag = data.selectedTag;
    loadError = data.loadError ?? null;
    filteredFilms = selectedTag ? films.filter((film) => film.tags?.some((tag) => tag.trim().toLowerCase() === selectedTag?.trim()?.toLowerCase())) : films;
    $$renderer2.push(`<div class="space-y-8"><header class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><h1 class="text-3xl font-semibold text-slate-900">Film List</h1> <a href="/films/add" class="inline-flex w-max items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"><span class="text-base leading-none">＋</span> Add film</a></header> `);
    if (loadError) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<p class="rounded-md border border-amber-300 bg-amber-50 p-4 text-sm text-amber-700">${escape_html(loadError)}</p>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (availableTags.length) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="flex flex-wrap gap-2"><!--[-->`);
      const each_array = ensure_array_like(availableTags);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let tag = each_array[$$index];
        $$renderer2.push(`<button type="button"${attr_class(`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium transition ${tag === selectedTag ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-slate-200 text-slate-700 hover:bg-slate-300"}`)}>#${escape_html(tag)} `);
        if (tag === selectedTag) {
          $$renderer2.push("<!--[-->");
          $$renderer2.push(`<span class="text-[10px] uppercase">(clear)</span>`);
        } else {
          $$renderer2.push("<!--[!-->");
        }
        $$renderer2.push(`<!--]--></button>`);
      }
      $$renderer2.push(`<!--]--></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (filteredFilms.length) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<section class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"><!--[-->`);
      const each_array_1 = ensure_array_like(filteredFilms);
      for (let $$index_2 = 0, $$length = each_array_1.length; $$index_2 < $$length; $$index_2++) {
        let film = each_array_1[$$index_2];
        $$renderer2.push(`<article class="flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">`);
        if (film.image) {
          $$renderer2.push("<!--[-->");
          $$renderer2.push(`<img${attr("src", resolveImageUrl(film.image))}${attr("alt", film.name)} class="h-48 w-full object-cover"/>`);
        } else {
          $$renderer2.push("<!--[!-->");
          $$renderer2.push(`<div class="flex h-48 items-center justify-center bg-slate-200 text-xs font-semibold uppercase tracking-wide text-slate-500">No image</div>`);
        }
        $$renderer2.push(`<!--]--> <div class="flex flex-1 flex-col justify-between gap-4 p-4"><div class="space-y-2"><h2 class="text-lg font-semibold text-slate-900">${escape_html(film.name)}</h2> <p class="text-sm text-slate-600">Directed by ${escape_html(film.director)}</p> <p class="line-clamp-3 text-sm text-slate-500">${escape_html(film.description)}</p> `);
        if (film.tags?.length) {
          $$renderer2.push("<!--[-->");
          $$renderer2.push(`<ul class="flex flex-wrap gap-2 pt-1"><!--[-->`);
          const each_array_2 = ensure_array_like(film.tags);
          for (let $$index_1 = 0, $$length2 = each_array_2.length; $$index_1 < $$length2; $$index_1++) {
            let tag = each_array_2[$$index_1];
            $$renderer2.push(`<li class="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-blue-700">${escape_html(tag)}</li>`);
          }
          $$renderer2.push(`<!--]--></ul>`);
        } else {
          $$renderer2.push("<!--[!-->");
        }
        $$renderer2.push(`<!--]--></div> <div class="flex items-center justify-between"><span class="text-xs uppercase tracking-wide text-slate-400">ID #${escape_html(film.id)}</span> <a${attr("href", `/films/${film.id}`)} class="inline-flex items-center justify-center rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-blue-700">View</a></div></div></article>`);
      }
      $$renderer2.push(`<!--]--></section>`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<p class="rounded-md border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">${escape_html(selectedTag ? `No films with tag "${selectedTag}".` : "No films available yet.")}</p>`);
    }
    $$renderer2.push(`<!--]--></div>`);
    bind_props($$props, { data });
  });
}
export {
  _page as default
};
