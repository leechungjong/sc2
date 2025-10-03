import { y as ensure_array_like, F as bind_props } from "../../../../chunks/index2.js";
import "@sveltejs/kit/internal";
import "../../../../chunks/exports.js";
import "../../../../chunks/utils.js";
import { a as attr } from "../../../../chunks/attributes.js";
import "@sveltejs/kit/internal/server";
import "../../../../chunks/state.svelte.js";
import { r as resolveImageUrl } from "../../../../chunks/films.js";
import { e as escape_html } from "../../../../chunks/escaping.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let data = $$props["data"];
    const { film } = data;
    let isDeleting = false;
    $$renderer2.push(`<div class="space-y-6"><a href="/films" class="text-sm font-medium text-blue-600 hover:text-blue-700">← Back to list</a> <div class="space-y-4"><div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><h1 class="text-3xl font-semibold text-slate-900">${escape_html(film.name)}</h1> <p class="mt-1 text-sm text-slate-600">Directed by ${escape_html(film.director)}</p> `);
    if (film.tags?.length) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<ul class="mt-3 flex flex-wrap gap-2"><!--[-->`);
      const each_array = ensure_array_like(film.tags);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let tag = each_array[$$index];
        $$renderer2.push(`<li class="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium uppercase tracking-wide text-blue-700">${escape_html(tag)}</li>`);
      }
      $$renderer2.push(`<!--]--></ul>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></div> <div class="flex flex-wrap gap-3"><a${attr("href", `/films/${film.id}/edit`)} class="inline-flex items-center rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900">Edit</a> <button type="button"${attr("disabled", isDeleting, true)} class="inline-flex items-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-70">`);
    {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`Delete`);
    }
    $$renderer2.push(`<!--]--></button></div></div> `);
    {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></div> <div class="grid gap-6 lg:grid-cols-[minmax(280px,380px)_1fr]">`);
    if (film.image) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<img${attr("src", resolveImageUrl(film.image))}${attr("alt", film.name)} class="h-full w-full rounded-lg border border-slate-200 object-cover"/>`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<div class="flex min-h-[240px] items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-100 text-sm font-semibold uppercase tracking-wide text-slate-500">No image available</div>`);
    }
    $$renderer2.push(`<!--]--> <div class="space-y-4"><p class="text-sm leading-relaxed text-slate-700">${escape_html(film.description)}</p></div></div></div>`);
    bind_props($$props, { data });
  });
}
export {
  _page as default
};
