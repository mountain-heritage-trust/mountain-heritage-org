import { bindings, defineConfig } from "cf/config";

// The STAGING Worker (mountain-heritage-org), built by Cloudflare's Git
// integration on every push to main.
//
// Production is the same build deployed to a separate Worker by GitHub
// Actions with `cf deploy --mode prod`, which only changes the Worker name.
// See docs/deployment.md and docs/plans/prod-releases.md.
//
// The @astrojs/cloudflare adapter adds the SESSION (KV) and IMAGES bindings
// at build time, so they aren't listed here.
export default defineConfig((ctx) => ({
	// Mountain Heritage Trust's Cloudflare account.
	accountId: "ddf769b3a0bc88b73747c27c7e84eae6",
	worker: {
		name: ctx.mode === "prod" ? "mountain-heritage-org-prod" : "mountain-heritage-org",
		compatibilityDate: "2026-04-26",
		compatibilityFlags: ["global_fetch_strictly_public"],
		entrypoint: "@astrojs/cloudflare/entrypoints/server",
		observability: {
			enabled: true,
		},
		env: {
			ASSETS: bindings.assets(),
		},
	},
}));
