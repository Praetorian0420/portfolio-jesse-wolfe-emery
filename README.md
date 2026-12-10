# Jesse Wolfe-Emery Portfolio

A responsive personal portfolio built with Vue 3, Vue Router, and Vite. It introduces my background and skills, and highlights public projects from GitHub using a dark palette with violet, green, and red accents.

## Pages

- `/` — introduction, portrait, and two recently updated GitHub repositories
- `/about` — background, education and career timeline, skills, goals, interests, and portfolio design notes
- `/portfolio` — public repositories with language filtering and sorting

The Home and Portfolio pages use the GitHub REST API to load public repositories for `Praetorian0420`. Repository fetching and validation are shared in `src/utils/github.js`. Forks are excluded. The app displays loading and error states, with retry options where appropriate. GitHub may rate-limit unauthenticated API requests.

## Tech stack

- Vue 3 with Composition API and `<script setup>`
- JavaScript, HTML, and CSS
- Vue Router with browser history
- Vite
- GitHub REST API
- Netlify static hosting

## Requirements

Use Node.js `22.18.x` or `24.12.0` and newer 24.x/25+ releases supported by the project’s `engines` setting, plus npm. Netlify is configured to use Node.js `24.12.0`.

## Getting started

From the project directory:

```sh
npm ci
npm run dev
```

Vite prints the local development URL in the terminal (typically `http://localhost:5173`).

## Available commands

```sh
npm run dev      # Start the development server
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run Oxlint and ESLint
npm run format   # Format Vue source files
```

## Netlify deployment

The included `netlify.toml` configures:

- Build command: `npm run build`
- Publish directory: `dist`
- Node.js version: `24.12.0`
- A redirect to `index.html` so Vue Router routes work on direct visits and refreshes

Set Netlify’s base directory to this project directory—the one containing `package.json` and `netlify.toml`—if the Git repository contains it in a subdirectory.

## Project structure

```text
src/
  components/       Shared site header, footer, and repository card
  utils/            Shared GitHub repository API helper
  views/            Home, About, and Portfolio route pages
  App.vue           Shared layout and global styles
  router.js         Vue Router routes and page metadata
public/
  Jesse.jpg         Home page portrait
  favicon.ico
```

Keep the portrait filename’s capitalization as `Jesse.jpg`; the reference in `HomePage.vue` and the tracked filename must match on case-sensitive deployment systems.
