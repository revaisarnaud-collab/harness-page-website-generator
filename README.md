# Website generator: a Harness Maxxing page · V1

![Website generator](docs/banner.webp)

**Version 1.0.0** (first public release, see [CHANGELOG.md](CHANGELOG.md)). The project keeps evolving: watch the releases.

A page extension for [Harness Maxxing](https://harness-maxxing.com) that turns "make a website for this client" into a guided, 8-step pipeline. Each step starts a Claude session in the client's own topic, writes its result to a JSON file, and the page shows it so you can review, choose and validate before going on.

Demo video (39 s): [docs/demo-website-generator.mp4](docs/demo-website-generator.mp4)

**Interface in French** (name shown in English in the sidebar).

## The 8 steps

1. **Récupération (collect)**: logo, colours, fonts, pages, photos, videos, texts and contacts from the client's current site (skill `web-scraping`), or from files you drop in. Exclude what you don't want.
2. **Cadrage (brief)**: structure, sections, tone and style, plus content and conversion (target, main call to action, contacts, legal pages, languages, formal or informal tone), proposed by Claude, validated by you.
3. **Création du site (build)**: a scroll-animated site built with the `scroll-craft` skill, started automatically on Opus once the brief is validated.
4. **Visuels IA (AI visuals)**: Claude lists missing visuals, picks a tool among the ones you allow (Higgsfield, kie.ai, Remotion, HyperFrames, HTML/CSS animation, UI animation components, manual import), prefers free tools (no cost estimate for those), shows balance and estimated cost of paid ones, and generates nothing until you say so. "Add a visual" accepts pasted screenshots and the UI animation type.
5. **Captures (screenshots)**: every section on desktop (1440 px) and phone (390 px), side by side, with a comment field per section (run on Haiku).
6. **Finitions design (design polish)**: the `impeccable` skill audits the site (anything that looks "AI-made", typography, spacing, contrast), lists the fixes with before screenshots; you accept or refuse each one, then Claude applies only the accepted ones (Opus).
7. **Contrôle qualité (quality check)**: Lighthouse (performance, accessibility, best practices, SEO), page weight, broken links, meta tags, contacts and legal pages, compliance with the brief; you accept or refuse each fix.
8. **Mise en ligne (publish)**: a private, non-indexed work address, then the client's own domain. The page detects your setup (public address, domains, Cloudflare) and gives the exact DNS records; DNS is changed by you, by an agent you choose, or automatically through Cloudflare.

Also: **proposal links** for the client (frozen copy, `noindex`, expire after 48 h by default, revocable), file import up to 2 GB, thumbnails, one registry of all your client projects.

## Skills and tools used

| Step | Skill / tool |
|---|---|
| 1 Collect | skill `web-scraping` (Scrapling, shipped with Harness) |
| 3-4 Build & screenshots | skill [`scroll-craft`](https://github.com/nateherkai/scroll-craft) |
| 5 AI visuals | Higgsfield MCP, skill `video-motion-design` (Remotion, shipped with Harness), skill `hyperframes` (optional) |
| 6 Design polish | skill [`impeccable`](https://github.com/pbakaus/impeccable) |
| 7 Publish | skill `maxxing-infra` (shipped with Harness) |

![Steps](docs/01-projets.webp)

## Requirements

- Harness Maxxing with the **Infra** page on (`maxxing infra`).
- The [`scroll-craft`](https://github.com/nateherkai/scroll-craft) skill installed (builds go to `<workspace>/scrollcraft/builds/`).
- The [`impeccable`](https://github.com/pbakaus/impeccable) skill (instructions only are enough) in `<workspace>/projects/client-prospection/.claude/skills/impeccable` for step 6.
- `ffmpeg` and ImageMagick (`convert`) for thumbnails.
- [Lighthouse](https://github.com/GoogleChrome/lighthouse) (`npm i -g lighthouse`) and a Chromium for step 7.
- Optional: Higgsfield MCP, a `KIE_AI_API_KEY` key, Cloudflare connected in Infra.

## Install

From a session: *"Install the community extension from https://github.com/revaisarnaud-collab/harness-page-website-generator"*, or Settings -> Community. By hand:

```
git clone https://github.com/revaisarnaud-collab/harness-page-website-generator /root/maxxing/extensions/generateur-site
```

then **Settings -> Pages -> Rescan**. Optional: a daily shell cron `python3 /root/maxxing/extensions/generateur-site/expire.py` turns off expired proposal links.

## What it does on your server (read before installing)

`api.py` **runs inside the Harness server** with its rights. It:

- creates the project `client-prospection` and one topic per client (`CLAUDE.md` from `templates/`, `memory.md`, `generateur/`);
- starts sessions with `maxxing sessions new` (steps 1, 4, 7 on Sonnet and 5 on Haiku to save tokens, steps 3 and 6 on Opus);
- reads `maxxing status`, `maxxing infra list/status`, `maxxing mcp list`, `maxxing keys list` (key **names** only, to know which tools are available; never their values);
- creates sites with `maxxing infra site add` (proposal links in `/var/www/propal/`, sites in `/var/www/`);
- sends a DNS request to the agent you picked, with `maxxing agents send` (only if you choose that mode);
- makes DNS lookups and an HTTP GET on your own sites to check they are online (only request it sends; no other outside call);
- runs `ffmpeg` / `convert` for thumbnails.

No outside service is called by the extension itself, no key is read, no telemetry. Your own data stays in `data/` (ignored by git).

## Files

| File | Role |
|---|---|
| `manifest.json` | page declaration |
| `page.js` | the interface |
| `api.py` | registry, steps, imports, publishing, proposal links |
| `templates/CLAUDE.md` | protocol written into each client topic |
| `data/outils.json` | catalogue of visual tools for step 5 (add yours) |
| `expire.py` | turns off expired proposal links |
| `docs/` | banner, screenshots, demo video |

## License

MIT © AoZoA
