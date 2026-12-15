export interface Bloque {
	titulo: string;
	puntos: string[];
}

export interface Caso {
	numero: string;
	titulo: string;
	cifra: string;
	cifraEtiqueta: string;
	problema: string;
	decision: string;
	etiquetas: string[];
}

export interface Experiencia {
	slug: string;
	empresa: string;
	rol: string;
	periodo: string;
	duracion: string;
	lugar: string;
	proyecto: string;
	/** Texto corto para la home */
	resumen: string;
	/** Contexto del puesto (detalle) */
	contexto: string[];
	/** Bloques de responsabilidades / hitos (detalle) */
	bloques: Bloque[];
	tech: string[];
	/** Casos destacados (solo en la página de detalle) */
	casos?: Caso[];
}

// Fuente: ProfileSergio.pdf y notas propias de impacto (sin datos internos: tickets, PRs, nombres). No inventar datos.
export const experiencia: Experiencia[] = [
	{
		slug: "seat-code",
		empresa: "SEAT:CODE",
		rol: "Senior Frontend Engineer & Chapter Lead",
		periodo: "Oct 2024 – Actualidad",
		duracion: "2 años 3 meses",
		lugar: "Santa Cruz de Tenerife y alrededores",
		proyecto: "Webs oficiales de CUPRA y SEAT",
		resumen:
			"Referente técnico del frontend sobre AEM, desde la gestión de contenido hasta su consumo en cliente. IA Enabler del proyecto: nexo con el equipo de IA Enablers, arquitectura y rendimiento web.",
		contexto: [
			"Desarrollo frontend para las webs oficiales de CUPRA y SEAT en un entorno AEM, utilizando JavaScript, React, TypeScript y LitElement, con foco en arquitectura, mantenibilidad, escalabilidad y rendimiento web.",
			"Como Chapter Lead de Frontend actúo como referente técnico del equipo, promoviendo buenas prácticas, formación interna y colaboración entre desarrolladores y otros equipos. Tengo ownership técnico sobre el frontend del proyecto, desde la gestión de contenido en AEM hasta su consumo en cliente.",
		],
		casos: [
			{
				numero: "01",
				titulo: "Nueva arquitectura frontend para AEM",
				cifra: "0 B",
				cifraEtiqueta: "de ahorro real medido en 52 clientlibs",
				problema:
					"Más de 1.000 ficheros LESS y unas 750 clientlibs viviendo en ui.apps, sin compilación, tipado ni tests.",
				decision:
					"Mover el código a módulos ui.frontend con un pipeline único. Validé con una POC y elegí con datos la alternativa menos disruptiva.",
				etiquetas: ["Vite", "Vitest", "pnpm", "AEM"],
			},
			{
				numero: "02",
				titulo: "Adopción de IA en el equipo",
				cifra: "1 fuente",
				cifraEtiqueta: "de verdad por regla para los agentes",
				problema:
					"Instrucciones dispersas y duplicadas: los agentes no cargaban el contexto correcto ni respetaban los módulos obsoletos.",
				decision:
					"AGENTS.md descubre, las rules activan, las guidelines definen y las skills ejecutan. Configuración versionada para todo el equipo.",
				etiquetas: ["Claude Code", "Skills", "Rules", "Gobernanza"],
			},
			{
				numero: "03",
				titulo: "Build, seguridad y rendimiento",
				cifra: "−2 min",
				cifraEtiqueta: "por despliegue con PNPM",
				problema:
					"Webpack 4 y Node 14 sin soporte, vulnerabilidades en dependencias y Core Web Vitals por mejorar.",
				decision:
					"Webpack 5, Node 24 LTS sin afectación, pipeline blindada ante el ataque a NPM, Speculation Rules, HTTP/2 y Akamai.",
				etiquetas: ["Webpack 5", "Node 24", "Core Web Vitals", "Akamai"],
			},
		],
		bloques: [
			{
				titulo: "Nueva arquitectura frontend para AEM",
				puntos: [
					"Definí y lideré la propuesta de modernización del frontend sobre AEM Cloud Service: el código deja de vivir en `ui.apps` (más de 1.000 ficheros LESS y unas 750 clientlibs, sin compilación, tipado ni tests) y pasa a escribirse, tiparse y testearse en módulos `ui.frontend`. AEM solo recibe el resultado del build.",
					"Diseñé la arquitectura de módulos y un pipeline único con Vite y generación automática de clientlibs, con salvaguardas en el build y sin tocar la capa de plantillas existente.",
					"Validé la propuesta con una prueba de concepto real en CUPRA y SEAT antes de pedir al equipo que la adoptara.",
					"Decidí con datos, no con opiniones: un análisis de tree shaking sobre 52 clientlibs arrojó un ahorro real de 0 B (los 24,3 KB aparentes eran falsos positivos), así que documenté ambas alternativas, elegí la menos disruptiva y dejé la otra como evolución futura.",
					"Tests de frontend con Vitest y cobertura progresiva (objetivo >70 % global y >85 % en utilidades), ejecutados en CI por primera vez como quality gate real.",
					"Creé una skill de migración con su Definition of Done para que cada equipo migre componentes de forma mecánica, y presenté la iniciativa al equipo para reducir la dependencia de una sola persona.",
					"Fui realista con el estado: recomendé no iniciar la migración masiva hasta cerrar los bloqueantes, dejando documentados riesgos y decisiones pendientes.",
				],
			},
			{
				titulo: "IA Enabler: adopción de IA en el proyecto",
				puntos: [
					"Soy IA Enabler del proyecto y miembro del grupo que lidera la adopción de IA en AEM, en colaboración con el equipo de IA Enablers que define la estrategia de la empresa junto con el CTO. Hago de nexo entre ese equipo y el nuestro.",
					"Reorganicé la documentación y las instrucciones de IA del repositorio bajo un principio claro: AGENTS.md descubre, las rules activan, las guidelines definen y las skills ejecutan. Una sola fuente de verdad por regla.",
					"Diseñé rules con activación por tipo de fichero y permisos que impiden a los agentes trabajar en módulos obsoletos.",
					"Creé un agente de gobernanza que decide dónde debe ir cada nueva pieza de contexto, para que la documentación no vuelva a crecer sin criterio.",
					"Versioné la configuración de IA del proyecto en el repositorio, de modo que todo el equipo parte de la misma base en lugar de depender de la configuración local de cada persona.",
					"Exploro y comparto herramientas, skills y plugins de Claude Code, y colaboro en las formaciones internas sobre contexto, rules, skills y hooks.",
				],
			},
			{
				titulo: "Liderazgo técnico y formación",
				puntos: [
					"Referente técnico dentro y fuera de mi equipo, y punto de consulta habitual ante dudas de arquitectura.",
					"Como Chapter Lead guío a compañeros con menos experiencia en buenas prácticas y toma de decisiones, y participo en la definición y revisión de los agreements del chapter.",
					"Detecté de forma proactiva que renderizar Web Components solo en cliente perjudicaba al SEO. Promoví el SSR como criterio de diseño en los nuevos componentes y evité el problema antes de llegar a producción.",
					"Lideré la migración de tokens del Design System para empezar a usarlo en SEAT, coordinándome durante semanas con su equipo, e integré el Design System en el módulo `ui.frontend`, algo que se había intentado antes sin éxito.",
					"Implementé un sistema de logging común en frontend, inexistente hasta entonces, con una API unificada y niveles de severidad.",
					"Imparto formaciones internas sobre el módulo `ui.frontend`, la integración del Design System y Speculation Rules.",
				],
			},
			{
				titulo: "Build, despliegue y seguridad",
				puntos: [
					"Lideré la migración de Webpack 4 a Webpack 5, eliminando vulnerabilidades y desbloqueando dependencias obsoletas.",
					"Actualicé Node.js de la versión 14 a la 24 LTS sin afectación, evitando depender de versiones sin soporte.",
					"Adopté PNPM como gestor de dependencias, recortando unos dos minutos cada despliegue.",
					"Ante el ataque a la cadena de suministro de NPM, adapté la configuración de la pipeline para que subidas de versión no controladas no llegaran a producción.",
					"Lideré la corrección de la vulnerabilidad de Swiper.js, coordinándome con otros equipos en los componentes que no eran de mi área, y la limpieza de código legacy crítico sin soporte.",
				],
			},
			{
				titulo: "Rendimiento web y SEO",
				puntos: [
					"Participo en las iniciativas de web performance en AEM, con revisión constante de las Core Web Vitals y su impacto en la experiencia y el SEO.",
					"Definí cómo y cuándo aplicar Speculation Rules para anticipar la navegación y reducir la latencia percibida.",
					"Impulsé la activación de HTTP/2 en producción y definí el enfoque técnico para su adopción.",
					"Lideré la integración de Akamai Image Manager en AEM y la optimización de imágenes sin pérdida de calidad visual.",
					"Medí el impacto real de las clientlibs vacías en la home de electrificación: 14 de 33 ficheros JS y 5 de 36 CSS, a unos 145 ms de media por fichero.",
				],
			},
			{
				titulo: "Producto y componentes",
				puntos: [
					"Ownership completo del módulo de Ofertas, incluida la activación progresiva del Design System en producción, con dos desarrollos en paralelo para una transición segura.",
					"Decidí activar el Design System mediante variables de entorno, de modo que los editores pudieran revisar las páginas finales sin afectar a los usuarios.",
					"Refactoricé Find a Dealer para compartir lógica entre SEAT y CUPRA, eliminando implementaciones paralelas y la dependencia de una parte de un backend legacy.",
					"Diseñé los filtros de ofertas con una arquitectura basada en eventos y desacoplada, y la presenté a los chapters de frontend.",
					"Desarrollé un wrapper para las calculadoras financieras que simplifica su integración en AEM y reduce el bundle, al no recompilar librerías ya disponibles en el proyecto.",
				],
			},
		],
		tech: [
			"AEM",
			"TypeScript",
			"React",
			"JavaScript",
			"LitElement",
			"Web Components",
			"Storybook",
			"Vite",
			"Webpack",
			"PNPM",
			"GraphQL",
			"API REST",
			"GitHub Actions",
			"Figma",
			"AWS",
		],
	},
	{
		slug: "bershka",
		empresa: "Bershka",
		rol: "Frontend Engineer",
		periodo: "Ene 2023 – Oct 2024",
		duracion: "1 año 10 meses",
		lugar: "Santa Cruz de Tenerife, Canarias",
		proyecto: "Bershka.com · e-commerce internacional",
		resumen:
			"Squads de catálogo y transactions: página de detalle de producto, devoluciones y perfil de usuario con Vue y Nuxt.js.",
		contexto: [
			"Desarrollo frontend para BERSHKA.COM, formando parte de squads orientados a producto dentro de un entorno e-commerce internacional.",
			"Colaboración activa en equipos multidisciplinares junto a perfiles de diseño UI/UX, data analysts, QA Automation y otros perfiles técnicos, participando en dinámicas de producto, definición de soluciones y mejora continua de la experiencia de usuario en un entorno de alta exigencia digital.",
		],
		bloques: [
			{
				titulo: "Squad de catálogo",
				puntos: [
					"Nuevos desarrollos, correctivos y evolutivos sobre la Página de Detalle de Producto (PDP) con Nuxt.js.",
					"Mejora de la experiencia de usuario, la calidad visual y la estabilidad de una de las áreas clave del funnel de compra.",
				],
			},
			{
				titulo: "Squad de transactions",
				puntos: [
					"Implementación del flujo de devoluciones.",
					"Desarrollo de la página de perfil de usuario.",
				],
			},
			{
				titulo: "Calidad y producto",
				puntos: [
					"Desarrollo con Vue 2, Vue 3 y Nuxt.js, con foco en mantenibilidad y testing.",
					"Despliegues controlados mediante feature flags.",
					"Pruebas unitarias con Jest y Vue Test Utils.",
					"Participación en tests A/B para validar hipótesis de producto y medir el impacto de los cambios.",
				],
			},
			{
				titulo: "Performance y optimización visual",
				puntos: [
					"Selección dinámica de imágenes en función del viewport.",
					"Configuración específica de cada mercado dentro de la parrilla de producto.",
				],
			},
		],
		tech: [
			"Vue.js",
			"Nuxt.js",
			"TypeScript",
			"JavaScript",
			"Jest",
			"Vue Test Utils",
			"GraphQL",
			"API REST",
			"GitHub Actions",
			"Figma",
		],
	},
	{
		slug: "indra",
		empresa: "Indra",
		rol: "Frontend Engineer",
		periodo: "Feb 2021 – Ene 2023",
		duracion: "2 años",
		lugar: "Santa Cruz de Tenerife, Canarias",
		proyecto: "Repsol Energías",
		resumen:
			"Coordiné desde cero la modernización de una plataforma antigua, liderando un equipo de 3 personas con Vue.js.",
		contexto: [
			"Coordinación del desarrollo desde cero de un proyecto para Repsol Energías, orientado a la migración y modernización de una plataforma existente que se encontraba sobre una web antigua y con limitaciones técnicas. El proyecto se abordó desde una nueva base tecnológica, definiendo una arquitectura limpia y aplicando buenas prácticas de desarrollo, clean code y mantenibilidad.",
		],
		bloques: [
			{
				titulo: "Coordinación del equipo",
				puntos: [
					"Responsable de un equipo de 3 personas.",
					"Toma de requisitos con cliente.",
					"Planificación de tareas en sprints y seguimiento de entregables.",
					"Participación tanto en la definición técnica como en la ejecución.",
				],
			},
			{
				titulo: "Arquitectura y entrega",
				puntos: [
					"Definición de la arquitectura frontend y desarrollo con Vue.js 2.5, con una base sólida, escalable y alineada con las necesidades del cliente.",
					"Gestión de despliegues a producción y control de versiones con Git.",
					"Automatización de flujos de trabajo mediante CI/CD en GitHub Actions.",
				],
			},
			{
				titulo: "Resultado",
				puntos: [
					"Proyecto finalizado con alta satisfacción del cliente.",
					"Se destacó la mejora técnica respecto a la solución anterior, la calidad de la entrega y la capacidad del equipo para transformar una plataforma obsoleta en una solución moderna y mantenible.",
				],
			},
		],
		tech: [
			"Vue.js",
			"Nuxt.js",
			"TypeScript",
			"JavaScript",
			"Jest",
			"Vue Test Utils",
			"GraphQL",
			"API REST",
			"GitHub Actions",
			"Figma",
		],
	},
	{
		slug: "codebay",
		empresa: "CodeBay Innovation",
		rol: "Frontend Engineer",
		periodo: "Sep 2019 – Feb 2021",
		duracion: "1 año 6 meses",
		lugar: "Santa Cruz de Tenerife, Canarias",
		proyecto: "Barcelo.com",
		resumen:
			"Primeros pasos con JavaScript vanilla y componentes AEM: comparador de hoteles y calendario de reserva.",
		contexto: [
			"Desarrollo frontend con JavaScript vanilla, creación y mantenimiento de componentes en AEM dentro de un equipo multidisciplinar.",
		],
		bloques: [
			{
				titulo: "Qué hice",
				puntos: [
					"Creación y mantenimiento de componentes en AEM.",
					"Desarrollo de la feature de comparador de hoteles y calendario de reserva.",
					"Reuniones con stakeholders internacionales.",
				],
			},
		],
		tech: ["JavaScript", "AEM", "HTML", "LESS", "Git", "Jira", "Figma", "Sonar"],
	},
];
