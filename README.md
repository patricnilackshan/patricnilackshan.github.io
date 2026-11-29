# patricnilackshan.github.io

Personal portfolio of Patric Nilackshan, Customer Success Engineer at WSO2. Live at [patricnilackshan.github.io](https://patricnilackshan.github.io).

The site is laid out like a game menu. The first screen is a main menu with keyboard shortcuts next to a career map, and the sections below are the career log, achievements, projects as save slots, a searchable library of every game I have finished, my loadout of tools, and contact details.

## Keyboard

| Key | Action |
|-----|--------|
| `1` to `6` | Jump to a section |
| `↑` `↓` | Move through the main menu |
| `Enter` | Open the selected item |
| `Esc` | Back to the main menu |
| `/` | Search the game library |

## Stack

- [Astro](https://astro.build) 7, built to static HTML with a little JavaScript for keyboard navigation and game search
- Space Grotesk and JetBrains Mono, self-hosted through Fontsource
- [Lucide](https://lucide.dev) icons
- GitHub Actions builds the site and deploys it to GitHub Pages on every push to `main`

## Run locally

```bash
git clone https://github.com/patricnilackshan/patricnilackshan.github.io.git
cd patricnilackshan.github.io
npm install
npm run dev
```

Open http://localhost:4321. `npm run build` writes the static site to `dist/`.

## Editing content

All text lives in two files, so the components rarely need changes.

| File | What it holds |
|------|---------------|
| `src/data/profile.ts` | Summary, career stages, achievements, projects, tools and certifications |
| `src/data/games.json` | Completed games, each with an optional series used for the rankings |

Project images are in `public/images/projects/`.

## Project structure

```
patricnilackshan.github.io/
├── .github/workflows/deploy.yml   # Build and deploy to GitHub Pages
├── public/                        # Favicon and project images
├── src/
│   ├── components/                # Hero, career map, sections, icons
│   ├── data/                      # profile.ts and games.json
│   ├── layouts/Base.astro         # Page shell, metadata, keyboard shortcuts
│   ├── pages/                     # index.astro and 404.astro
│   └── styles/global.css          # Colors, type, spacing and shared styles
├── astro.config.mjs
└── package.json
```

## Credits

The design pass followed [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, and the copy followed [unslop](https://github.com/theclaymethod/unslop) by Clayton Kim. The previous version of this site, based on the Dopefolio template by Ram Maheshwari, is kept under the `legacy-site` tag.

## License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for details.

## Author

**Patric Nilackshan** · [GitHub](https://github.com/patricnilackshan) · [LinkedIn](https://linkedin.com/in/patricnilackshan)
