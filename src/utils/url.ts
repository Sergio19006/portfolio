/** Prefija una ruta interna con la `base` de Astro (necesario en GitHub Pages: /portfolio). */
export const url = (path: string): string =>
	`${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`;
