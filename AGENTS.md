# AGENTS.md

## De qué va el proyecto

Portfolio personal de **Sergio del Pino Hernández** (Senior Frontend Engineer & Chapter Lead en SEAT:CODE). Es una web estática que presenta su perfil, habilidades, stack y trayectoria profesional. El idioma del sitio y de la comunicación es **español**.

Fuente de verdad del perfil profesional: [`ProfileSergio.pdf`](./ProfileSergio.pdf) (export de LinkedIn). Consúltalo siempre que haya que escribir o validar contenido sobre experiencia, tecnologías, fechas, certificaciones o educación; no inventes datos que no estén ahí.

## Stack

- **Astro 5** (componentes `.astro`, sin framework de UI)
- **Tailwind CSS 4** (vía plugin `@tailwindcss/vite`)
- **Biome** para lint/formato (ignora `**/*.astro`, `public`, `dist`)
- Iconos con `iconify-icon` (CDN) y SVG inline

## Comandos

```bash
npm run dev        # servidor de desarrollo
npm run build      # build de producción (dist/)
npm run preview    # previsualizar el build
npm run lint       # biome lint --write
npm run lint:fix   # biome check --write
```

## Estructura

```
src/
  layouts/Layout.astro      # html base, <Header/>, fondo degradado, fuente Poppins
  pages/
    index.astro             # Hero + Habilities + Stack
    trayectoria.astro       # experiencia profesional
    contacto.astro          # contacto
  components/
    Header.astro, Hero.astro, Habilities.astro, Stack.astro
    cards/Card.astro        # tarjeta reutilizable
  styles/global.css         # Tailwind y tokens de color
  assets/                   # imágenes/SVG
```

## Convenciones

- Contenido y textos de la web en español, con tildes correctas.
- Preferir componentes `.astro` pequeños y reutilizables (p. ej. `Card.astro`) antes que duplicar marcado.
- Estilos con clases de Tailwind; CSS en `<style>` del componente solo cuando haga falta.
- Mantener accesibilidad y buen rendimiento (es un portfolio de un perfil centrado en web performance): imágenes optimizadas, HTML semántico, poco JS.
- Tras cambios, ejecutar `npm run build` y `npm run lint:fix` para verificar.

## Resumen del perfil (de ProfileSergio.pdf)

- **Rol actual:** Senior Frontend Engineer & Chapter Lead en SEAT:CODE (oct 2024 – presente): webs de CUPRA y SEAT sobre AEM con React, TypeScript, LitElement/Web Components; arquitectura, rendimiento web (Core Web Vitals, Speculation Rules, HTTP/2-3, Akamai), migración Webpack 4→5, Node 14→24 LTS, PNPM, y estrategia de adopción de IA en el equipo.
- **Bershka** (ene 2023 – oct 2024): Vue 2/3 y Nuxt.js, PDP, devoluciones y perfil de usuario, Jest, A/B tests, feature flags.
- **Indra** (feb 2021 – ene 2023): proyecto Repsol Energías con Vue 2.5, equipo de 3 personas, CI/CD con GitHub Actions.
- **CodeBay Innovation** (sep 2019 – feb 2021): Barceló.com, JavaScript vanilla y componentes AEM.
- **Certificaciones:** Adobe Certified Expert – AEM Sites Developer; Web performance; Arquitectura Hexagonal en frontend; Refactoring de Code Smells a Clean Code (Platzi).
- **Educación:** Máster FrontEnd en Lemoncoders (2025–2026); Grado en Ingeniería Informática TIC, Universidad de La Laguna (2015–2019).
- **Stack principal:** TypeScript, React, Vue.js, Lit / Web Components, AEM Sites, Vite, Webpack, Jest.
- **Ubicación / contacto:** España (remoto), sergiodphn@gmail.com.
