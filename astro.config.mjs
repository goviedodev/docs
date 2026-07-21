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
      ],
      sidebar: [
        {
          label: 'AI',
          items: [
            { label: 'Radar de Herramientas', link: '/ai/radar-herramientas/' },
            { label: 'n8n', link: '/ai/n8n/' },
            { label: 'Tellevo Canvas', link: '/ai/tellevo-canvas/' },
          ],
        },
        {
          label: 'Linux',
          items: [
            { label: 'Guía SSH', link: '/linux/guia-ssh/' },
            { label: 'Canvas Image Sync', link: '/linux/proyectos/canvas-image-sync/' },
            { label: 'Window Managers', link: '/linux/window-managers/' },
            { label: 'Picom', link: '/linux/dwm/picom/' },
            { label: 'Crash Youtube en DWM', link: '/linux/dwm/glitch_youtube_error/' },
            { label: 'Snippets & Tips', link: '/linux/snippets/' },
          ],
        },
        {
          label: 'Lenguajes',
          items: [
            {
              label: 'Comparativas',
              items: [
                { label: 'Java vs Elixir (Email)', link: '/lenguajes/comparativas/java-vs-elixir-email/' },
              ],
            },
            {
              label: 'Flutter',
              items: [
                { label: 'Apuntes', link: '/lenguajes/flutter/apuntes/' },
                { label: 'Arquitectura Profesional', link: '/lenguajes/flutter/arquitectura-profesional/' },
                { label: 'Transbank', link: '/lenguajes/flutter/transbank/' },
              ],
            },
            {
            label: 'Elixir',
            items: [
              { label: 'Token Cache', link: '/lenguajes/elixir/token-cache/' },
              { label: 'Dockerización', link: '/lenguajes/elixir/dockerizacion/' },
              { label: 'LiveView Google Maps', link: '/lenguajes/elixir/liveview-google-maps/' },
              { label: 'Filosofía Elixir / OTP', link: '/lenguajes/elixir/filosofia-otp/' },
            ],
          },
          {
            label: 'Java',
            items: [
              { label: 'Circuit Breaker (Resilience4j)', link: '/lenguajes/java/spring-boot/circuit-breaker/' },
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