import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeBlack from 'starlight-theme-black';
import mermaid from 'astro-mermaid';

export default defineConfig({
  integrations: [
    mermaid({ autoTheme: true }),
    starlight({
      title: 'Engineering Ledger',
      plugins: [starlightThemeBlack({
        navLinks: [
          { label: 'Docs', link: '/ai/agent-zero/' },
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
            { label: 'Agent Zero', link: '/ai/agent-zero/' },
            { label: 'Agents con Docker', link: '/ai/agents_docker/' },
            { label: 'Aider', link: '/ai/aider/' },
            { label: 'Fabric', link: '/ai/fabric/' },
            { label: 'Herramientas', link: '/ai/herramientas/' },
            { label: 'Llama3 RAG', link: '/ai/llama3_private_knowledge/' },
            { label: 'n8n', link: '/ai/n8n/' },
            { label: 'Podcast AI', link: '/ai/podcast-ai/' },
            { label: 'Canvas', link: '/ai/tellevo-canvas/' },
          ],
        },
        {
          label: 'Linux',
          items: [
            {
              label: 'DWM',
              items: [
                { label: 'Configuración', link: '/linux/dwm/configuracion/' },
                { label: 'chadwm', link: '/linux/dwm/chadwm/' },
                { label: 'Picom', link: '/linux/dwm/picom/' },
                { label: 'Crash Youtube', link: '/linux/dwm/glitch_youtube_error/' },
              ],
            },
            { label: 'LeftWM', link: '/linux/leftwm/leftwm/' },
            { label: 'Bash Herramientas', link: '/linux/bash/herramientas/' },
            { label: 'Fuentes', link: '/linux/fonts/fonts/' },
            {
              label: 'Proyectos',
              items: [
                { label: 'SSH Config', link: '/linux/proyectos/ssh/' },
                { label: 'Crear Clave SSH', link: '/linux/proyectos/creacion_ssh/' },
                { label: 'Canvas Image Sync', link: '/linux/proyectos/canvas-image-sync/' },
              ],
            },
            {
              label: 'Tips',
              items: [
                { label: 'SSH sin clave', link: '/linux/tips/ssh/' },
                { label: 'Super → Caps', link: '/linux/tips/supertocapsx11/' },
              ],
            },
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
          { label: 'General', link: '/lenguajes/general/apuntes/' },
            { label: 'Google Maps', link: '/lenguajes/google-maps/html-google-maps/' },
            { label: 'Javascript', link: '/lenguajes/javascript/javascript/' },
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