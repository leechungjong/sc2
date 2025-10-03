import { a as attr } from "../../../../chunks/attributes.js";
import { e as escape_html } from "../../../../chunks/escaping.js";
import "@sveltejs/kit/internal";
import "../../../../chunks/exports.js";
import "../../../../chunks/utils.js";
import "@sveltejs/kit/internal/server";
import "../../../../chunks/state.svelte.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let name = "";
    let director = "";
    let description = "";
    let tagsInput = "";
    let isSubmitting = false;
    $$renderer2.push(`<div class="space-y-6"><header class="space-y-2"><h2 class="text-3xl font-semibold text-slate-900">Add a Film</h2> <p class="text-sm text-slate-600">Enter the film details below and submit to add it to the list.</p></header> <div class="max-w-lg space-y-4 sm:mx-6">`);
    {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> <form class="space-y-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm"><div class="space-y-1"><label class="text-sm font-medium text-slate-700" for="name">Name</label> <input id="name" type="text" required placeholder="The Godfather"${attr("value", name)} class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"/></div> <div class="space-y-1"><label class="text-sm font-medium text-slate-700" for="director">Director</label> <input id="director" type="text" required placeholder="Francis Ford Coppola"${attr("value", director)} class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"/></div> <div class="space-y-1"><label class="text-sm font-medium text-slate-700" for="description">Description</label> <textarea id="description" required${attr("rows", 4)} placeholder="Brief summary of the film" class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100">`);
    const $$body = escape_html(description);
    if ($$body) {
      $$renderer2.push(`${$$body}`);
    }
    $$renderer2.push(`</textarea></div> <div class="space-y-1"><label class="text-sm font-medium text-slate-700" for="tags">Tags</label> <input id="tags" type="text" placeholder="Comma-separated tags (e.g. Crime, Classic)"${attr("value", tagsInput)} class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"/> <p class="text-xs text-slate-500">Separate tags with commas.</p></div> <div class="space-y-1"><label class="text-sm font-medium text-slate-700" for="image">Poster image</label> <input id="image" type="file" accept="image/*" class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm transition file:mr-4 file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:text-sm file:font-medium focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"/></div> `);
    {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> <div class="flex items-center justify-end gap-3"><a href="/films" class="inline-flex items-center rounded-md px-4 py-2 text-sm font-medium text-slate-500 transition hover:text-slate-700">Cancel</a> <button type="submit"${attr("disabled", isSubmitting, true)} class="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70">`);
    {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`Submit`);
    }
    $$renderer2.push(`<!--]--></button></div></form></div></div>`);
  });
}
export {
  _page as default
};
