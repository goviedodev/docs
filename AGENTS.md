---
title: Agentes de IA
description: Documentación de agentes y herramientas de inteligencia artificial
---

# Agentes de IA

Documentación de los agentes y herramientas de inteligencia artificial configurados en este proyecto.

## Índice

- [Agent Zero](#agent-zero)
- [Aider](#aider)
- [Fabric](#fabric)
- [n8n](#n8n)
- [Ollama](#ollama)
- [Herramientas](#herramientas)
  - [Tellevo Canvas](#tellevo-canvas)

---

## Agent Zero

Agente de IA que funciona mediante prompts y ejecuciones de tareas con Python. Logra generar resultados como PDFs, JPGs, programas, etc.

### Características

- Ejecución de tareas mediante prompts
- Generación de archivos (PDF, JPG, programas)
- Se puede instalar como Docker para evitar descargas no deseadas

### Links

- [Video de David Ondrej entrevistando al creador](https://www.youtube.com/watch?v=_Pionjv4hGc)
- [GitHub Repository](https://github.com/frdel/agent-zero)
- [Docker Hub](https://hub.docker.com/r/frdel/agent-zero-exe)
- [Video de Explicación y Ejemplos](https://www.youtube.com/watch?v=gCd0Hz1DSHw)

---

## Aider

Herramienta de pair programming con LLMs para editar código en repositorios git locales.

### Características

- Pair programming con LLMs
-Trabajo con repositorios git existentes o nuevos
- Compatible con GPT-4o y Claude 3.5 Sonnet
- Se conecta a casi cualquier LLM

### Links

- [Aider GitHub](https://github.com/paul-gauthier/aider)
- [Aider Docs and Installation](https://aider.chat/docs/install.html)

---

## Fabric

Aplicación de consola basada en patrones para inteligencia artificial.

### Características

- Funciona con comandos, patrones y pipes
- Permite aplicar patrones predefinidos a texto
- Los patrones pueden ser creados por el usuario

### Links

- [Explicación de Fabric por NetworkChuck](https://www.youtube.com/watch?v=UbDyjIIGaxQ&t=303s)
- [Uso de Fabric por Pelao Nerd](https://www.youtube.com/watch?v=mZQDPPDPyT4&ab_channel=PeladoNerd)

---

## n8n

Plataforma de automatización de flujos de trabajo con IA.

### Configuración

- **URL**: localhost:5678
- **Usuario**: goviedo.sevenit@gmail.com

### Componentes

#### Escenarios

Se componen de:
- Input
- Tarea
- Output

#### Triggers

Inician los escenarios:

- **On App Event**: Cuando algo sucede en una aplicación externa
- **On a Schedule**: Cada X tiempo se inicia una acción

#### Acciones

- Genera acciones dentro de herramientas
- Subir datos a Excel/Google
- Generar Texto con IA
- Enviar un correo

#### Condiciones

- Si pasa X haz Y
- Espera que ocurra Z
- Filtra según condición

### Integraciones

#### OpenAI API Key

```
***CREDENCIAL-REMOVIDA***
```

#### Ollama

Docker para AMD GPU:

```bash
docker run -d --device /dev/kfd --device /dev/dri -v ollama:/root/.ollama -p 11434:11434 --name ollama ollama/ollama:rocm
```

Ejecutar con un modelo:

```bash
docker exec -it ollama ollama run llama3
```

#### Supabase

- **URL**: https://cqgxxwdgejwghfmwewit.supabase.co
- **API Key**: ***CREDENCIAL-REMOVIDA***

### Links

- [Tutorial Completo 2024](https://www.youtube.com/watch?v=zoWgOUQQLuk&t=30s&ab_channel=NicoCMW)
- [Sistema Multiagente](https://www.youtube.com/watch?v=UgI6GWTfhZQ&ab_channel=FranciscoCadile%7CInteligenciaArtificial)
- [Tutorial Paso a Paso](https://www.youtube.com/watch?v=CRqvumWx2as&ab_channel=AxelRivero%7CChatbotsIA%26Automatizaciones)

---

## Ollama

Plataforma para ejecutar modelos de lenguaje locally (RAG).

### Uso con Docker (AMD GPU)

```bash
docker run -d --device /dev/kfd --device /dev/dri -v ollama:/root/.ollama -p 11434:11434 --name ollama ollama/ollama:rocm
```

### Ejecutar modelo

```bash
docker exec -it ollama ollama run llama3
```

### Links

- [Ollama por Pelado Nerd](https://www.youtube.com/watch?v=OmLKfDoAfyM&ab_channel=PeladoNerd)
- [Video RAG con Llama3](https://www.youtube.com/watch?v=u5Vcrwpzoz8)

---

## Herramientas

### Tellevo Canvas

Proyecto rápido para generar canvas de imágenes de las últimas tendencias de IA.

- **URL**: https://canvas.tellevoapp.cl/
- **Documentación**: [src/content/docs/ai/tellevo-canvas.mdx](src/content/docs/ai/tellevo-canvas.mdx)

### LMSYS Benchmarking

Permite comparar LLMs y sus respuestas para ver cuál se comporta mejor.

- [Link al Comparador de LLMs and VLMs](https://chat.lmsys.org/)

### NotebookLM

Herramienta de Google para generar podcast de textos.

- Permite tomar un texto y generar una discusión simulando a 2 personas
--url: https://notebooklm.google.com/notebook/7c08f2a2-62d3-432c-bc21-c5225dbd6b0b

---

## Recursos Adicionales

### Videos

- [15 posibilidades con Claude Sonnet](https://www.youtube.com/watch?v=wBJZQt23J7M)