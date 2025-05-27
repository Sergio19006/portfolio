import tailwindcss from "@tailwindcss/vite";
// @ts-nocheck
import { defineConfig } from "astro/config";

export default defineConfig({
	vite: {
		plugins: [tailwindcss()],
	},
});
