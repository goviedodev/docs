import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeBlack from 'starlight-theme-black';
import mermaid from 'astro-mermaid';

export default defineConfig({
  redirects: {
    '/ai/agent-zero': '/ai/radar-herramientas',
    '/ai/aider': '/ai/radar-herramientas',
    '/ai/fabric': '/ai/radar-herramientas',
    '/ai/herramientas': '/ai/radar-herramientas',
    '/ai/llama3_private_knowledge': '/ai/radar-herramientas',
    '/ai/podcast-ai': '/ai/radar-herramientas',
    '/ai/agents_docker': '/ai/radar-herramientas',
    '/ai/n8n': '/ai/radar-herramientas',
    '/linux/proyectos/ssh': '/linux/guia-ssh',
    '/linux/proyectos/creacion_ssh': '/linux/guia-ssh',
    '/linux/tips/ssh': '/linux/guia-ssh',
    '/linux/dwm/configuracion': '/linux/window-managers',
    '/linux/dwm/chadwm': '/linux/window-managers',
    '/linux/leftwm/leftwm': '/linux/window-managers',
    '/linux/bash/herramientas': '/linux/snippets',
    '/linux/fonts/fonts': '/linux/snippets',
    '/linux/tips/supertocapsx11': '/linux/snippets',
    '/lenguajes/javascript/javascript': '/linux/snippets',
    '/lenguajes/google-maps/html-google-maps': '/linux/snippets',
    '/lenguajes/general/apuntes': '/linux/snippets',
  },
  integrations: [
    mermaid({ autoTheme: true }),
    starlight({
      title: 'Engineering Ledger',
      plugins: [starlightThemeBlack({
        navLinks: [
          { label: 'Docs', link: '/lenguajes/flutter/arquitectura-profesional/' },
        ],
        footerText: 'Engineering Ledger — Gonzalo Oviedo',
      })],
      customCss: [
        './src/styles/sidebar-indent.css',
      ],
      components: {
        Footer: "./src/components/FooterOverride.astro",
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/goviedo' },
        { icon: 'email', label: 'Contacto', href: 'mailto:gonzalo.oviedo.dev@gmail.com' },
      ],
      sidebar: [
        {
          label: 'Lenguajes',
          items: [
            {
              label: 'Flutter',
              items: [
                { label: 'Arquitectura Profesional', link: '/lenguajes/flutter/arquitectura-profesional/', badge: { text: 'Destacado', variant: 'tip' } },
                { label: 'Transbank', link: '/lenguajes/flutter/transbank/', badge: { text: 'Destacado', variant: 'tip' } },
                { label: 'Apuntes', link: '/lenguajes/flutter/apuntes/' },
              ],
            },
            {
              label: 'Elixir',
              items: [
                { label: 'LiveView Google Maps', link: '/lenguajes/elixir/liveview-google-maps/', badge: { text: 'Destacado', variant: 'tip' } },
                { label: 'Filosofía Elixir / OTP', link: '/lenguajes/elixir/filosofia-otp/', badge: { text: 'Destacado', variant: 'tip' } },
                { label: 'Token Cache', link: '/lenguajes/elixir/token-cache/' },
                { label: 'Dockerización', link: '/lenguajes/elixir/dockerizacion/' },
              ],
            },
            {
              label: 'Java',
              items: [
                { label: 'Circuit Breaker (Resilience4j)', link: '/lenguajes/java/spring-boot/circuit-breaker/', badge: { text: 'Destacado', variant: 'tip' } },
              ],
            },
            {
              label: 'Comparativas',
              items: [
                { label: 'Java vs Elixir (Email)', link: '/lenguajes/comparativas/java-vs-elixir-email/', badge: { text: 'Destacado', variant: 'tip' } },
              ],
            },
          ],
        },
        {
          label: 'Arquitectura',
          items: [
            { label: 'Caso DoorDash', link: '/arquitectura/caso-doordash-microservices/' },
          ],
        },
        {
          label: 'AI',
          items: [
            { label: 'Radar de Herramientas', link: '/ai/radar-herramientas/' },
            { label: 'Auditoría de Despliegue e IA', link: '/ai/auditoria-despliegue-ia/', badge: { text: 'Nuevo', variant: 'success' } },
            { label: 'SERNAC Reclamo Skill', link: '/ai/sernac-skill/', badge: { text: 'Nuevo', variant: 'success' } },
            { label: 'Tellevo Canvas', link: '/ai/tellevo-canvas/' },
            { label: 'Ley de Datos Personales (RAG)', link: '/ai/ley-datos-personales/', badge: { text: 'Nuevo', variant: 'success' } },
          ],
        },
        {
          label: 'Linux',
          items: [
            { label: 'Guía SSH', link: '/linux/guia-ssh/' },
            { label: 'Canvas Image Sync', link: '/linux/proyectos/canvas-image-sync/' },
            { label: 'Window Managers', link: '/linux/window-managers/' },
            { label: 'Arquitectura de chadwm-rs', link: '/linux/chadwm-rs/', badge: { text: 'Nuevo', variant: 'success' } },
            { label: 'Diagnóstico NVMe en X99', link: '/linux/hardware-nvme-x99/', badge: { text: 'Nuevo', variant: 'success' } },
            { label: 'Picom', link: '/linux/dwm/picom/' },
            { label: 'Crash Youtube en DWM', link: '/linux/dwm/glitch_youtube_error/' },
            { label: 'Snippets & Tips', link: '/linux/snippets/' },
          ],
        },
        {
          label: 'Docker',
          items: [
            { label: 'BookStack', link: '/docker/bookstack/' },
            { label: 'Affine', link: '/docker/affine/' },
          ],
        },
        {
          label: 'Instalaciones',
          items: [
            { label: 'Android', link: '/instalaciones/android/' },
          ],
        },
      ],
    }),
  ],
});