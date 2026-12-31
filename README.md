# AreSayYoo portfolio

Personal site for Matthew Arceo, published at [https://aresayyoo.github.io/](https://aresayyoo.github.io/).

This is a static Next.js export for GitHub Pages.

## Edit content

- Site copy and contact: `src/data/site.js`
- Skills: `src/data/skills.js`
- Project cards: `src/data/projects.js`

Project cards are stored in that data file and rendered at build time. The live site does not call the GitHub API.

## Local development

```bash
npm ci
npm run dev
```

## Build

```bash
npm run build
```

The static export is written to `out/`.
