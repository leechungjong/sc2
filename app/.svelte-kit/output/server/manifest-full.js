export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["robots.txt"]),
	mimeTypes: {".txt":"text/plain"},
	_: {
		client: {start:"_app/immutable/entry/start.cft81XTI.js",app:"_app/immutable/entry/app.D3sIee2N.js",imports:["_app/immutable/entry/start.cft81XTI.js","_app/immutable/chunks/BQwMVN_e.js","_app/immutable/chunks/Cf-WO5B3.js","_app/immutable/chunks/DM0NulB9.js","_app/immutable/chunks/DIeogL5L.js","_app/immutable/chunks/C8YEjsDN.js","_app/immutable/entry/app.D3sIee2N.js","_app/immutable/chunks/DM0NulB9.js","_app/immutable/chunks/DIeogL5L.js","_app/immutable/chunks/C8YEjsDN.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/Cf-WO5B3.js","_app/immutable/chunks/aVKRWbbA.js","_app/immutable/chunks/DB2iXgBK.js","_app/immutable/chunks/det8hQqb.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js')),
			__memo(() => import('./nodes/3.js')),
			__memo(() => import('./nodes/4.js')),
			__memo(() => import('./nodes/5.js')),
			__memo(() => import('./nodes/6.js')),
			__memo(() => import('./nodes/7.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 3 },
				endpoint: null
			},
			{
				id: "/films",
				pattern: /^\/films\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 4 },
				endpoint: null
			},
			{
				id: "/films/add",
				pattern: /^\/films\/add\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 7 },
				endpoint: null
			},
			{
				id: "/films/[id]",
				pattern: /^\/films\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 5 },
				endpoint: null
			},
			{
				id: "/films/[id]/edit",
				pattern: /^\/films\/([^/]+?)\/edit\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 6 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
