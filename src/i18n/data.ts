import {
  personalInfo as baseInfo,
  experiences as esExperiences,
  projects as esProjects,
  skills as esSkills,
  navLinks as esNavLinks,
  contactServices as esContactServices,
  typingWords as esTypingWords,
  aboutStats as esAboutStats,
} from "../data/index";

import type { Lang } from "./ui";

// ─────────────────────────────────────────────────────────────────────────────
// English data
// ─────────────────────────────────────────────────────────────────────────────

const enData = {
  personalInfo: {
    ...baseInfo,
    cv: "/cv-en.pdf",
    role: "Frontend Developer",
    bio: "I'm a Frontend Developer with 3+ years of experience building web systems for the public sector and my own live products. I work with Angular, Astro and TypeScript, and I build with Harness Engineering: harnesses, skills and agent loops that let me go further — from multiplayer games to terminal tools in Go. I'm passionate about clean code, modular architecture and learning in public.",
    shortBio:
      "Frontend Developer who builds systems for the public sector and my own live products with Harness Engineering. Clean code, solid architecture and learning in public.",
  },
  navLinks: [
    { name: "Home", href: "#intro" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ],
  contactServices: [
    "Web application development",
    "Technical consulting",
    "Code review & mentoring",
    "Freelance projects",
    "Job opportunities",
  ],
  typingWords: [
    "Frontend Developer",
    "Frontend Engineer",
    "UI/UX Enthusiast",
    "Open Source Lover",
  ],
  aboutStats: [
    { label: "Years as dev", value: "3+" },
    { label: "Projects completed", value: "14+" },
    { label: "Years in IT", value: "5+" },
    { label: "Main technologies", value: "8+" },
  ],
  experiences: [
    {
      title: "Non-SAP Programmer",
      company: "Ministry of Finance, Investment and Administration",
      location: "Guanajuato, Mexico",
      period: "Feb 2025 — Present",
      description: [
        "Build complete web systems with a frontend focus using Angular 17+ with Signals and Astro.",
        "Implement OAuth authentication, REST API consumption, and modular architectures.",
        "Design responsive interfaces with Tailwind CSS and NgZorro.",
      ],
      icon: "Laptop",
    },
    {
      title: "Tech Support / Full Stack Developer",
      company: "Ministry of Social and Human Development",
      location: "Guanajuato, Mexico",
      period: "Sep 2023 — Jan 2025",
      description: [
        "Built a vehicle assignment system from scratch using Laravel, Livewire, and Alpine.js.",
        "Maintained and evolved legacy systems in PHP 5 and Laravel 7.",
        "Developed custom WordPress modules and MySQL integrations.",
      ],
      icon: "Rocket",
    },
    {
      title: "IT Specialist",
      company: "Schnellecke Logistics",
      location: "Guanajuato, Mexico",
      period: "Nov 2021 — Sep 2023",
      description: [
        "Managed users, networks, and services via Active Directory.",
        "Provided technical support and infrastructure maintenance across 7 national sites.",
        "Performed database queries and management in SQL Server.",
      ],
      icon: "Settings",
    },
  ],
  projects: [
    {
      title: "Migthy Games",
      description:
        "Live multiplayer party-game platform: Impostor, Auction and Basta with real-time rooms, a Gemini-generated catalog and player-to-player synchronization.",
      tags: ["Astro", "TypeScript", "Supabase", "Gemini AI", "Tailwind CSS"],
      github: "https://github.com/Migthy-0/impostor",
      demo: "https://play.migthy.dev",
      image: "/projects/migthy-games.jpg",
    },
    {
      title: "ports — Go port TUI",
      description:
        "Go TUI to see which ports are listening, group them by project, kill processes or containers, and launch projects on the chosen port. Linux and Windows binaries, ES/EN i18n and a test suite.",
      tags: ["Go", "TUI", "CLI", "Linux/Windows"],
      github: "https://github.com/Migthy-0/ports",
      demo: "",
      image: "/projects/ports.jpg",
    },
    {
      title: "dev-TUI — Editor Manager",
      description:
        "Python TUI and CLI that keeps Antigravity IDE and VS Code up to date on Fedora: compares the installed version against the latest release, updates or reinstalls from the official tarball, shows each release's notes and launches the editor; the VS Code tab queries its repository and updates via dnf5.",
      tags: ["Python", "TUI", "CLI", "Fedora", "dnf5"],
      github: "",
      demo: "",
      image: "/projects/dev-tui.jpg",
    },
    {
      title: "Pixel Sitcom Widget",
      description:
        "Native Pixel home-screen widget with Material You that plays sitcom laugh tracks when tapped. APK built automatically with GitHub Actions.",
      tags: ["Kotlin", "Android", "Material You", "GitHub Actions"],
      github: "https://github.com/Migthy-0/pixel-sitcom-widget",
      demo: "",
      image: "/projects/pixel-widget.jpg",
    },
    {
      title: "Facial Recognition Authentication — Finanzas",
      description:
        "Authentication platform for public institutions on AWS: facial-recognition sign-in, identity verification through INE OCR and secure access management.",
      tags: ["AWS", "Facial recognition", "OCR"],
      github: "",
      demo: "",
      image: "/projects/aws-auth.svg",
    },
    {
      title: "QR Code Generator",
      description:
        "Interactive web app to generate and customize QR codes with theme persistence and HTML5 canvas download.",
      tags: ["Astro", "TypeScript", "Tailwind CSS"],
      github: "",
      demo: "",
      image: "/projects/generador-qr.jpg",
    },
    {
      title: "Institutional Admin System",
      description:
        "Multi-module platform for public institutions: inventory and stationery control, role-based user management, real-time metric dashboards, and PDF/Excel report generation.",
      tags: ["Angular 17+", "TypeScript", "Firebase", "NgZorro", "Tailwind CSS"],
      github: "",
      demo: "",
      image: "/projects/holidayinn-usuarios.jpg",
    },
    {
      title: "Procuraduría Fiscal al Día",
      description:
        "Newsletter subscription platform with OAuth admin login, user roles, charts, and Google Analytics tracking.",
      tags: ["Angular", "TypeScript", "Firebase"],
      github: "",
      demo: "https://procuraduriafiscalaldia.guanajuato.gob.mx/#/landing",
      image: "/projects/portal-finanzas.jpg",
    },
    {
      title: "Gym Routine",
      description:
        "4-week training routine as an installable, offline-capable web app (PWA): a per-day routine with per-athlete loads, done-exercise checkboxes and a 156-exercise catalog with search and filters. Generated with the gym-coach skill.",
      tags: ["Astro", "React", "TypeScript", "Tailwind CSS", "PWA"],
      github: "https://github.com/Migthy-0/migthy-routine",
      demo: "https://routine.migthy.dev",
      image: "/projects/gym-routine.jpg",
    },
    {
      title: "Ticket System — Holiday Inn",
      description:
        "Ticket management dashboard with control panel, real-time metrics, weekly trend charts, and user management.",
      tags: ["Angular 17+", "TypeScript", "NgZorro", "Firebase"],
      github: "",
      demo: "",
      image: "/projects/holidayinn-dashboard.jpg",
    },
  ],
  skills: [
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
      category: "Backend & Databases",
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
      category: "DevOps & Tools",
      icon: "Wrench",
      items: [
        { name: "Git / GitHub / GitLab", level: 85 },
        { name: "Firebase (OAuth)", level: 80 },
        { name: "Google Analytics", level: 75 },
        { name: "Scrum / Kanban", level: 85 },
        { name: "Harness Engineering (agents, skills, loops)", level: 80 },
      ],
    },
    {
      category: "Exploring",
      icon: "Compass",
      items: [
        { name: "Go", level: 40 },
        { name: "Kotlin", level: 35 },
        { name: "Supabase", level: 45 },
      ],
    },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// Spanish data (delegates to existing index.ts)
// ─────────────────────────────────────────────────────────────────────────────

const esData = {
  personalInfo: baseInfo,
  navLinks: esNavLinks,
  contactServices: esContactServices,
  typingWords: esTypingWords,
  aboutStats: esAboutStats,
  experiences: esExperiences,
  projects: esProjects,
  skills: esSkills,
};

// ─────────────────────────────────────────────────────────────────────────────
// Public API
// ─────────────────────────────────────────────────────────────────────────────

export function getData(lang: Lang) {
  return lang === "en" ? enData : esData;
}
