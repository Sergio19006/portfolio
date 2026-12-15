import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
// @ts-nocheck
import { defineConfig } from "astro/config";

// GitHub Pages (sitio de proyecto): https://sergio19006.github.io/portfolio/
// Si el repo pasa a llamarse `sergio19006.github.io`, quitar `base`.
export default defineConfig({
	site: "https://sergio19006.github.io",
	base: "/portfolio",
	integrations: [sitemap()],
	vite: {
		plugins: [tailwindcss()],
	},
});
