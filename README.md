# CommandShelf

A personal, portable cheatsheet, config and troubleshooting reference.
Built with [Starlight](https://starlight.astro.build) and deployed to GitHub Pages.

Live site: https://nitesh10201.github.io/cmdshelf/

## How it is organized

- One folder per tool in `src/content/docs/`, for example `src/content/docs/Git/`.
- Each tool has up to five pages: `index.md`, `commands.md`, `config.md`, `troubleshooting.md` and `notes.md`. A page exists only when it has content.
- The home page builds its tool cards from each tool's `index.md`, so adding a tool never means editing the home page.
- A badge marks entries that are specific to an operating system, a shell or required software. No badge means it works on any machine. The legend page on the site explains the colors.
- `templates/tool/` holds the starting files for a new tool.

## Setup

Requires [mise](https://mise.jdx.dev).

1. Install the pinned tools:

   ```bash
   mise install
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Start the dev server:

   ```bash
   pnpm dev
   ```

4. Create the local scratch folder for trials. It ignores itself (the `*` rule), so nothing inside is ever committed:

   ```bash
   mkdir -p Scratch && echo '*' > Scratch/.gitignore
   ```

## Commands

While writing:

| Command    | What it does                                              |
| ---------- | --------------------------------------------------------- |
| `pnpm dev` | Start the dev server at `http://localhost:4321/cmdshelf/` |

Before every commit, in this order:

| Command             | What it does                                         |
| ------------------- | ---------------------------------------------------- |
| `pnpm format`       | Format all files with Prettier                       |
| `pnpm format-check` | Check formatting without changing any file           |
| `pnpm check`        | Run Astro's type and content checks                  |
| `pnpm build`        | Build the site into `dist/` and check internal links |
| `pnpm preview`      | Optional: serve the build locally to look at it      |

Every push to `main` runs the same checks in GitHub Actions and deploys to GitHub Pages.

## Contributing

Pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first. The repository owner reviews and decides what is merged.

## License

MIT

## Disclaimer

This is an independent reference guide and is not affiliated with, endorsed by, or sponsored by any of the documented tools or their respective maintainers. All product names, CLI tools, and trademarks are the property of their respective owners.
