import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  integrations: [starlight({
    title: 'My Docs',
    social: {
      github: 'https://github.com/withastro/starlight'
    },
    sidebar:[
    {
      label: 'AI',
      autogenerate: {
        directory: 'ai'
      }
    },
    {
      label: 'Instalaciones',
      autogenerate: {
        directory: 'instalaciones'
      }
    },
    {
      label: 'Linux',
      autogenerate: {
        directory: 'linux'
      }
    },
    {
      label: 'Lenguajes',
      autogenerate: {
        directory: 'lenguajes'
      }
    },
    {
      label: 'Arquitectura',
      autogenerate: {
        directory: 'arquitectura'
      }
    }
    ,
    {
      label: 'Docker',
      autogenerate: {
        directory: 'docker'
      }
    }
    ]
  })]
});
