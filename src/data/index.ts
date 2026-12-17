// ============================================================
// PORTFOLIO DATA
// ============================================================

export const personalInfo = {
  name: "Cesar Alejandro Jaramillo Ramirez",
  role: "Frontend Developer",
  location: "Irapuato, Guanajuato, México",
  email: "cesarjaramillormz@gmail.com",
  github: "https://github.com/Migthy-0",
  linkedin: "https://www.linkedin.com/in/c-jaramillo-dev",
  twitter: "https://twitter.com/C_jaramz",
  cv: "/cv-es.pdf",
  bio: `Soy un Frontend Developer con 3+ años de experiencia creando sistemas web para el sector público y productos propios en vivo. Trabajo con Angular, Astro y TypeScript, y construyo con Harness Engineering: harnesses, skills y loops de agentes que me permiten llegar más lejos — de juegos multijugador a herramientas de terminal en Go. Me apasiona el código limpio, la arquitectura modular y aprender en público.`,
  shortBio: `Frontend Developer que construye sistemas para el sector público y productos propios en vivo con Harness Engineering. Código limpio, arquitectura sólida y aprendizaje en público.`,
};

export const navLinks = [
  { name: "Inicio", href: "#intro" },
  { name: "Sobre mí", href: "#about" },
  { name: "Experiencia", href: "#experience" },
  { name: "Proyectos", href: "#projects" },
  { name: "Habilidades", href: "#skills" },
  { name: "Contacto", href: "#contact" },
];

export const contactServices = [
  "Desarrollo de aplicaciones web",
  "Consultoría técnica",
  "Code review y mentoring",
  "Proyectos freelance",
  "Oportunidades de trabajo",
];

export const typingWords = [
  "Frontend Developer",
  "Frontend Engineer",
  "UI/UX Enthusiast",
  "Open Source Lover",
];

export const aboutStats = [
  { label: "Años como dev", value: "3+" },
  { label: "Proyectos completados", value: "14+" },
  { label: "Años en TI", value: "5+" },
  { label: "Tecnologías principales", value: "8+" },
];

export const experiences = [
  {
    title: "Programador no SAP",
    company: "Secretaría de Finanzas, Inversión y Administración",
    location: "Guanajuato, México",
    period: "Feb 2025 — Presente",
    description: [
      "Desarrollo sistemas web completos con enfoque frontend utilizando Angular 17+ con Signals y Astro.",
      "Implemento autenticación OAuth, consumo de APIs REST y arquitecturas modulares.",
      "Diseño interfaces responsivas con Tailwind CSS y NgZorro.",
    ],
    icon: "Laptop",
  },
  {
    title: "Soporte Técnico / Full Stack Developer",
    company: "Secretaría de Desarrollo Social y Humano",
    location: "Guanajuato, México",
    period: "Sep 2023 — Ene 2025",
    description: [
      "Construí un sistema de asignación de vehículos desde cero usando Laravel, Livewire y Alpine.js.",
      "Di mantenimiento correctivo y evolutivo a sistemas legacy en PHP 5 y Laravel 7.",
      "Desarrollé módulos personalizados en WordPress e integraciones con MySQL.",
    ],
    icon: "Rocket",
  },
  {
    title: "Especialista IT",
    company: "Schnellecke Logistics",
    location: "Guanajuato, México",
    period: "Nov 2021 — Sep 2023",
    description: [
      "Gestioné usuarios, redes y servicios mediante Active Directory.",
      "Brindé soporte técnico y mantenimiento a infraestructura en 7 sitios a nivel nacional.",
      "Realicé consultas y gestión de bases de datos en SQL Server.",
    ],
    icon: "Settings",
  },
];

export const projects = [
  {
    title: "Migthy Games",
    description:
      "Plataforma de juegos de fiesta multijugador en vivo: Impostor, Subasta y Basta con salas en tiempo real, catálogo generado con Gemini y sincronización entre jugadores.",
    tags: ["Astro", "TypeScript", "Supabase", "Gemini AI", "Tailwind CSS"],
    github: "https://github.com/Migthy-0/impostor",
    demo: "https://play.migthy.dev",
    image: "/projects/migthy-games.jpg",
  },
  {
    title: "ports — TUI de puertos en Go",
    description:
      "TUI en Go para ver qué puertos están escuchando, agruparlos por proyecto, terminar procesos o contenedores y lanzar proyectos en el puerto elegido. Binarios para Linux y Windows, i18n ES/EN y suite de tests.",
    tags: ["Go", "TUI", "CLI", "Linux/Windows"],
    github: "https://github.com/Migthy-0/ports",
    demo: "",
    image: "/projects/ports.jpg",
  },
  {
    title: "dev-TUI — Manager de Editores",
    description:
      "TUI y CLI en Python para mantener al día Antigravity IDE y VS Code en Fedora: compara la versión instalada contra la última release, actualiza o reinstala desde el tarball oficial, muestra las notas de cada release y lanza el editor; la pestaña de VS Code consulta su repositorio y actualiza con dnf5.",
    tags: ["Python", "TUI", "CLI", "Fedora", "dnf5"],
    github: "",
    demo: "",
    image: "/projects/dev-tui.jpg",
  },
  {
    title: "Sitcom Widget para Pixel",
    description:
      "Widget nativo de pantalla de inicio para Pixel con Material You que reproduce risas de sitcom al tocarlo. APK construido automáticamente con GitHub Actions.",
    tags: ["Kotlin", "Android", "Material You", "GitHub Actions"],
    github: "https://github.com/Migthy-0/pixel-sitcom-widget",
    demo: "",
    image: "/projects/pixel-widget.jpg",
  },
  {
    title: "Autenticación con Reconocimiento Facial — Finanzas",
    description:
      "Plataforma de autenticación para instituciones públicas sobre AWS: inicio de sesión con reconocimiento facial, validación de identidad mediante OCR de INE y gestión segura de accesos.",
    tags: ["AWS", "Reconocimiento facial", "OCR"],
    github: "",
    demo: "",
    image: "/projects/aws-auth.svg",
  },
  {
    title: "Generador de Códigos QR",
    description:
      "Aplicación web interactiva para generar y personalizar códigos QR con persistencia de temas y descarga en canvas HTML5.",
    tags: ["Astro", "TypeScript", "Tailwind CSS"],
    github: "",
    demo: "",
    image: "/projects/generador-qr.jpg",
  },
  {
    title: "Sistema Administrativo Institucional",
    description:
      "Plataforma multi-módulo para instituciones públicas: control de inventario y papelería, gestión de usuarios con roles, dashboards con métricas en tiempo real y generación de reportes PDF/Excel.",
    tags: ["Angular 17+", "TypeScript", "Firebase", "NgZorro", "Tailwind CSS"],
    github: "",
    demo: "",
    image: "/projects/holidayinn-usuarios.jpg",
  },
  {
    title: "Procuraduría Fiscal al Día",
    description:
      "Plataforma de suscripción a boletines con login administrativo OAuth, roles de usuario, gráficas y tracking con Google Analytics.",
    tags: ["Angular", "TypeScript", "Firebase"],
    github: "",
    demo: "https://procuraduriafiscalaldia.guanajuato.gob.mx/#/landing",
    image: "/projects/portal-finanzas.jpg",
  },
  {
    title: "Gym Routine",
    description:
      "Rutina de entrenamiento de 4 semanas como app web instalable y offline (PWA): rutina por día con cargas por atleta, checks de ejercicios hechos y un catálogo de 156 ejercicios con búsqueda y filtros. Generada con la skill gym-coach.",
    tags: ["Astro", "React", "TypeScript", "Tailwind CSS", "PWA"],
    github: "https://github.com/Migthy-0/migthy-routine",
    demo: "https://routine.migthy.dev",
    image: "/projects/gym-routine.jpg",
  },
  {
    title: "Sistema de Tickets — Holiday Inn",
    description:
      "Dashboard de gestión de tickets con panel de control, métricas en tiempo real, gráficas de tendencia semanal y gestión de usuarios.",
    tags: ["Angular 17+", "TypeScript", "NgZorro", "Firebase"],
    github: "",
    demo: "",
    image: "/projects/holidayinn-dashboard.jpg",
  },
];

export const skills = [
  {
    category: "Frontend",
    icon: "Palette",
    items: [
      { name: "Angular 17+", level: 90 },
      { name: "TypeScript", level: 90 },
      { name: "Astro", level: 85 },
      { name: "Tailwind CSS", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "Alpine.js", level: 80 },
    ],
  },
  {
    category: "Backend & Bases de Datos",
    icon: "Cpu",
    items: [
      { name: "PHP / Laravel", level: 85 },
      { name: "Livewire", level: 80 },
      { name: "MySQL", level: 85 },
      { name: "SQL Server", level: 80 },
      { name: "REST APIs", level: 85 },
      { name: "WordPress", level: 75 },
    ],
  },
  {
    category: "DevOps & Herramientas",
    icon: "Wrench",
    items: [
      { name: "Git / GitHub / GitLab", level: 85 },
      { name: "Firebase (OAuth)", level: 80 },
      { name: "Google Analytics", level: 75 },
      { name: "Scrum / Kanban", level: 85 },
      { name: "Harness Engineering (agentes, skills, loops)", level: 80 },
    ],
  },
  {
    category: "Explorando",
    icon: "Compass",
    items: [
      { name: "Go", level: 40 },
      { name: "Kotlin", level: 35 },
      { name: "Supabase", level: 45 },
    ],
  },
];
