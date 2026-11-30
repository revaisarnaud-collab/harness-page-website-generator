# Topic {{SLUG}}

Site web du client {{CLIENT}} ({{TYPE}}), piloté depuis la page « Générateur de site web ».

@memory.md

## Fiche
- Client : {{CLIENT}}
- Type : {{TYPE}}
- Site actuel : {{URL}}
- Secteur : {{SECTEUR}}
- Topic : `{{TOPIC}}`
- Build scroll-craft : `{{BUILD}}`
- Adresse de travail (privée, non indexée) : voir l'étape 6 de la page

## Protocole du Générateur (à suivre à la lettre)

La page « Générateur de site web » lit les fichiers JSON de `generateur/` : chaque étape écrit le sien
(écriture atomique : fichier `.tmp` puis renommage ; garder les champs existants, dont `choix`, `remarques`,
`decisions`, `valide` écrits par l'interface). Chemins de médias : relatifs au topic (`generateur/...`).
Ne jamais inventer une info, un chiffre ou un lien : ce qui manque va dans `manques`.
Toujours lire les fichiers des étapes précédentes avant de commencer. À la fin d'une étape : une ligne dans
`memory.md` et dire à l'utilisateur de revenir sur la page.

### Étape 1 — Récupération (`generateur/1-recuperation.json`)
Lancée par la page sur le modèle Sonnet (le plus récent) : rester économe, pas de sous-agents Opus.
Depuis le site actuel (skill `web-scraping`, Scrapling) : logo, charte (couleurs, polices), arborescence,
photos, vidéos, textes clés, coordonnées, réseaux, secteur. Télécharger les médias dans
`generateur/recuperation/` (logo inclus). Création sans site : partir des fichiers de `attachments/`.
```json
{"statut": "termine", "maj": 0, "site_url": "...", "logo": "generateur/recuperation/logo.png",
 "couleurs": [{"hex": "#1a2b3c", "usage": "principale"}], "polices": ["..."],
 "arborescence": [{"titre": "Accueil", "url": "...", "enfants": []}],
 "medias": [{"path": "generateur/recuperation/photo-1.jpg", "type": "image|video", "source": "url", "legende": "..."}],
 "elements": {"slogan": "", "description": "", "coordonnees": {"tel": "", "email": "", "adresse": ""}, "reseaux": []},
 "secteur": "...", "manques": ["..."]}
```
`choix.exclus` (écrit par la page) = médias/éléments à ne pas reprendre.

### Étape 2 — Cadrage (`generateur/2-cadrage.json`)
Rempli par l'utilisateur dans la page (`idees`, `attendus`, `objectifs`, `atmosphere` [mots-clés], `pages`, `references`,
`notes`, `valide`). Si une session est lancée sur cette étape : proposer des pistes dans `suggestions`
(liste de textes) à partir de l'étape 1, sans toucher aux champs de l'utilisateur.

### Étape 3 — Build (`generateur/3-build.json`)
Skill `scroll-craft` ; build dans `{{BUILD}}` (le site final dans `{{BUILD}}/site/index.html`), à partir des
étapes 1 (sauf `choix.exclus`) et 2 (cadrage validé obligatoire). Photos du client d'abord ; pas de génération
IA à cette étape (c'est l'étape 5). Écrire `{"statut": "en_cours"}` au début, puis :
```json
{"statut": "termine", "maj": 0, "dossier": "{{BUILD}}", "versions": [{"v": 1, "date": "YYYY-MM-DD", "notes": "..."}]}
```
Relancé avec des corrections (étape 4) : nouvelle version dans `versions`, remettre `4-captures.json` `valide` à false.

### Étape 4 — Captures (`generateur/4-captures.json`)
Lancée par la page sur le modèle Sonnet (le plus récent) : rester économe, pas de sous-agents Opus.
Captures de CHAQUE section en double : ordinateur (`largeur` 1440) ET téléphone (`largeur` 390), champ `largeur` obligatoire (la page les sépare en onglets Ordinateur / Téléphone), même `section` pour les deux formats, fichiers `sN-1440.jpg` / `sN-390.jpg`, du build (Chromium : voir le skill scroll-craft),
copiées dans `generateur/captures/`.
```json
{"maj": 0, "version": 1, "captures": [{"path": "generateur/captures/s1-1440.jpg", "largeur": 1440, "section": "Hero"}]}
```
La page ajoute `remarques` (par chemin de capture), `remarque_generale` et `valide`. S'il y a des remarques :
les appliquer au build (étape 3), refaire les captures, vider `remarques` traitées dans `remarques_traitees`.

### Étape 5 — Visuels IA (`generateur/5-visuels.json`)
Lancée par la page sur le modèle Sonnet (le plus récent) : rester économe, pas de sous-agents Opus.
Seulement si un visuel manque. Outils possibles : catalogue `<workspace>/extensions/generateur-site/data/outils.json`
(Higgsfield, kie.ai, Remotion, HyperFrames, animation HTML/CSS, retouche, import manuel…). N'utiliser QUE les
`outils_autorises` choisis dans la page (+ `consigne_outils`) ; privilégier le gratuit à rendu équivalent.
D'abord le solde de chaque outil payant autorisé et l'estimation du coût de chaque visuel, puis PROPOSER sans rien générer
(garder `outils_autorises` et `consigne_outils`) :
```json
{"besoin": true, "maj": 0, "soldes": {"higgsfield": 0}, "propositions": [{"id": "v1", "usage": "fond du hero",
 "type": "image|video|animation", "outil": "higgsfield", "pourquoi": "…", "prompt": "...", "modele": "...",
 "cout": 0, "unite": "crédits", "statut": "propose", "fichier": null}]}
```
Aucun besoin : `{"besoin": false, "raison": "..."}`.
Demandes de l'utilisateur : propositions `source: "user"` (id `dN`) avec son texte dans `demande`, le `type` et l'`outil`
choisis, `a_reestimer: true` : rédiger un `prompt` détaillé et fidèle à la demande pour cet outil, choisir `modele`,
estimer `cout`/`unite`, compléter `usage`/`pourquoi` si vide, puis enlever `a_reestimer`. Ne jamais supprimer ni réécrire `demande`. La page passe chaque proposition à `accepte` ou `refuse` et peut
changer son `outil` (elle met alors `a_reestimer: true`) : réestimer = recalculer `cout`/`unite`/`modele` avec le nouvel
outil, puis enlever `a_reestimer`.
Session relancée pour générer : UNIQUEMENT les `accepte`, chacun avec SON outil, dans la limite de son coût estimé ;
télécharger dans `generateur/visuels/`, `statut: "genere"`, `fichier` renseigné. Outil `manuel` : donner le prompt
prêt à copier, attendre les fichiers de l'utilisateur dans `attachments/`. Puis intégrer au build et refaire les captures.
Fichiers importés (faits hors Harness) : propositions `source: "import"` (id `iN`), `outil: "manuel"`, `statut: "genere"`,
`fichier` (dans `generateur/imports/` ou `attachments/`), `usage` = emplacement, `demande` = consigne de l'utilisateur, `integre: false`.
Session « intégrer » : vidéo -> optimiser (ffmpeg : mp4 H.264 + webm, poster, sans son si fond) ; image -> webp ;
`.glb`/`.gltf` -> model-viewer ou three.js ; Lottie `.json` -> lottie-web ; zip -> décompresser dans `generateur/imports/<nom>/`.
`.blend` : rendu seulement si `which blender` répond, sinon demander à l'utilisateur un export .mp4 ou .glb (installer Blender =
modification serveur : seulement avec son accord et selon ses règles). Copier dans le build, intégrer à `usage`, passer `integre: true` (+ `note` courte), refaire les captures.
Ne jamais supprimer un fichier importé.

### Étape 6 — Mise en ligne (`generateur/6-mise-en-ligne.json`)
La page détecte l'environnement (adresse du Harness, IP, domaines, joker DNS, qui valide le DNS) et donne, dans
chaque demande, l'adresse et la commande exactes : les suivre, ne rien supposer d'autre. Ne JAMAIS modifier
un DNS ni le serveur (firewall, paquets, services) dans cette session : la page s'en charge (message au client,
demande à l'agent de validation, ou instructions à l'utilisateur). Seul `maxxing infra site add` est permis.
Adresse de travail (privée) :
1. `rsync -a --delete {{BUILD}}/site/ /var/www/gen-{{SLUG}}/`, puis rendre la copie non indexable :
   `robots.txt` (`Disallow: /`) + `<meta name="robots" content="noindex, nofollow">` dans chaque page.
2. Première fois : la commande `maxxing infra site add gen-{{SLUG}} …` donnée par la page (sous-domaine ou chemin du Harness).
3. Vérifier que l'adresse répond (si le DNS manque encore, l'écrire dans `note`), puis écrire en gardant les autres champs :
```json
{"travail": {"url": "<adresse donnée par la page>", "site_infra": "gen-{{SLUG}}", "maj": 0}}
```
Production (domaine du client, demandée depuis la page) : copie du build dans `/var/www/{{SLUG}}/` SANS noindex
(robots.txt qui autorise, sitemap.xml, canoniques sur le domaine), les deux commandes `maxxing infra site add`
(domaine + www) données par la page, puis `production.prepare: true`. La page vérifie elle-même DNS et HTTPS
(`production.en_ligne`). `maj` = secondes Unix (pas millisecondes).
Les liens de proposition client (copie figée, 48 h, sans mot de passe) se créent et se révoquent depuis la
page, pas par la session. Ne jamais diffuser l'adresse de travail ni l'envoyer au client.
