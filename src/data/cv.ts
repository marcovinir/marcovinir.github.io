// Todo el contenido del portafolio y del CV. Los componentes solo lo pintan:
// para actualizar el CV basta con editar este archivo.

export type Link = { label: string; href: string };
export type Project = { name: string; summary: string; stack: string; demo?: string; code?: string; team: boolean; inProgress?: boolean; /** Slug de la página de detalle, si la tiene. */ detail?: string };
export type Certification = { name: string; issuer: string; date: string; href?: string };
export type TimelineEntry = { period: string; title: string; org: string; description?: string; current: boolean; bullets?: string[]; links?: Link[] };
export type AreaId = 'fluir' | 'cimientos' | 'chispa' | 'horizonte';
export type Area = {
  id: AreaId; label: string; number: string;
  titleLine1: string; titleLine2: string; text: string;
  skills: string[]; projects: Project[]; color: string; color2: string;
};
export type Step = { title: string; text: string; example: string };

export const person = {
  name: 'Marco Rojas',
  role: 'Desarrollador full-stack',
  headline: 'Diplomado en Programación de Aplicaciones Informáticas (UNA)',
  email: 'marcorojassp@gmail.com',
  github: 'https://github.com/marcovinir',
  linkedin: 'https://www.linkedin.com/in/marco-vinicio-rojas-pe%C3%B1a-89497a416/',
  phone: '+506 8687-7280',
  phoneHref: 'tel:+50686877280',
  /** Formulario de Formspree: los mensajes llegan al correo de Marco. */
  formEndpoint: 'https://formspree.io/f/xjywwleg',
  heroTitleStart: 'Desarrollador',
  heroTitleAccent: 'full-stack.',
  heroText: 'Construyo aplicaciones web de punta a punta con React, Spring Boot y Django, y las despliego en la nube.',
  about: [
    'Soy estudiante de Ingeniería en Sistemas y desarrollador full-stack. Me gusta llevar una idea de punta a punta: diseñar la base de datos, construir la API, pulir la interfaz, escribir las pruebas y dejarla desplegada. Trabajo bien en equipo, con ramas, pull requests y revisiones de código.',
    'Uso Claude Code y agentes para avanzar más rápido, pero las decisiones técnicas son mías: defino el diseño, reviso cada cambio en un pull request y lo respaldo con pruebas automáticas antes de fusionarlo.',
  ],
};

export const education: TimelineEntry[] = [
  {
    period: '2024 — Actualidad',
    title: 'Ingeniería en Sistemas de Información',
    org: 'Universidad Nacional de Costa Rica (UNA)',
    description: 'Bases de datos, programación, ingeniería de software y administración de sistemas.',
    current: true,
  },
  {
    period: 'Noviembre 2026',
    title: 'Diplomado en Programación de Aplicaciones Informáticas',
    org: 'Universidad Nacional de Costa Rica (UNA)',
    description: 'Título obtenido. Facultad de Ciencias Exactas y Naturales.',
    current: false,
  },
];

export const experience: TimelineEntry[] = [
  {
    period: 'Febrero 2026 — Actualidad',
    title: 'SIRA — Sistema de Reportes de Avería',
    org: 'Desarrollador full-stack · proyecto académico en equipo para una institución pública',
    current: true,
    bullets: [
      'Proyecto de año y medio de los cursos de Ingeniería de Sistemas de la UNA.',
      'Desarrollo historias de usuario completas, del backend al frontend.',
      'Desarrollado con metodología Scrum (sprints e historias de usuario) usando Azure DevOps.',
      'Stack: Django + React + TypeScript.',
      'Despliegues del entorno de desarrollo por SSH en AWS (EC2 y RDS).',
    ],
  },
];

export const workflow: Step[] = [
  { title: 'Entender', text: 'Escucho la necesidad y la aterrizo con maquetas antes de escribir código.', example: 'En Coffee Tour Pura Vista definí estilos y paletas con la familia antes de programar.' },
  { title: 'Diseñar', text: 'Escribo un documento de diseño y un plan por etapas, con issues.', example: 'Rivalmon y este portafolio empezaron con un documento de diseño y un plan.' },
  { title: 'Construir', text: 'En ramas, con Claude Code, agentes y servidores MCP para conectar herramientas.', example: 'En Rivalmon, cada cambio entró en un pull request pequeño con pruebas en CI.' },
  { title: 'Probar', text: 'Pruebas automáticas e integración continua antes de fusionar.', example: 'Rivalmon tiene más de 200 archivos de pruebas con Vitest y Playwright.' },
  { title: 'Desplegar', text: 'Lo dejo en línea, con dominio propio, y lo mantengo.', example: 'Rivalmon vive en Render, este portafolio en GitHub Pages y el entorno de desarrollo de SIRA en AWS.' },
];

export const areas: Area[] = [
  {
    id: 'fluir', label: 'Frontend', number: '01',
    titleLine1: 'Interfaces que se', titleLine2: 'mueven contigo.',
    text: 'Frontend rápido, accesible y con animaciones que se sienten naturales.',
    skills: ['React', 'Next.js', 'Vue', 'TypeScript', 'Astro', 'Vite'],
    projects: [
      { name: 'Garaje Ruta', summary: 'Catálogo de autos y repuestos con panel de administración', stack: 'Next.js + Django + PostgreSQL', demo: 'https://garajeruta.marcovinir.dev/', code: 'https://github.com/marcovinir/garaje-ruta', team: false, detail: 'garaje-ruta' },
      { name: 'PomoPet', summary: 'Plataforma gamificada de gestión del tiempo y estudio', stack: 'Vue 3 + FastAPI + PostgreSQL + Docker', code: 'https://github.com/You9123/PomoPet', team: true, detail: 'pomopet' },
      { name: 'Gym-LACOBRA', summary: 'App web para la gestión de un gimnasio', stack: 'React + Django', code: 'https://github.com/You9123/Gym-LACOBRA', team: true, detail: 'gym-lacobra' },
    ],
    color: '#38bdf8', color2: '#6366f1',
  },
  {
    id: 'cimientos', label: 'Backend y datos', number: '02',
    titleLine1: 'Backends que', titleLine2: 'no se mueven.',
    text: 'APIs, modelos de datos y bases de datos diseñadas para crecer sin romperse.',
    skills: ['Spring Boot', 'Django', 'FastAPI', '.NET 8', 'PostgreSQL', 'Neon', 'Oracle', 'Docker'],
    projects: [
      { name: 'OraAdmin XE', summary: 'Consola DBA de escritorio para Oracle 21c', stack: 'C# + .NET 8', code: 'https://github.com/marcovinir/oraadmin-xe', team: true, detail: 'oraadmin-xe' },
      { name: 'Coffee Tour Pura Vista', summary: 'Tienda de café y reservas de visitas para una finca familiar', stack: 'React + Spring Boot + PostgreSQL', demo: 'https://zagala.marcovinir.dev/', team: false, detail: 'coffee-tour-pura-vista' },
    ],
    color: '#34d399', color2: '#a3e635',
  },
  {
    id: 'chispa', label: 'Tiempo real y juegos', number: '03',
    titleLine1: 'Experiencias', titleLine2: 'en tiempo real.',
    text: 'Multijugador, sockets y juegos donde cada milisegundo cuenta.',
    skills: ['Socket.io', 'Express', 'Three.js'],
    projects: [
      { name: 'Rivalmon', summary: 'Minijuegos 1 vs 1 en tiempo real', stack: 'React + Socket.io + Prisma', demo: 'https://rivalmon.marcovinir.dev/', code: 'https://github.com/marcovinir/rivalmon', team: false, detail: 'rivalmon' },
    ],
    color: '#fb7185', color2: '#f59e0b',
  },
  {
    id: 'horizonte', label: 'Cloud y despliegue', number: '04',
    titleLine1: 'Del código', titleLine2: 'a la nube.',
    text: 'Despliegues automatizados, CI y servicios cloud para que tu proyecto llegue a todos.',
    skills: ['AWS EC2', 'AWS RDS', 'SSH', 'Vercel', 'Render', 'Cloudinary', 'GitHub Actions', 'GitHub Pages'],
    projects: [
      { name: 'marcovinir.dev', summary: 'Este portafolio: pruebas, CV en PDF y publicación automática en cada cambio', stack: 'Astro + GitHub Actions + GitHub Pages + Playwright', demo: 'https://marcovinir.dev/', code: 'https://github.com/marcovinir/marcovinir.github.io', team: false },
    ],
    color: '#e2e8f0', color2: '#a78bfa',
  },
];

export const certifications: Certification[] = [
  { name: 'Cloud Computing', issuer: 'Google', date: 'Junio 2026', href: 'https://skillshop.exceedlms.com/student/award/xbT5TszjkaUcbVz9YzWg2Euy' },
  { name: 'AI Skills Fest 2026', issuer: 'Microsoft', date: '2026', href: 'https://www.credly.com/badges/9fe53920-c524-4bfa-9019-586444f4c141' },
];

/** Resumen rápido para reclutadores: con qué trabajo, por categoría. */
export const toolbox: { label: string; items: string[] }[] = [
  { label: 'Lenguajes', items: ['TypeScript', 'JavaScript', 'Java', 'Python', 'C#', 'SQL'] },
  { label: 'Frontend', items: ['React', 'Next.js', 'Vue', 'Astro', 'Vite', 'Three.js'] },
  { label: 'Backend', items: ['Spring Boot', 'Django', 'FastAPI', 'Express', 'Socket.io', '.NET 8'] },
  { label: 'Datos', items: ['PostgreSQL', 'Neon', 'Oracle', 'Prisma', 'Flyway'] },
  { label: 'Cloud y despliegue', items: ['AWS (EC2, RDS)', 'Vercel', 'Render', 'Cloudinary', 'Docker', 'GitHub Actions', 'GitHub Pages'] },
  { label: 'Herramientas', items: ['Git', 'GitHub', 'Claude Code', 'Agentes', 'MCP', 'Vitest', 'Playwright'] },
];

/** Herramientas de trabajo que no pertenecen a un área; solo aparecen en el CV. */
export const tools: string[] = ['Git', 'GitHub', 'Claude Code', 'Agentes', 'MCP', 'Vitest', 'Playwright'];

function collect(value: unknown, out: string[]): void {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach(v => collect(v, out));
  else if (value && typeof value === 'object') Object.values(value).forEach(v => collect(v, out));
}

/** Une todos los textos del CV; lo usan las pruebas de reglas de contenido. */
export function allText(): string {
  const out: string[] = [];
  collect({ person, education, experience, workflow, areas, certifications, toolbox, tools }, out);
  return out.join('\n');
}
