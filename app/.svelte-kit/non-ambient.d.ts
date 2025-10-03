
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	export interface AppTypes {
		RouteId(): "/" | "/films" | "/films/add" | "/films/[id]" | "/films/[id]/edit";
		RouteParams(): {
			"/films/[id]": { id: string };
			"/films/[id]/edit": { id: string }
		};
		LayoutParams(): {
			"/": { id?: string };
			"/films": { id?: string };
			"/films/add": Record<string, never>;
			"/films/[id]": { id: string };
			"/films/[id]/edit": { id: string }
		};
		Pathname(): "/" | "/films" | "/films/" | "/films/add" | "/films/add/" | `/films/${string}` & {} | `/films/${string}/` & {} | `/films/${string}/edit` & {} | `/films/${string}/edit/` & {};
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): "/robots.txt" | string & {};
	}
}