import { defineConfig } from "vitepress";

export default defineConfig({
  title: "agent-config",
  description: "Framework de agentes IA para equipos de desarrollo",
  lang: "es",

  themeConfig: {
    logo: "/logo.svg",
    nav: [
      { text: "Inicio", link: "/" },
      { text: "Instalación", link: "/getting-started/" },
      { text: "Guía de uso", link: "/guide/workflow" },
      { text: "Referencia", link: "/reference/agents" },
    ],

    sidebar: [
      {
        text: "Empezar",
        items: [
          { text: "¿Qué es esto?", link: "/getting-started/" },
          { text: "Instalación rápida", link: "/getting-started/quick-install" },
          { text: "Instalación manual", link: "/getting-started/manual-install" },
          { text: "Arquitectura", link: "/getting-started/architecture" },
        ],
      },
      {
        text: "Guía de uso",
        items: [
          { text: "Workflow diario", link: "/guide/workflow" },
          { text: "Worktrees", link: "/guide/worktrees" },
          { text: "Pipeline de tareas", link: "/guide/pipeline" },
          { text: "Gestión de contexto", link: "/guide/context" },
          { text: "Loop de mejora", link: "/guide/improvement-loop" },
        ],
      },
      {
        text: "Referencia",
        items: [
          { text: "Agentes", link: "/reference/agents" },
          { text: "Commands", link: "/reference/commands" },
          { text: "Skills", link: "/reference/skills" },
          { text: "Rules (core.md)", link: "/reference/rules" },
          { text: "Hooks", link: "/reference/hooks" },
          { text: "Health-check", link: "/reference/health-check" },
        ],
      },
      {
        text: "Más",
        items: [
          { text: "Changelog", link: "/changelog" },
          { text: "Multi-LLM", link: "/multi-llm" },
        ],
      },
    ],

    socialLinks: [],
    search: { provider: "local" },
    footer: {
      message: "agent-config-framework",
      copyright: "Nomasystems",
    },
  },
});
