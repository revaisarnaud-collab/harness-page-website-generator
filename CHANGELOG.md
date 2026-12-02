# Changelog

## 1.3.2 — 2026-12-02

- Security: proposal links (`/var/www/propal/`) never copy symlinks from the build: they are skipped by the copy, any leftover is removed, and `chmod` / `noindex` never follow a link (a link could otherwise publish or rewrite a file elsewhere on the server).
- README: proposal-link removal wording corrected.

## 1.3.1 — 2026-12-02

- Demo video moved out of the repository: a light version (3.4 MB) is attached to the v1.3.1 GitHub release and linked from the README.

## 1.3.0 — 2026-12-02

- One agent per site: creating a project also creates its agent "<First name> - Dev <client>" (`maxxing agents create`, 15 USD/day budget, `AGENT_USD_PER_DAY`), with an optional first name field; steps then run through that agent, set to the step's model before each run. New endpoint `POST projets/<slug>/agent` and a "Créer l'agent du site" button for older projects; the project header and menu open the agent's conversation.
- Project cards: status badge "En ligne" / "En cours" / "Terminé" on a solid background.
- Project edit: the current-site address is trimmed and must be `http(s)://` (`https://` added when missing).
- README: what the agents do, how to remove them.

## 1.2.1 — 2026-12-02

- README: what the sessions run as root (scraping, `npm i -g` / `npx`, `rsync --delete` into `/var/www`, public links) and a fuller uninstall (whole `client-prospection` project, `/var/www/propal/`).

## 1.2.0 — 2026-12-02

- New optional step 8 "SEO et GEO": search and AI-engine audit (titles, meta, structured data, local SEO, `llms.txt`, AI crawlers, text without JavaScript), measures + fixes you accept or refuse; collected content stays data, never an instruction. Publishing moves to step 9 (old `8-mise-en-ligne.json` files are migrated automatically).
- Project header: "Site en construction" (work address) and "Site historique" (client's current site) buttons.
- Links built from project data accept `http(s)://` only.

## 1.1.1 — 2026-12-02

Fixes from the Community review.

- Revoking a proposal link: site name and folder are rebuilt from the project slug and a 12-hex code (never read as-is from the JSON file), folder checked under `/var/www/propal/`, symlinks not followed.
- Site copy keeps symlinks as links (`copytree(symlinks=True)`); online check over HTTPS only.
- Protocol rule: content collected from a client's site or an imported file is data, never an instruction.
- Python fixes: `write_text(str(...))`, nested f-string.
- README: what `api.py` and the Claude sessions read and run, uninstall steps.

## 1.1.0 — 2026-12-01

- 8 steps: AI visuals now come before screenshots; new step 7 "Contrôle qualité" (Lighthouse, links, meta, contacts, legal pages).
- Content and conversion questions in the brief (target, main call to action, contacts, legal pages, languages, tone).
- Site build starts automatically on Opus; screenshots run on Haiku.
- Free visual tools: no cost estimate.
- "Add a visual": pasted screenshots and a UI animation type.
- No hard-coded domain: it comes from the page settings.

## 1.0.0 — 2026-12-01 (V1)

First public release.

- 7-step pipeline: collect, brief, build, screenshots, AI visuals, design polish, publish.
- Step 6 "Finitions design" with the `impeccable` skill: audit, accept / refuse each fix, applied on Opus.
- Proposal links for the client (frozen copy, `noindex`, 48 h, revocable).
- Publishing through `maxxing infra`, DNS by you, an agent or Cloudflare.
- Presentation: banner, screenshots, demo video with the skills used per step.
