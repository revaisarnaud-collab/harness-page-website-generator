// Générateur de site web : Mes projets + fiche projet en 8 étapes.
const CSS = `
.gsw{max-width:1180px}
.gsw .head{display:flex;gap:14px;align-items:center;flex-wrap:wrap}
.gsw .head .grow{flex:1;min-width:220px}
.gsw .filters{display:flex;gap:6px;flex-wrap:wrap}
.gsw .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}
.gsw .pcard{display:flex;flex-direction:column;overflow:hidden;padding:0;cursor:pointer;text-align:left;transition:transform .15s,box-shadow .15s;border:1px solid var(--border);border-radius:14px;background:var(--card);color:var(--foreground)}
.gsw .pcard:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(0,0,0,.18)}
.gsw .thumb{aspect-ratio:16/10;background:var(--sunken);display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative}
.gsw .thumb img{width:100%;height:100%;object-fit:cover;object-position:top}
.gsw .thumb .initial{font-size:42px;font-weight:700;color:var(--muted-foreground)}
.gsw .thumb .live{position:absolute;top:10px;right:10px;font-weight:700;border:1px solid transparent;box-shadow:0 2px 8px rgba(0,0,0,.35)}
.gsw .thumb .live.ui-success{background:#14532d;color:#bbf7d0;border-color:#22c55e}
.gsw .thumb .live.ui-warning{background:#78350f;color:#fde68a;border-color:#f59e0b}
.gsw .thumb .live.ui-primary{background:#1e3a8a;color:#bfdbfe;border-color:#60a5fa}
.gsw .pbody{padding:14px 16px 16px;display:flex;flex-direction:column;gap:8px}
.gsw .pbody b{font-size:16px}
.gsw .meta{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.gsw .dots{display:flex;gap:4px;align-items:center}
.gsw .dot{width:22px;height:6px;border-radius:3px;background:var(--fill-1);border:1px solid var(--border)}
.gsw .dot.fait,.gsw .dot.passe{background:var(--success);border-color:transparent}
.gsw .dot.en-cours{background:var(--warning);border-color:transparent}
.gsw .plus{border:2px dashed var(--border);border-radius:14px;min-height:260px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:transparent;color:var(--muted-foreground);cursor:pointer;font-size:15px}
.gsw .plus:hover{border-color:var(--primary);color:var(--primary)}
.gsw .plus .big{width:56px;height:56px;border-radius:50%;background:var(--fill-1);display:flex;align-items:center;justify-content:center}
.gsw .plus .big svg{width:28px;height:28px}
.gsw .overlay{position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;z-index:1000;padding:16px}
.gsw .modal{max-width:520px;width:100%;max-height:90vh;overflow:auto}
.gsw .lightbox img{max-width:94vw;max-height:90vh;border-radius:8px}
.gsw .phead{display:flex;gap:16px;align-items:center;flex-wrap:wrap}
.gsw .phead .mini{width:120px;aspect-ratio:16/10;border-radius:10px;overflow:hidden;background:var(--sunken);flex-shrink:0}
.gsw .phead .mini img{width:100%;height:100%;object-fit:cover;object-position:top}
.gsw .stepper{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:8px}
@media(max-width:900px){.gsw .stepper{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:560px){.gsw .stepper{grid-template-columns:repeat(2,minmax(0,1fr))}}
.gsw .mes{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.gsw .mt{border:1px solid var(--border);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:2px;background:var(--card)}
.gsw .mt b{font-size:20px}
.gsw .mt.ok b{color:var(--success,#3fb37f)}
.gsw .mt.attention b{color:var(--warning,#f0b429)}
.gsw .mt.mauvais b{color:var(--destructive,#e5484d)}
.gsw .step{border:1px solid var(--border);border-radius:12px;padding:10px;background:var(--card);color:var(--foreground);cursor:pointer;display:flex;flex-direction:column;gap:4px;text-align:left}
.gsw .step.on{border-color:var(--primary);box-shadow:0 0 0 1px var(--primary)}
.gsw .step .n{font-size:12px;color:var(--muted-foreground)}
.gsw .step b{font-size:13px}
.gsw .panel{display:flex;flex-direction:column;gap:16px}
.gsw .swatches{display:flex;gap:10px;flex-wrap:wrap}
.gsw .sw{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:12px}
.gsw .sw i{width:44px;height:44px;border-radius:10px;border:1px solid var(--border);display:block}
.gsw .gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.gsw .gitem{border:1px solid var(--border);border-radius:10px;overflow:hidden;background:var(--sunken);display:flex;flex-direction:column}
.gsw .gitem.off{opacity:.35}
.gsw .gitem .im{aspect-ratio:4/3;display:flex;align-items:center;justify-content:center;cursor:zoom-in}
.gsw .gitem .im img{width:100%;height:100%;object-fit:cover}
.gsw .gitem .cap{padding:6px 8px;font-size:12px;display:flex;gap:6px;align-items:center;background:var(--card)}
.gsw .tree ul{margin:0;padding-left:18px}
.gsw .tree li{margin:3px 0}
.gsw .chips{display:flex;gap:6px;flex-wrap:wrap}
.gsw .chip{border:1px solid var(--border);border-radius:999px;padding:4px 12px;background:transparent;color:var(--foreground);cursor:pointer;font-size:13px}
.gsw .chip.on{background:var(--primary);color:var(--primary-foreground);border-color:var(--primary)}
.gsw .caps{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px}
.gsw .capc{border:1px solid var(--border);border-radius:12px;overflow:hidden;background:var(--card);display:flex;flex-direction:column}
.gsw .capc .im{max-height:260px;overflow:hidden;cursor:zoom-in;background:var(--sunken)}
.gsw .capc .im img{width:100%;display:block}
.gsw .capc .b{padding:10px;display:flex;flex-direction:column;gap:6px}
.gsw .devtabs{display:inline-flex;gap:6px;padding:5px;border-radius:999px;background:var(--sunken);border:1px solid var(--border);align-self:flex-start}
.gsw .devtab{display:inline-flex;align-items:center;gap:8px;padding:9px 18px;border-radius:999px;border:0;background:transparent;color:var(--muted-foreground);font-weight:600;font-size:14px;cursor:pointer}
.gsw .devtab svg{width:17px;height:17px}
.gsw .devtab.on{background:var(--primary);color:var(--primary-foreground);box-shadow:0 2px 10px rgba(0,0,0,.25)}
.gsw .devtab .cnt{font-size:12px;padding:1px 8px;border-radius:999px;background:rgba(127,127,127,.22)}
.gsw .devtab .remn{font-size:11px;padding:1px 7px;border-radius:999px;background:var(--warning);color:#111}
.gsw .devbadge{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px;text-transform:uppercase;letter-spacing:.03em}
.gsw .devbadge svg{width:13px;height:13px}
.gsw .devbadge.desk{background:color-mix(in srgb,var(--primary) 18%,transparent);color:var(--primary)}
.gsw .devbadge.mob{background:color-mix(in srgb,var(--success) 18%,transparent);color:var(--success)}
.gsw .caps{grid-template-columns:repeat(auto-fill,minmax(380px,1fr))}
.gsw .browser{border-bottom:1px solid var(--border)}
.gsw .browser .bar{display:flex;align-items:center;gap:6px;padding:8px 10px;background:var(--sunken);border-bottom:1px solid var(--border)}
.gsw .browser .bar i{width:10px;height:10px;border-radius:50%;background:var(--border)}
.gsw .browser .bar i:nth-child(1){background:#ff5f57}.gsw .browser .bar i:nth-child(2){background:#febc2e}.gsw .browser .bar i:nth-child(3){background:#28c840}
.gsw .browser .url{flex:1;margin-left:8px;font-size:11px;color:var(--muted-foreground);background:var(--card);border-radius:6px;padding:3px 10px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.gsw .browser .im{max-height:320px}
.gsw .capsm{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:22px;justify-items:center}
.gsw .capm{display:flex;flex-direction:column;gap:8px;width:230px}
.gsw .phone{position:relative;width:230px;padding:12px;border-radius:36px;background:#111;border:2px solid #2c2c2e;box-shadow:0 10px 30px rgba(0,0,0,.35)}
.gsw .phone .notch{position:absolute;top:16px;left:50%;transform:translateX(-50%);width:70px;height:18px;border-radius:12px;background:#000;z-index:2}
.gsw .phone .screen{border-radius:26px;overflow:auto;height:420px;background:var(--sunken);cursor:zoom-in;scrollbar-width:none}
.gsw .phone .screen img{width:100%;display:block}
.gsw .tools{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px}
.gsw .tool{display:flex;flex-direction:column;gap:2px;text-align:left;padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--card);color:var(--foreground);cursor:pointer}
.gsw .tool{position:relative}
.gsw .tool .tick{position:absolute;top:8px;right:8px;width:20px;height:20px;border-radius:50%;display:none;align-items:center;justify-content:center;background:var(--primary);color:var(--primary-foreground)}
.gsw .tool .tick svg{width:13px;height:13px}
.gsw .tool.on .tick{display:flex}
.gsw .tool.on{border-color:var(--primary);box-shadow:0 0 0 1px var(--primary);background:color-mix(in srgb,var(--primary) 10%,var(--card))}
.gsw .tool.off{opacity:.5;cursor:not-allowed}
.gsw .demand{border-style:dashed}
.gsw .dq{margin:0;padding:8px 12px;border-left:3px solid var(--warning);background:var(--sunken);border-radius:6px;font-size:13px;font-style:italic}
.gsw-toast{position:fixed;top:50%;left:50%;z-index:2000;transform:translate(-50%,-50%) scale(.85);opacity:0;display:flex;align-items:center;gap:12px;
  padding:18px 28px;border-radius:16px;background:var(--card,#1f1d27);color:var(--foreground,#eee);font-size:17px;font-weight:600;
  border:1px solid var(--tc);box-shadow:0 18px 50px rgba(0,0,0,.45),0 0 0 4px color-mix(in srgb,var(--tc) 18%,transparent);
  transition:opacity .25s ease,transform .25s ease;pointer-events:none;max-width:min(520px,90vw);text-align:center}
.gsw-toast.in{opacity:1;transform:translate(-50%,-50%) scale(1)}
.gsw-toast.out{opacity:0;transform:translate(-50%,-50%) scale(.95)}
.gsw-toast .ti{display:flex;width:30px;height:30px;border-radius:50%;align-items:center;justify-content:center;background:var(--tc);color:#fff;flex-shrink:0}
.gsw-toast .ti svg{width:18px;height:18px}
@media (prefers-reduced-motion: reduce){.gsw-toast{transition:none}}
.gsw .vis{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
.gsw .prompt{font-size:12px;background:var(--sunken);padding:8px;border-radius:8px;white-space:pre-wrap;max-height:120px;overflow:auto}
.gsw .linkrow{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:10px;border:1px solid var(--border);border-radius:10px}
.gsw .linkrow code{word-break:break-all}
.gsw .two{display:grid;grid-template-columns:1fr 1fr;gap:16px}
@media(max-width:760px){.gsw .two{grid-template-columns:1fr}}
.gsw textarea.ui-textarea{min-height:84px}
.gsw .prog{height:8px;border-radius:4px;background:var(--fill-1);overflow:hidden}
.gsw .prog>i{display:block;height:100%;width:0;background:var(--primary);transition:width .2s}
.gsw .flist{max-height:220px;overflow:auto;display:flex;flex-direction:column;gap:4px}
.gsw .fitem{display:flex;gap:8px;align-items:center;padding:6px 10px;border:1px solid var(--border);border-radius:8px;background:var(--card);color:var(--foreground);cursor:pointer;text-align:left}
.gsw .fitem.on{border-color:var(--primary);box-shadow:0 0 0 1px var(--primary)}
.gsw .fitem .grow{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gsw .mel{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border:1px solid var(--border);border-radius:10px}
.gsw .mel .mi{width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none;background:var(--fill-1);color:var(--muted-foreground)}
.gsw .mel .mi svg{width:14px;height:14px}
.gsw .mel.ok .mi{background:var(--success);color:#fff}
.gsw .mel.attente .mi{background:var(--warning);color:#000}
.gsw .mel.bloque{opacity:.6}
.gsw .dnst{border-collapse:collapse;font-size:13px;width:100%}
.gsw .dnst th,.gsw .dnst td{border:1px solid var(--border);padding:5px 8px;text-align:left}
.gsw .dnst th{background:var(--sunken);font-weight:600}
.gsw .envc summary{display:flex;gap:8px;align-items:center;cursor:pointer;flex-wrap:wrap;list-style:none}
.gsw .kv{display:grid;grid-template-columns:200px 1fr;gap:6px 12px;font-size:13px}
.gsw .kv>span:nth-child(odd){color:var(--muted-foreground)}
/* --- épuration --- */
.gsw .stepper{gap:6px}
.gsw .step{flex-direction:row;align-items:center;gap:8px;padding:10px 12px}
.gsw .step .num{width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none;font-size:12px;font-weight:700;background:var(--fill-1);color:var(--muted-foreground)}
.gsw .step .num svg{width:14px;height:14px}
.gsw .step.done .num{background:var(--success);color:#fff}
.gsw .step.on .num{background:var(--primary);color:var(--primary-foreground)}
.gsw .step b{font-size:13px;line-height:1.2}
.gsw .phd{display:flex;align-items:flex-start;gap:12px}
.gsw .phd .pt{display:block;font-size:18px;margin-bottom:2px}
.gsw .saved{font-size:12px;color:var(--muted-foreground);white-space:nowrap}
.gsw .todo{display:flex;gap:14px;align-items:center;flex-wrap:wrap;padding:14px 16px;border-radius:12px;border:1px solid color-mix(in srgb,var(--primary) 45%,var(--border));background:color-mix(in srgb,var(--primary) 9%,var(--card))}
.gsw .todo.ok{border-color:color-mix(in srgb,var(--success) 45%,var(--border));background:color-mix(in srgb,var(--success) 9%,var(--card))}
.gsw .todo.wait{border-color:color-mix(in srgb,var(--warning) 45%,var(--border));background:color-mix(in srgb,var(--warning) 8%,var(--card))}
.gsw .todo .k{font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:var(--muted-foreground);font-weight:600}
.gsw .todo b{font-size:15px}
.gsw .todo .acts{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-left:auto}
.gsw .fold{border:1px solid var(--border);border-radius:10px;padding:0}
.gsw .fold>summary{display:flex;align-items:center;gap:8px;padding:10px 12px;cursor:pointer;list-style:none;font-weight:600;font-size:14px}
.gsw .fold>summary::-webkit-details-marker{display:none}
.gsw .fold .chev{display:inline-block;transition:transform .15s;color:var(--muted-foreground);font-size:16px;width:10px}
.gsw .fold[open]>summary .chev{transform:rotate(90deg)}
.gsw .fold .fbody{padding:0 12px 12px;display:flex;flex-direction:column;gap:10px}
.gsw .fold.sec>summary{font-size:15px;padding:12px 14px}
.gsw .tip{display:inline-flex;color:var(--muted-foreground);cursor:help}
.gsw .tip svg{width:15px;height:15px}
.gsw .menu{position:relative}
.gsw .menu>summary{list-style:none;cursor:pointer;padding:4px 12px;border-radius:8px;font-size:18px;line-height:1;color:var(--muted-foreground)}
.gsw .menu>summary::-webkit-details-marker{display:none}
.gsw .menu .mlist{position:absolute;right:0;top:110%;z-index:50;display:flex;flex-direction:column;min-width:220px;padding:6px;border-radius:10px;border:1px solid var(--border);background:var(--card);box-shadow:0 10px 30px rgba(0,0,0,.3)}
.gsw .menu .mlist>*{padding:8px 10px;border-radius:6px;border:0;background:transparent;color:var(--foreground);text-align:left;cursor:pointer;font-size:14px;text-decoration:none}
.gsw .menu .mlist>*:hover{background:var(--fill-1)}
.gsw .kv.big{grid-template-columns:110px 1fr;font-size:14px;align-items:center}
.gsw .logo{max-width:180px;max-height:80px;object-fit:contain;background:var(--sunken);padding:6px;border-radius:8px}
.gsw .swi{display:inline-block;width:28px;height:28px;border-radius:8px;border:1px solid var(--border)}
.gsw .chip.static{cursor:default}
.gsw .hist{margin:0;padding-left:18px;font-size:13px}
.gsw .vcard{display:flex;flex-direction:column;gap:8px}
.gsw .vcard.dim{opacity:.55}
.gsw .vimg{width:100%;border-radius:8px;cursor:zoom-in;max-height:200px;object-fit:cover}
.gsw .addbox{border-style:dashed}
.gsw .addbox .devtab{padding:7px 14px;font-size:13px}
.gsw .mel{padding:8px 10px}
.gsw .ui-row>.ui-select{width:auto;flex:none;min-width:130px}
.gsw .fpt .fx{font-size:13px;color:var(--muted-foreground)}
.gsw .fpt .fx b{color:var(--foreground);font-weight:600}
.gsw .ba{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:start}
.gsw .ba figure{margin:0;display:flex;flex-direction:column;gap:4px}
.gsw .ba img{width:100%;max-height:320px;object-fit:cover;object-position:top;border-radius:8px;border:1px solid var(--border);cursor:zoom-in}
.gsw .ba figcaption{font-size:12px;color:var(--muted-foreground)}
.gsw .notes{display:flex;gap:18px;flex-wrap:wrap;font-size:14px}
`;

const NSTEPS = 9;
const STATUT = { "fait": ["Fait", "ui-success"], "passe": ["Sans objet", "ui-success"], "en-cours": ["En cours", "ui-warning"], "a-faire": ["À faire", "ui-outline"] };
const ACTIONS = ["Réserver", "Appeler", "Demander un devis", "Écrire sur WhatsApp", "Venir sur place", "Acheter", "S'inscrire"];
const CONTACTS = ["Téléphone cliquable", "E-mail", "Formulaire de contact", "WhatsApp", "Plan d'accès", "Horaires", "Réseaux sociaux"];
const LEGAL = ["Mentions légales", "Politique de confidentialité", "Cookies"];
const LANGUES = ["Français", "Anglais", "Créole"];
const TONS = ["Vouvoiement", "Tutoiement", "Au choix de Claude"];
const ATMOS = ["Lumineuse", "Chaleureuse", "Premium", "Minimaliste", "Tropicale", "Zen", "Dynamique", "Élégante", "Familiale", "Authentique", "Moderne", "Naturelle", "Festive", "Sportive"];
const STEP_INFO = {
  1: "Claude récupère le contenu du site actuel.",
  2: "Tu décris le site voulu.",
  3: "Claude crée le site animé.",
  4: "Les images et vidéos qui manquent : générées ou importées.",
  5: "Tu relis le site complet, section par section.",
  6: "Claude relit le design pour qu'il ne fasse pas « site généré par IA ».",
  7: "Mesures (vitesse, accessibilité, référencement, liens) et points à corriger avant de publier.",
  8: "Facultatif, quand le client est convaincu : référencement Google (SEO) et visibilité dans les réponses des IA (GEO).",
  9: "Adresse de travail, lien pour le client, puis mise en ligne.",
};

function el(tag, attrs, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === "href" && !/^https?:\/\//i.test(String(v))) continue; // links from data: http(s) only (no javascript:)
    if (k === "on") for (const [e, f] of Object.entries(v)) n.addEventListener(e, f);
    else if (k === "class") n.className = v;
    else if (k === "style") n.style.cssText = v;
    else if (k in n && typeof v !== "string") n[k] = v;
    else n.setAttribute(k, v === true ? "" : v);
  }
  for (const c of kids.flat(3)) if (c != null && c !== false) n.append(c);
  return n;
}
const fmtDate = (t) => (t ? new Date(t * 1000).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" }) : "");
const fmtDT = (t) => (t ? new Date(t * 1000).toLocaleString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "");
const fmtDay = (d) => { if (!d) return ""; const t = Date.parse(d); return isNaN(t) ? String(d) : new Date(t).toLocaleDateString("fr-FR", { day: "numeric", month: "long" }); };
function left(t) {
  const s = t - Date.now() / 1000;
  if (s <= 0) return "expiré";
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
  return h >= 1 ? `encore ${h} h ${m} min` : `encore ${m} min`;
}

const fmtSize = (b) => (b == null ? "" : b >= 1e9 ? `${(b / 1e9).toFixed(1)} Go` : b >= 1e6 ? `${(b / 1e6).toFixed(1)} Mo` : `${Math.max(1, Math.round(b / 1e3))} ko`);
const guessType = (name) => {
  const e = (name.split(".").pop() || "").toLowerCase();
  if (["mp4", "webm", "mov", "m4v", "mkv", "avi"].includes(e)) return "video";
  if (["jpg", "jpeg", "png", "webp", "gif", "svg", "avif"].includes(e)) return "image";
  if (["blend", "glb", "gltf", "fbx", "obj", "usdz"].includes(e)) return "3d";
  if (["json", "lottie", "riv"].includes(e)) return "animation";
  return "autre";
};
const IMPORT_PROMPT = "J'ai importé des fichiers faits hors Harness (propositions source=import, integre=false, champ fichier ; ma consigne est dans demande) : intègre chacun au build à son emplacement (usage) en suivant le protocole « Fichiers importés » de l'étape 4 du CLAUDE.md, passe integre à true.";

function prompts(p, n, extra) {
  const head = `Générateur de site web — étape ${n} pour ${p.client} (${p.type === "refonte" ? "refonte" : "création"}). Suis à la lettre le protocole « Étape ${n} » du CLAUDE.md de ce topic, écris le fichier generateur/ de l'étape et préviens-moi quand c'est prêt sur la page.`;
  const by = {
    1: `${head}\nRécupère depuis ${p.url_actuelle || "les fichiers d'attachments/ (pas de site actuel)"} : logo, charte (couleurs, polices), arborescence, photos, vidéos, textes clés, coordonnées et secteur.`,
    2: `${head}\nPropose des pistes de cadrage (champ suggestions) à partir de la récupération, sans modifier ce que j'ai rempli.`,
    3: `${head}\nLance le build scroll-craft à partir de la récupération (sans les éléments exclus) et du cadrage validé.`,
    4: `${head}\nVérifie s'il manque des visuels (images, vidéos, animations). Si oui : pour chaque visuel, choisis le meilleur outil PARMI LES OUTILS AUTORISÉS de generateur/4-visuels.json (outils_autorises, consigne_outils ; catalogue et usage : <workspace>/extensions/generateur-site/data/outils.json), privilégie les outils gratuits quand le rendu est équivalent, donne le solde de chaque outil payant et le coût estimé de chaque visuel, et propose SANS rien générer.`,
    5: `${head}\nFais les captures ordinateur (1440) et mobile (390) de chaque section du build.`,
    6: `${head}\nUtilise le skill impeccable (critique + audit) sur le build ${p.build_dir || ""}/site : relève tout ce qui fait « AI slop » ou générique (polices et dégradés par défaut, mises en page interchangeables, cartes et icônes en série, textes creux, animations gratuites, photos mal intégrées) et les défauts de finition (typographie, rythme, contrastes, téléphone, accessibilité, vitesse), en respectant le cadrage et la charte du client. Écris les points dans generateur/6-finitions.json avec captures « avant », SANS rien modifier dans le site.`,
    7: `${head}\nMesure le site ${p.build_dir || ""}/site (vitesse, accessibilité, référencement, poids, liens, contact, mentions légales), renseigne les mesures et liste 5 à 15 points concrets à corriger. Ne modifie pas le site.`,
    8: `${head}\nAudite le site ${p.build_dir || ""}/site pour le référencement (SEO) et la visibilité dans les moteurs IA (GEO) : renseigne les mesures et liste 5 à 15 points concrets. Ne modifie pas le site.`,
    9: `${head}`,
  };
  return by[n] + (extra ? `\n${extra}` : "");
}

export function mount(root, ctx) {
  const icon = (n) => (ctx.icon ? ctx.icon(n) : null);
  const S = { view: "liste", filtre: "tous", projets: [], p: null, step: 1 };
  const page = el("div", { class: "ui-page gsw" });
  root.replaceChildren(el("style", {}, CSS), page);

  // Message au centre de l'écran : apparition, 2 s visible, disparition (les erreurs restent 4 s)
  const TOAST_COLORS = { "ui-success": "var(--success,#3fb37f)", "ui-warning": "var(--warning,#f0b429)", "ui-error": "var(--destructive,#e5484d)", "ui-info": "var(--primary,#7c5cff)" };
  const TOAST_ICONS = { "ui-success": "check", "ui-warning": "info", "ui-error": "x", "ui-info": "info" };
  const toast = (msg, kind = "ui-info") => {
    document.querySelectorAll(".gsw-toast").forEach((t) => t.remove());
    const color = TOAST_COLORS[kind] || TOAST_COLORS["ui-info"];
    const ic = icon(TOAST_ICONS[kind] || "info");
    const c = el("div", { class: "gsw-toast", role: "status", "aria-live": "polite", style: `--tc:${color}` },
      ic ? el("span", { class: "ti" }, ic) : null, el("span", {}, msg));
    document.body.append(c);
    requestAnimationFrame(() => c.classList.add("in"));
    const stay = kind === "ui-error" ? 4000 : 2000;
    setTimeout(() => { c.classList.remove("in"); c.classList.add("out"); setTimeout(() => c.remove(), 300); }, stay);
  };
  const fail = (e) => toast(`Erreur : ${e && e.message ? e.message : e}`, "ui-error");
  const copy = (t, msg = "Copié") => navigator.clipboard.writeText(t).then(() => toast(msg, "ui-success"), () => toast(t));

  // ---------- enregistrement automatique ----------
  const AUTO = new Map();          // n -> {fn, timer}
  let saveInd = null;             // indicateur « Enregistré à … » dans l'en-tête de l'étape
  const setInd = (t) => { if (saveInd) saveInd.textContent = t; };
  async function quiet(n, body) {
    setInd("Enregistrement…");
    try {
      S.p = await ctx.api(`projets/${S.p.slug}/etape/${n}`, { method: "PUT", body });
      setInd(`Enregistré à ${new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}`);
    } catch (e) { setInd("Non enregistré"); fail(e); }
  }
  const autosave = (n, fn, delay = 700) => {
    const cur = AUTO.get(n);
    if (cur) clearTimeout(cur.timer);
    setInd("Modifié…");
    const item = { fn, timer: setTimeout(() => { AUTO.delete(n); quiet(n, fn()); }, delay) };
    AUTO.set(n, item);
  };
  async function flush() {
    const jobs = [...AUTO.entries()];
    AUTO.clear();
    for (const [n, { fn, timer }] of jobs) { clearTimeout(timer); await quiet(n, fn()); }
  }
  // enregistre puis réaffiche (actions par clic) ; next = passer à l'étape suivante
  async function save(n, body, msg, next) {
    await flush();
    try {
      S.p = await ctx.api(`projets/${S.p.slug}/etape/${n}`, { method: "PUT", body });
      if (msg) toast(msg, "ui-success");
      if (next && n < NSTEPS) S.step = n + 1;
      renderProject();
      if (next) window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) { fail(e); }
  }
  const goStep = async (n) => { await flush(); S.step = Math.max(1, Math.min(n, NSTEPS)); renderProject(); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const goNext = (n) => goStep(n + 1);

  const launch = async (p, n, extra) => {
    await flush();
    const prompt = prompts(p, n, extra);
    try {
      const r = await ctx.api(`projets/${p.slug}/lancer`, { method: "POST", body: { etape: n, prompt } });
      if (r && r.mode === "started" && r.agent) {
        toast(`${(p.agent || {}).prenom || "L'agent"} s'en occupe`, "ui-success");
        return ctx.navigate(r.url || `/sessions?path=${encodeURIComponent(r.path)}`);
      }
      if (r && r.mode === "started" && r.session) {
        toast("Claude s'en occupe", "ui-success");
        return ctx.navigate(`/sessions?path=${encodeURIComponent(r.path)}&session=${encodeURIComponent(r.session)}`);
      }
    } catch (e) { return fail(e); }
    ctx.navigate(`/sessions?path=${encodeURIComponent(p.topic)}&new=1&prompt=${encodeURIComponent(prompt)}`);
  };

  function lightbox(p, path, data) {
    const ov = el("div", { class: "overlay lightbox", on: { click: () => ov.remove() } }, el("img", { src: data || "" }));
    page.append(ov);
    ctx.api(`projets/${p.slug}/media?path=${encodeURIComponent(path)}&w=1600`).then((r) => { if (r.data) ov.querySelector("img").src = r.data; }).catch(() => {});
  }

  // ---------- petits composants ----------
  const btn = (label, fn, opts = {}) => el("button", { class: `ui-btn ${opts.kind || ""}`, type: "button", title: opts.title, disabled: opts.disabled, on: { click: fn } }, opts.icon ? icon(opts.icon) : null, label);
  const linkBtn = (label, fn, ic) => btn(label, fn, { kind: "ui-ghost ui-sm", icon: ic });
  const tip = (text) => el("span", { class: "tip", title: text, tabindex: "0" }, icon("info"));
  // Bandeau « À faire maintenant » : une phrase, un bouton principal, des liens discrets
  const todo = ({ text, sub, primary, links = [], tone = "" }) => el("div", { class: `todo ${tone}` },
    el("div", { class: "ui-stack", style: "gap:2px;flex:1;min-width:220px" },
      el("span", { class: "k" }, tone === "ok" ? "C'est fait" : tone === "wait" ? "En attente" : "À faire maintenant"),
      el("b", {}, text), sub ? el("span", { class: "ui-small ui-muted" }, sub) : null),
    el("div", { class: "acts" }, links.filter(Boolean), primary || null));
  const fold = (title, open, ...kids) => el("details", { class: "fold", open }, el("summary", {}, el("span", { class: "chev" }, "›"), title), el("div", { class: "fbody" }, kids));

  // ---------------- Mes projets ----------------
  async function loadList() {
    try { S.projets = (await ctx.api("projets")).projets; } catch (e) { fail(e); }
    if (S.view === "liste") renderList();
  }

  function card(p) {
    return el("button", { class: "pcard", type: "button", on: { click: () => openProject(p.slug) } },
      el("div", { class: "thumb" },
        p.apercu_data ? el("img", { src: p.apercu_data, alt: "" }) : el("span", { class: "initial" }, (p.client || "?")[0].toUpperCase()),
        p.en_ligne ? el("span", { class: "ui-badge ui-success live" }, "En ligne")
          : el("span", { class: `ui-badge ${p.etape_courante > NSTEPS ? "ui-primary" : "ui-warning"} live` }, p.etape_courante > NSTEPS ? "Terminé" : "En cours")),
      el("div", { class: "pbody" },
        el("b", {}, p.client),
        el("div", { class: "dots", title: p.etapes.map((e) => `${e.n}. ${e.titre} : ${STATUT[e.statut][0]}`).join("\n") },
          p.etapes.map((e) => el("span", { class: `dot ${e.statut}` }))),
        el("span", { class: "ui-small ui-muted" },
          p.etape_courante > NSTEPS ? "Terminé" : `Étape ${p.etape_courante} · ${p.etapes[p.etape_courante - 1].titre}`)));
  }

  function renderList() {
    const f = S.filtre;
    const list = S.projets.filter((p) => f === "tous" || (f === "ligne" ? p.en_ligne : !p.en_ligne));
    const filt = (k, label) => el("button", { class: `ui-btn ui-sm ${S.filtre === k ? "" : "ui-ghost"}`, type: "button", on: { click: () => { S.filtre = k; renderList(); } } }, label);
    page.replaceChildren(
      el("section", { class: "head" },
        el("div", { class: "grow" }, el("h1", { class: "ui-h1" }, "Générateur de site web"),
          el("p", { class: "ui-muted" }, "Crée ou refais un site, étape par étape.")),
        S.projets.length > 3 ? el("div", { class: "filters" }, filt("tous", `Tous (${S.projets.length})`), filt("cours", "En cours"), filt("ligne", "En ligne")) : null),
      el("div", { class: "grid" },
        el("button", { class: "plus", type: "button", on: { click: newDialog } },
          el("span", { class: "big" }, icon("plus")), el("b", {}, "Nouveau site")),
        list.map(card)));
  }

  function newDialog() {
    const url = el("label", { class: "ui-field" }, el("span", { class: "ui-label" }, "Adresse du site actuel"), el("input", { class: "ui-input", name: "url", placeholder: "https://…" }));
    const type = el("select", { class: "ui-select", name: "type", on: { change: () => { url.style.display = type.value === "refonte" ? "" : "none"; } } },
      el("option", { value: "refonte" }, "Refaire un site existant"), el("option", { value: "creation" }, "Créer un site (pas de site actuel)"));
    const form = el("form", { class: "ui-card modal ui-stack" },
      el("b", { style: "font-size:17px" }, "Nouveau site"),
      el("label", { class: "ui-field" }, el("span", { class: "ui-label" }, "Nom du client"), el("input", { class: "ui-input", name: "client", required: true, placeholder: "Ex. La Cosa Nostra" })),
      el("label", { class: "ui-field" }, el("span", { class: "ui-label" }, "Type"), type),
      url,
      el("label", { class: "ui-field" }, el("span", { class: "ui-label" }, "Secteur (facultatif)"), el("input", { class: "ui-input", name: "secteur", placeholder: "Restaurant, villa, spa…" })),
      el("label", { class: "ui-field" }, el("span", { class: "ui-label" }, "Prénom de l'agent (facultatif)"),
        el("input", { class: "ui-input", name: "prenom", placeholder: "Choisi automatiquement si vide" }),
        el("span", { class: "ui-small ui-muted" }, "Un agent « Prénom - Dev Nom du site » mène toutes les étapes de ce site.")),
      el("div", { class: "ui-row", style: "justify-content:flex-end" },
        el("button", { class: "ui-btn ui-ghost", type: "button", on: { click: () => ov.remove() } }, "Annuler"),
        el("button", { class: "ui-btn", type: "submit" }, "Créer")));
    const ov = el("div", { class: "overlay", on: { click: (e) => { if (e.target === ov) ov.remove(); } } }, form);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const body = { client: form.client.value, type: form.type.value, url: form.url.value, secteur: form.secteur.value, prenom: form.prenom.value };
      try {
        const p = await ctx.api("projets", { method: "POST", body });
        ov.remove();
        if (p.agent_erreur) toast(`Agent non créé : ${p.agent_erreur}`, "ui-warning");
        openProject(p.slug, 1);
      } catch (err) { fail(err); }
    });
    page.append(ov);
    form.client.focus();
  }

  // ---------------- Fiche projet ----------------
  async function openProject(slug, step) {
    S.view = "projet";
    page.replaceChildren(el("div", { class: "ui-skeleton", style: "height:240px" }));
    try {
      S.p = await ctx.api(`projets/${slug}`);
      S.step = step || Math.min(S.p.etape_courante, NSTEPS);
      renderProject();
    } catch (e) { fail(e); backToList(); }
  }
  async function reload() {
    if (!S.p) return;
    await flush();
    try { S.p = await ctx.api(`projets/${S.p.slug}`); renderProject(); } catch (e) { fail(e); }
  }
  async function backToList() { await flush(); S.view = "liste"; S.p = null; renderList(); loadList(); }

  function renderProject() {
    const p = S.p;
    const d = p.donnees || {};
    const panels = { 1: panel1, 2: panel2, 3: panel3, 4: panelVisuels, 5: panelCaptures, 6: panel6, 7: panel7, 8: panel8, 9: panel9 };
    const e = p.etapes[S.step - 1];
    saveInd = el("span", { class: "saved" });
    const menu = el("details", { class: "menu" }, el("summary", { title: "Plus" }, "⋯"),
      el("div", { class: "mlist" },
        el("button", { type: "button", on: { click: () => { menu.open = false; reload(); } } }, "Rafraîchir"),
        el("button", { type: "button", on: { click: () => ctx.navigate(p.agent ? p.agent.url : `/sessions?path=${encodeURIComponent(p.topic)}`) } }, p.agent ? "Conversation de l'agent" : "Conversations avec Claude"),
        p.url_actuelle ? el("a", { href: p.url_actuelle, target: "_blank", rel: "noopener" }, "Ouvrir le site actuel") : null));
    page.replaceChildren(
      el("div", { class: "ui-row" },
        el("button", { class: "ui-btn ui-ghost ui-sm", type: "button", on: { click: backToList } }, "← Mes projets"),
        el("span", { class: "ui-spacer" }), menu),
      el("section", { class: "phead" },
        p.apercu_data ? el("div", { class: "mini" }, el("img", { src: p.apercu_data, alt: "" })) : null,
        el("div", { class: "ui-stack", style: "gap:4px;flex:1;min-width:200px" },
          el("h1", { class: "ui-h1" }, p.client),
          el("span", { class: "ui-muted ui-small" }, [p.type === "refonte" ? "Refonte" : "Création", p.secteur].filter(Boolean).join(" · "))),
        el("div", { class: "ui-row", style: "gap:8px;flex-wrap:wrap" },
          p.url_travail
            ? el("a", { class: "ui-btn ui-secondary ui-sm", href: p.url_travail, target: "_blank", rel: "noopener" }, "Site en construction ↗")
            : btn("Site en construction", () => goStep(9), { kind: "ui-ghost ui-sm", title: "Pas encore d'adresse de travail : à publier à l'étape 9" }),
          p.url_actuelle ? el("a", { class: "ui-btn ui-outline ui-sm", href: p.url_actuelle, target: "_blank", rel: "noopener" }, "Site historique ↗") : null,
          p.agent ? btn(p.agent.nom, () => ctx.navigate(p.agent.url), { kind: "ui-ghost ui-sm", icon: "sparkles", title: "Ouvrir la conversation de l'agent de ce site" })
            : p.importe ? null : btn("Créer l'agent du site", async () => {
              try { S.p = await ctx.api(`projets/${p.slug}/agent`, { method: "POST", body: {} }); toast("Agent créé", "ui-success"); renderProject(); } catch (e) { fail(e); }
            }, { kind: "ui-secondary ui-sm", icon: "sparkles", title: "Un agent « Prénom - Dev Nom du site » mènera les étapes de ce site" }))),
      el("nav", { class: "stepper" }, p.etapes.map((s) => {
        const done = s.statut === "fait" || s.statut === "passe";
        return el("button", { class: `step ${s.n === S.step ? "on" : ""} ${done ? "done" : ""}`, type: "button", title: STATUT[s.statut][0], on: { click: () => goStep(s.n) } },
          el("span", { class: "num" }, done ? icon("check") : String(s.n)), el("b", {}, s.titre));
      })),
      el("section", { class: "ui-card panel" },
        el("div", { class: "phd" }, el("div", {}, el("b", { class: "pt" }, e.titre), el("span", { class: "ui-muted ui-small" }, STEP_INFO[S.step])), el("span", { class: "ui-spacer" }), saveInd),
        panels[S.step](p, d[String(S.step)] || {}, d)));
  }

  const launchBtn = (p, n, label, extra, kind = "") => btn(label, () => launch(p, n, extra), { kind, icon: "sparkles" });
  const nextBtn = (n, label = "Étape suivante →") => btn(label, () => goNext(n));

  // 1. Récupération
  function panel1(p, r) {
    if (!r.statut) return el("div", { class: "panel" }, todo({ text: p.url_actuelle ? "Lance la récupération du site actuel" : "Lance la récupération à partir des fichiers du client",
      sub: p.url_actuelle || "Envoie d'abord logo, photos et textes dans la conversation du client.", primary: launchBtn(p, 1, "Lancer la récupération") }));
    if (r.statut !== "termine") return el("div", { class: "panel" }, todo({ tone: "wait", text: "Claude récupère le site…", sub: "Reviens ici quand il a terminé.", primary: btn("Rafraîchir", reload, { kind: "ui-secondary" }) }));
    const exclus = new Set((r.choix && r.choix.exclus) || []);
    const el_ = r.elements || {};
    const co = el_.coordonnees || {};
    const flat = (items, out = []) => { (items || []).forEach((i) => { if (i.titre) out.push(i.titre); flat(i.enfants, out); }); return out; };
    const medias = r.medias || [];
    const head = r.valide
      ? todo({ tone: "ok", text: "Récupération validée", primary: nextBtn(1), links: [launchBtn(p, 1, "Relancer", "Relance : complète ou corrige l'existant.", "ui-ghost ui-sm")] })
      : todo({ text: "Vérifie ce que Claude a trouvé", sub: medias.length ? "Décoche les photos à ne pas reprendre." : null,
          primary: btn("Valider →", () => save(1, { exclus: [...exclus], valide: true }, "Récupération validée", true), { icon: "check" }),
          links: [launchBtn(p, 1, "Relancer", "Relance : complète ou corrige l'existant.", "ui-ghost ui-sm")] });
    const pages = flat(r.arborescence);
    return el("div", { class: "panel" }, head,
      el("div", { class: "kv big" },
        el("span", {}, "Logo"), r.logo_data ? el("img", { src: r.logo_data, class: "logo" }) : el("span", { class: "ui-muted" }, "non trouvé"),
        el("span", {}, "Couleurs"), (r.couleurs || []).length ? el("div", { class: "swatches" }, r.couleurs.map((c) => el("i", { class: "swi", style: `background:${c.hex}`, title: `${c.hex}${c.usage ? " · " + c.usage : ""}` }))) : el("span", { class: "ui-muted" }, "—"),
        el("span", {}, "Polices"), el("span", {}, (r.polices || []).join(", ") || "—"),
        el("span", {}, "Secteur"), el("span", {}, r.secteur || p.secteur || "—"),
        el("span", {}, "Slogan"), el("span", {}, el_.slogan || "—"),
        el("span", {}, "Contact"), el("span", {}, [co.tel, co.email, co.adresse].filter(Boolean).join(" · ") || "—"),
        el("span", {}, "Pages"), pages.length ? el("div", { class: "chips" }, pages.map((t) => el("span", { class: "chip static" }, t))) : el("span", { class: "ui-muted" }, "—")),
      (r.manques || []).length ? el("div", { class: "ui-callout ui-warning ui-small" }, el("b", {}, "Pas trouvé : "), r.manques.join(" · ")) : null,
      medias.length ? el("div", { class: "ui-stack" },
        el("h3", { class: "ui-h3" }, `Photos et vidéos (${medias.length - exclus.size} sur ${medias.length} gardées)`),
        el("div", { class: "gallery" }, medias.map((m) => {
          const box = el("input", { type: "checkbox", class: "ui-check", checked: !exclus.has(m.path) });
          const item = el("div", { class: `gitem ${exclus.has(m.path) ? "off" : ""}` },
            el("div", { class: "im", on: { click: () => m.data && lightbox(p, m.path, m.data) } }, m.data ? el("img", { src: m.data, loading: "lazy" }) : icon(m.type === "video" ? "video" : "image")),
            el("label", { class: "cap" }, box, el("span", {}, m.legende || m.path.split("/").pop())));
          box.addEventListener("change", () => { box.checked ? exclus.delete(m.path) : exclus.add(m.path); item.classList.toggle("off", !box.checked); autosave(1, () => ({ exclus: [...exclus] }), 300); });
          return item;
        }))) : null);
  }

  // 2. Cadrage
  function panel2(p, c, all) {
    const r = all["1"] || {};
    const pagesDispo = [...new Set([...(r.arborescence || []).map((i) => i.titre), ...(c.pages || [])].filter(Boolean))];
    const pages = new Set(c.pages || []);
    const atm = new Set(c.atmosphere || []);
    let form;
    const co = (r.elements || {}).coordonnees || {};
    const contacts = new Set(c.contacts || [co.tel && "Téléphone cliquable", co.email && "E-mail", co.adresse && "Plan d'accès"].filter(Boolean));
    const legal = new Set(c.legal || []);
    const langues = new Set(c.langues || ["Français"]);
    const one = { action: c.action_principale || "", ton: c.ton || "" };
    const collect = () => ({ cible: form.cible.value, action_principale: one.action, contacts: [...contacts], legal: [...legal], langues: [...langues], ton: one.ton, idees: form.idees.value, attendus: form.attendus.value, objectifs: form.objectifs.value, references: form.references.value, notes: form.notes.value, atmosphere: [...atm], pages: [...pages] });
    const mark = () => autosave(2, collect);
    const ta = (name, label, ph) => el("label", { class: "ui-field" }, el("span", { class: "ui-label" }, label), el("textarea", { class: "ui-textarea", name, placeholder: ph, on: { input: mark } }, c[name] || ""));
    const chips = (set, options, box) => {
      box.replaceChildren(...options.map((o) => el("button", { type: "button", class: `chip ${set.has(o) ? "on" : ""}`, on: { click: (e) => { set.has(o) ? set.delete(o) : set.add(o); e.currentTarget.classList.toggle("on"); mark(); } } }, o)));
      return box;
    };
    const atmOpts = [...new Set([...ATMOS, ...atm])];
    const atmBox = chips(atm, atmOpts, el("div", { class: "chips" }));
    const pageBox = chips(pages, pagesDispo, el("div", { class: "chips" }));
    const single = (key, options, box) => {
      const draw = () => box.replaceChildren(...options.map((o) => el("button", { type: "button", class: `chip ${one[key] === o ? "on" : ""}`, on: { click: () => { one[key] = one[key] === o ? "" : o; draw(); mark(); } } }, o)));
      draw(); return box;
    };
    const actBox = single("action", ACTIONS, el("div", { class: "chips" }));
    const tonBox = single("ton", TONS, el("div", { class: "chips" }));
    const contactBox = chips(contacts, CONTACTS, el("div", { class: "chips" }));
    const legalBox = chips(legal, LEGAL, el("div", { class: "chips" }));
    const langBox = chips(langues, LANGUES, el("div", { class: "chips" }));
    const adder = (set, opts, box, ph) => {
      const i = el("input", { class: "ui-input", placeholder: ph, style: "max-width:240px" });
      i.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); const v = i.value.trim(); if (v) { set.add(v); if (!opts.includes(v)) opts.push(v); chips(set, opts, box); i.value = ""; mark(); } } });
      return i;
    };
    const convFilled = (c.legal || []).length || c.ton || (c.langues || []).length > 1;
    const extraFilled = ["attendus", "objectifs", "references", "notes"].some((k) => (c[k] || "").trim());
    form = el("form", { class: "panel", on: { submit: (e) => e.preventDefault() } },
      (c.suggestions || []).length ? el("div", { class: "ui-callout ui-info ui-small" }, el("b", {}, "Pistes de Claude"), el("ul", {}, c.suggestions.map((s) => el("li", {}, s)))) : null,
      ta("idees", "Ce que le site doit raconter", "Le concept, l'histoire, ce qui rend le client unique…"),
      el("div", { class: "ui-field" }, el("span", { class: "ui-label" }, "Atmosphère"), atmBox, adder(atm, atmOpts, atmBox, "Autre mot + Entrée")),
      el("div", { class: "ui-field" }, el("span", { class: "ui-label" }, "Pages du site"), pageBox, adder(pages, pagesDispo, pageBox, "Autre page + Entrée")),
      ta("cible", "À qui s'adresse le site ?", "Ex. touristes et résidents de la côte Ouest, couples, sportifs…"),
      el("div", { class: "ui-field" }, el("span", { class: "ui-label" }, "Que doit faire le visiteur ? (action principale)"), actBox),
      el("div", { class: "ui-field" }, el("span", { class: "ui-label" }, "Moyens de contact à proposer"), contactBox),
      fold("Contenus : pages légales, langues, ton", convFilled,
        el("div", { class: "ui-field" }, el("span", { class: "ui-label" }, "Pages légales à prévoir"), legalBox,
          el("span", { class: "ui-small ui-muted" }, "Claude prépare les pages avec les informations du client ; ce qui manque est signalé « à compléter », jamais inventé.")),
        el("div", { class: "ui-field" }, el("span", { class: "ui-label" }, "Langues du site"), langBox),
        el("div", { class: "ui-field" }, el("span", { class: "ui-label" }, "Façon de s'adresser au visiteur"), tonBox)),
      fold("Plus de détails (facultatif)", extraFilled,
        el("div", { class: "two" }, ta("attendus", "Attentes du client", "Réservations, appels, image de marque…"), ta("objectifs", "Objectifs", "Ex. plus de réservations en ligne")),
        el("div", { class: "two" }, ta("references", "Inspirations", "Sites ou ambiances à suivre"), ta("notes", "Notes", "Contraintes, délais…"))));
    const head = c.valide
      ? todo({ tone: "ok", text: "Cadrage validé", sub: "Tes modifications restent enregistrées.", primary: nextBtn(2) })
      : todo({ text: "Décris le site voulu", sub: "Idées, pages, cible et action principale suffisent.", primary: btn("Valider →", () => save(2, { ...collect(), valide: true }, "Cadrage validé", true), { icon: "check" }),
          links: [launchBtn(p, 2, "Pistes de Claude", null, "ui-ghost ui-sm")] });
    return el("div", { class: "panel" }, head, form);
  }

  // 3. Création du site
  S.auto3 = S.auto3 || {};
  // miniatures des images de référence collées dans une demande
  function refThumbs(p, x) {
    if (!(x.images || []).length) return null;
    const row = el("div", { class: "ui-row", style: "gap:6px;flex-wrap:wrap" });
    x.images.forEach((f) => { const im = el("img", { style: "height:64px;border-radius:6px;cursor:zoom-in", on: { click: () => lightbox(p, f, im.src) } });
      ctx.api(`projets/${p.slug}/media?path=${encodeURIComponent(f)}&w=400`).then((r) => { if (r.data) im.src = r.data; }).catch(() => {}); row.append(im); });
    return row;
  }
  async function autoLaunch3(p) {
    try {
      const r = await ctx.api(`projets/${p.slug}/lancer`, { method: "POST", body: { etape: 3, auto: true, prompt: prompts(p, 3) } });
      if (r && r.mode === "started" && r.agent) { toast("Création du site lancée (Opus)", "ui-success"); return ctx.navigate(r.url || `/sessions?path=${encodeURIComponent(r.path)}`); }
      if (r && r.mode === "started" && r.session) { toast("Création du site lancée (Opus)", "ui-success"); return ctx.navigate(`/sessions?path=${encodeURIComponent(r.path)}&session=${encodeURIComponent(r.session)}`); }
    } catch (e) { fail(e); }
    S.auto3[p.slug] = 2; // échec ou déjà lancé : le bouton manuel reste disponible
  }
  function panel3(p, b, all) {
    const okCadrage = (all["2"] || {}).valide;
    const vs = b.versions || [];
    const last = vs[vs.length - 1];
    let head;
    if (!okCadrage) head = todo({ text: "Valide d'abord le cadrage", primary: btn("Aller au cadrage", () => goStep(2), { kind: "ui-secondary" }) });
    else if (!b.statut && !S.auto3[p.slug]) { S.auto3[p.slug] = 1; head = todo({ tone: "wait", text: "Création du site en cours de lancement…", sub: "Claude Opus démarre dans une session." }); autoLaunch3(p); }
    else if (!b.statut) head = todo({ text: "Lance la création du site", sub: "Claude construit le site animé à partir de la récupération et du cadrage.", primary: launchBtn(p, 3, "Créer le site") });
    else if (b.statut === "en_cours") head = todo({ tone: "wait", text: "Claude crée le site…", sub: "Reviens ici quand il a terminé.", primary: btn("Rafraîchir", reload, { kind: "ui-secondary" }) });
    else if (b.statut === "erreur") head = todo({ text: "La création a échoué", sub: b.erreur, primary: launchBtn(p, 3, "Relancer") });
    else head = todo({ tone: "ok", text: last ? `Site créé : version ${last.v}${last.date ? " du " + fmtDay(last.date) : ""}` : "Site créé", sub: "Tu le relis à l'étape suivante, section par section.",
      primary: nextBtn(3, "Ajouter les visuels →"), links: [launchBtn(p, 3, "Recréer", null, "ui-ghost ui-sm")] });
    return el("div", { class: "panel" }, head,
      vs.length > 1 ? fold(`Historique (${vs.length} versions)`, false,
        el("ul", { class: "hist" }, [...vs].reverse().map((v) => el("li", {}, el("b", {}, `v${v.v}`), ` · ${fmtDay(v.date)}${v.notes ? " · " + v.notes : ""}`)))) : null);
  }

  // 4. Visuels IA (multi-outils)
  function panelVisuels(p, v) {
    const wrap = el("div", { class: "panel" }, el("div", { class: "ui-skeleton", style: "height:120px" }));
    const draw = (cat) => wrap.replaceChildren(...panelVisuelsBody(p, v, cat).filter(Boolean));
    if (S.outils) draw(S.outils);
    else ctx.api("outils").then((r) => { S.outils = r.outils || []; draw(S.outils); }).catch((e) => { fail(e); draw([]); });
    return wrap;
  }

  function panelVisuelsBody(p, v, cat) {
    const byId = Object.fromEntries(cat.map((o) => [o.id, o]));
    const nom = (id) => (byId[id] ? byId[id].nom : id || "outil ?");
    // Par défaut tous les outils disponibles sont autorisés ; un outil ajouté plus tard au catalogue est coché d'office
    const dispo = cat.filter((o) => o.disponible).map((o) => o.id);
    const connus = new Set(v.outils_connus || (v.outils_autorises || []));
    const allowed = new Set(v.outils_autorises && v.outils_autorises.length ? v.outils_autorises : dispo);
    const nouveaux = dispo.filter((id) => !connus.has(id) && !allowed.has(id));
    nouveaux.forEach((id) => allowed.add(id));
    const needInit = !(v.outils_autorises && v.outils_autorises.length) || nouveaux.length || !v.outils_connus;
    const toolsBody = () => ({ outils_autorises: [...allowed], outils_connus: cat.map((o) => o.id), consigne_outils: consigne.value });
    const consigne = el("input", { class: "ui-input", placeholder: "Consigne pour Claude (facultatif, ex. vidéos du hero avec Higgsfield, le reste en gratuit)", value: v.consigne_outils || "", on: { input: () => autosave(4, toolsBody) } });

    // soldes : {outil: nombre} ou {outil: {solde, unite}}
    const soldesRaw = v.soldes || (v.solde != null ? { higgsfield: v.solde } : {});
    const soldes = Object.entries(soldesRaw).map(([id, val]) => val && typeof val === "object"
      ? [id, val.solde ?? val.valeur ?? "?", val.unite || (byId[id] || {}).unite || ""] : [id, val ?? "?", (byId[id] || {}).unite || ""]);
    const toolSum = el("span", { class: "ui-small ui-muted" });
    const updSum = () => { toolSum.textContent = [allowed.size ? `${allowed.size} outil${allowed.size > 1 ? "s" : ""} autorisé${allowed.size > 1 ? "s" : ""}` : "aucun outil choisi",
      ...soldes.map(([id, s, u]) => `${nom(id)} : ${s} ${u}`)].join(" · "); };
    updSum();
    const toolChips = el("div", { class: "tools" }, cat.map((o) => {
      const b = el("button", { type: "button", class: `tool ${allowed.has(o.id) ? "on" : ""} ${o.disponible ? "" : "off"}`, title: o.disponible ? o.comment || "" : o.raison || "indisponible",
        on: { click: () => { if (!o.disponible) return toast(o.raison || "Outil indisponible", "ui-warning"); allowed.has(o.id) ? allowed.delete(o.id) : allowed.add(o.id); b.classList.toggle("on"); updSum(); autosave(4, toolsBody, 300); } } },
        el("span", { class: "tick" }, icon("check")),
        el("b", {}, o.nom),
        el("span", { class: "ui-small" }, o.disponible ? (o.payant ? `payant (${o.unite})` : "gratuit") : o.raison));
      return b;
    }));
    const toolsFold = el("details", { class: "fold", open: !allowed.size },
      el("summary", {}, el("span", { class: "chev" }, "›"), "Outils que Claude peut utiliser", el("span", { class: "ui-spacer" }), toolSum),
      el("div", { class: "fbody" }, toolChips, consigne));

    // ---- ajout : décrire un visuel ou importer un fichier ----
    const demandForm = () => {
      const txt = el("textarea", { class: "ui-textarea", style: "min-height:80px", placeholder: "Ex. Pour la géode du début, une vidéo ultra réaliste qui, au défilement, fait entrer dans la géode." });
      const sec = el("input", { class: "ui-input", placeholder: "Où ? (ex. Hero)" });
      const typ = el("select", { class: "ui-select" }, [["video", "Vidéo"], ["image", "Image"], ["animation", "Animation"], ["animation-ui", "Animation UI (bibliothèques)"]].map(([v_, l]) => el("option", { value: v_ }, l)));
      const out = el("select", { class: "ui-select" });
      const fillOut = () => { // « Animation UI » : bibliothèques de composants ; les autres types ne les proposent pas
        const ui = typ.value === "animation-ui";
        out.replaceChildren(el("option", { value: "", selected: true, disabled: true }, "Outil…"),
          ...cat.filter((o) => o.disponible && (ui ? (o.types || []).includes("animation-ui") : !(o.types || []).every((t_) => t_ === "animation-ui"))).map((o) => el("option", { value: o.id }, o.nom)));
        txt.placeholder = ui ? "Ex. Un bouton avec effet de brillance, ou colle le lien d'un composant (magicui.design, ui.shadcn.com…)." : "Ex. Pour la géode du début, une vidéo ultra réaliste qui, au défilement, fait entrer dans la géode.";
      };
      typ.addEventListener("change", fillOut); fillOut();
      const refs = []; // images collées : { path, url }
      const shots = el("div", { class: "ui-row", style: "gap:8px;flex-wrap:wrap" });
      const drawShots = () => shots.replaceChildren(...refs.map((r_) => el("div", { class: "shot", style: "position:relative" },
        el("img", { src: r_.url, style: "height:72px;border-radius:6px;display:block" }),
        el("button", { type: "button", class: "ui-btn ui-ghost ui-sm", title: "Retirer", style: "position:absolute;top:0;right:0", on: { click: () => { refs.splice(refs.indexOf(r_), 1); drawShots(); } } }, "×"))));
      const b64 = (blob) => new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(",")[1] || ""); r.onerror = () => ko(r.error); r.readAsDataURL(blob); });
      const addImage = async (file) => {
        if (!file || !/^image\//.test(file.type)) return;
        if (file.size > 20 * 1024 ** 2) return toast("Image trop lourde (20 Mo max).", "ui-warning");
        const uid = Math.random().toString(36).slice(2, 12).padEnd(10, "0");
        const nom = file.name && file.name !== "image.png" ? file.name : `reference-${Date.now()}.${(file.type.split("/")[1] || "png").replace("jpeg", "jpg")}`;
        try {
          const r = await ctx.api(`projets/${p.slug}/import`, { method: "POST", body: { uid, nom, offset: 0, total: file.size, fin: true, data: await b64(file) } });
          refs.push({ path: r.fichier, url: URL.createObjectURL(file) });
          drawShots(); toast("Image ajoutée à la demande", "ui-success");
        } catch (e) { fail(e); }
      };
      const onPaste = (ev) => { const fs = [...(ev.clipboardData || {}).files || []].filter((f) => /^image\//.test(f.type)); if (fs.length) { ev.preventDefault(); fs.forEach(addImage); } };
      txt.addEventListener("paste", onPaste);
      txt.addEventListener("dragover", (ev) => ev.preventDefault());
      txt.addEventListener("drop", (ev) => { const fs = [...(ev.dataTransfer || {}).files || []].filter((f) => /^image\//.test(f.type)); if (fs.length) { ev.preventDefault(); fs.forEach(addImage); } });
      const pickImg = el("input", { type: "file", accept: "image/*", multiple: true, style: "display:none", on: { change: () => { [...pickImg.files].forEach(addImage); pickImg.value = ""; } } });
      const add = async () => {
        const texte = txt.value.trim();
        if (!texte) return toast("Décris d'abord ce que tu veux.", "ui-warning");
        if (!out.value) return toast("Choisis l'outil.", "ui-warning");
        allowed.add(out.value);
        await save(4, { ...toolsBody(), nouvelle_demande: { texte, type: typ.value, outil: out.value, section: sec.value, images: refs.map((r_) => r_.path) } }, "Visuel ajouté");
      };
      return el("div", { class: "ui-stack" }, txt, shots,
        el("div", { class: "ui-row", style: "gap:8px;flex-wrap:wrap" }, pickImg, el("span", { class: "ui-small ui-muted" }, "Colle une capture ici (Ctrl+V) pour montrer exactement l'endroit à modifier."),
          btn("Ajouter une image", () => pickImg.click(), { kind: "ui-ghost ui-sm", icon: "image" })),
        el("div", { class: "ui-row", style: "gap:8px;flex-wrap:wrap" }, typ, out, el("div", { style: "flex:1;min-width:160px" }, sec),
          btn("Ajouter", add, { icon: "plus" })));
    };
    const importForm = () => {
      let chosen = null;
      const CH = 3 * 1024 * 1024;
      const info = el("span", { class: "ui-small ui-muted" }, "");
      const bar = el("i"), prog = el("div", { class: "prog", style: "display:none" }, bar);
      const typ = el("select", { class: "ui-select" }, [["video", "Vidéo"], ["image", "Image"], ["3d", "3D (Blender, glb…)"], ["animation", "Animation (Lottie…)"], ["autre", "Autre"]].map(([v_, l]) => el("option", { value: v_ }, l)));
      const sec = el("input", { class: "ui-input", placeholder: "Où ? (ex. Hero)" });
      const cons = el("input", { class: "ui-input", placeholder: "Consigne (facultatif, ex. en fond, sans le son)" });
      const list = el("div", { class: "flist" });
      const pick = (f, b_) => { chosen = f; typ.value = guessType(f.nom); info.textContent = `${f.nom} (${fmtSize(f.taille)})`; list.querySelectorAll(".fitem").forEach((x) => x.classList.toggle("on", x === b_)); };
      const loadFiles = async () => {
        try {
          const r = await ctx.api(`projets/${p.slug}/fichiers`);
          S.blender = r.blender;
          const fs = r.fichiers || [];
          list.replaceChildren(...fs.map((f) => { const b_ = el("button", { type: "button", class: "fitem", title: f.path, on: { click: () => pick(f, b_) } },
            icon(guessType(f.nom) === "video" ? "video" : guessType(f.nom) === "image" ? "image" : "file"), el("span", { class: "grow" }, f.nom), el("span", { class: "ui-small ui-muted" }, `${fmtSize(f.taille)} · ${fmtDate(f.date)}`)); return b_; }));
          if (fs.length) list.prepend(el("span", { class: "ui-small ui-muted" }, "ou choisis un fichier déjà envoyé :"));
        } catch (e) { fail(e); }
      };
      const b64 = (blob) => new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(",")[1] || ""); r.onerror = () => ko(r.error); r.readAsDataURL(blob); });
      const upload = async (file) => {
        if (file.size > 2 * 1024 ** 3) return toast("Fichier trop gros (2 Go max) : envoie-le dans la conversation du client.", "ui-warning");
        const uid = Math.random().toString(36).slice(2, 12).padEnd(10, "0");
        prog.style.display = ""; bar.style.width = "0";
        try {
          let r = null;
          for (let off = 0; off < file.size || off === 0; off += CH) {
            const end = Math.min(off + CH, file.size);
            r = await ctx.api(`projets/${p.slug}/import`, { method: "POST", body: { uid, nom: file.name, offset: off, total: file.size, fin: end >= file.size, data: await b64(file.slice(off, end)) } });
            bar.style.width = `${Math.round((end / Math.max(file.size, 1)) * 100)}%`;
            info.textContent = `Envoi : ${fmtSize(end)} / ${fmtSize(file.size)}`;
            if (end >= file.size) break;
          }
          await loadFiles();
          const b_ = [...list.querySelectorAll(".fitem")].find((x) => x.title === r.fichier);
          pick({ path: r.fichier, nom: r.fichier.split("/").pop(), taille: r.taille }, b_);
        } catch (e) { fail(e); info.textContent = "Envoi interrompu."; }
        prog.style.display = "none";
      };
      const inp = el("input", { type: "file", style: "display:none", on: { change: () => { if (inp.files[0]) upload(inp.files[0]); inp.value = ""; } } });
      const add = async () => {
        if (!chosen) return toast("Choisis ou envoie d'abord un fichier.", "ui-warning");
        if (/\.blend$/i.test(chosen.nom) && S.blender === false && !confirm("Blender n'est pas installé sur le serveur : Claude ne pourra pas rendre ce fichier. Exporte-le plutôt en vidéo (.mp4) ou en .glb. L'ajouter quand même ?")) return;
        await save(4, { ...toolsBody(), importer: { fichier: chosen.path, type: typ.value, section: sec.value, consigne: cons.value } }, "Fichier ajouté : à intégrer");
      };
      loadFiles();
      return el("div", { class: "ui-stack" },
        el("div", { class: "ui-row", style: "gap:8px;flex-wrap:wrap" }, inp,
          btn("Choisir sur mon ordinateur", () => inp.click(), { kind: "ui-secondary", icon: "upload" }), info),
        prog, list,
        el("div", { class: "ui-row", style: "gap:8px;flex-wrap:wrap" }, typ, el("div", { style: "flex:1;min-width:140px" }, sec), el("div", { style: "flex:1.4;min-width:180px" }, cons),
          btn("Ajouter", add, { icon: "plus" })));
    };
    const addBox = el("div", { class: "ui-card ui-stack addbox", style: "display:none" });
    const openAdd = (mode) => {
      addBox.style.display = "";
      const tab = (k, lab) => el("button", { type: "button", class: `devtab ${mode === k ? "on" : ""}`, on: { click: () => openAdd(k) } }, lab);
      addBox.replaceChildren(
        el("div", { class: "ui-row" }, el("div", { class: "devtabs" }, tab("demande", "Décrire un visuel à générer"), tab("import", "Importer un fichier fait ailleurs")),
          el("span", { class: "ui-spacer" }), linkBtn("Fermer", () => { addBox.style.display = "none"; })),
        mode === "demande" ? demandForm() : importForm());
    };
    const addBtn = btn("Ajouter un visuel", () => openAdd("demande"), { kind: "ui-secondary", icon: "plus" });

    // ---- cartes ----
    const props = v.propositions || [];
    const dec = Object.fromEntries(props.map((x) => [x.id, x.statut]));
    const choix = Object.fromEntries(props.map((x) => [x.id, x.outil]));
    const allBody = () => ({ ...toolsBody(), decisions: dec, outils_choisis: choix });
    const isImp = (x) => x.source === "import";
    const reest = (x) => x.statut !== "genere" && (byId[choix[x.id]] || {}).payant !== false && (choix[x.id] !== x.outil || x.a_reestimer);
    const media = (x) => x.data ? el("img", { src: x.data, class: "vimg", on: { click: () => lightbox(p, x.fichier, x.data) } }) : null;
    const remove = (x) => linkBtn("Retirer", () => { if (confirm("Retirer ce visuel ?")) save(4, { ...allBody(), supprimer: x.id }, "Retiré"); }, "trash");
    const vcard = (x) => {
      if (isImp(x)) return el("div", { class: "ui-card vcard" }, media(x),
        el("div", { class: "ui-row" }, el("b", {}, x.usage || x.id), el("span", { class: "ui-spacer" }),
          el("span", { class: `ui-badge ${x.integre ? "ui-success" : "ui-warning"}` }, x.integre ? "Intégré" : "À intégrer")),
        el("span", { class: "ui-small ui-muted" }, `Fichier importé · ${x.fichier.split("/").pop()}${x.taille ? " · " + fmtSize(x.taille) : ""}`),
        x.demande ? el("blockquote", { class: "dq" }, x.demande) : null,
        el("div", { class: "ui-row" }, el("span", { class: "ui-spacer" }), remove(x)));
      const done = x.statut === "genere";
      const o = byId[choix[x.id]] || {};
      const st = done ? ["Prêt", "ui-success"] : reest(x) ? ["À estimer", "ui-warning"] : dec[x.id] === "accepte" ? ["Accepté", "ui-primary"] : dec[x.id] === "refuse" ? ["Refusé", "ui-outline"] : ["À décider", "ui-warning"];
      const decide = (val) => { dec[x.id] = dec[x.id] === val ? "propose" : val; save(4, allBody()); };
      const sel = el("select", { class: "ui-select ui-sm", disabled: done, on: { change: () => { choix[x.id] = sel.value; allowed.add(sel.value); save(4, allBody(), "Outil changé : à réestimer"); } } },
        cat.filter((t) => t.disponible || t.id === x.outil).map((t) => el("option", { value: t.id, selected: t.id === choix[x.id] }, t.nom)));
      const cost = o.payant === false ? (x.prompt ? "gratuit" : "gratuit · prompt écrit à la génération") : x.cout == null ? "coût à estimer" : `${x.cout} ${x.unite || o.unite || ""}`;
      return el("div", { class: `ui-card vcard ${dec[x.id] === "refuse" ? "dim" : ""}` }, media(x),
        el("div", { class: "ui-row" }, el("b", {}, x.usage || x.id), el("span", { class: "ui-spacer" }), el("span", { class: `ui-badge ${st[1]}` }, st[0])),
        x.demande ? el("blockquote", { class: "dq" }, x.demande) : x.pourquoi ? el("span", { class: "ui-small ui-muted" }, x.pourquoi) : null,
        refThumbs(p, x),
        el("div", { class: "ui-row", style: "gap:8px;flex-wrap:wrap" }, sel, el("span", { class: "ui-small ui-muted" }, `${x.type || ""} · ${cost}`)),
        x.prompt ? fold("Voir le prompt", false, el("div", { class: "prompt" }, x.prompt)) : null,
        done ? null : el("div", { class: "ui-row" },
          btn("Accepter", () => decide("accepte"), { kind: `ui-sm ${dec[x.id] === "accepte" ? "ui-success" : "ui-outline"}` }),
          btn("Refuser", () => decide("refuse"), { kind: `ui-sm ${dec[x.id] === "refuse" ? "ui-danger" : "ui-outline"}` }),
          el("span", { class: "ui-spacer" }), x.source === "user" ? remove(x) : null));
    };

    // ---- bandeau selon l'état ----
    const nReest = props.filter(reest).length;
    const nGen = props.filter((x) => !isImp(x) && dec[x.id] === "accepte" && x.statut !== "genere").length;
    const nInt = props.filter((x) => isImp(x) && !x.integre).length;
    const nUndec = props.filter((x) => !isImp(x) && x.statut === "propose" && !reest(x)).length;
    const analyse = async () => { if (!allowed.size) { toolsFold.open = true; return toast("Coche au moins un outil.", "ui-warning"); } await quiet(4, toolsBody()); launch(p, 4); };
    const skip = linkBtn("Pas besoin, passer →", () => save(4, { passe: true }, "Étape passée", true));
    const runAll = () => {
      const parts = [];
      if (nGen) parts.push("génère UNIQUEMENT les visuels au statut accepte, chacun avec SON outil (champ outil) et dans la limite de son coût estimé ; pour l'outil « manuel », donne-moi le prompt prêt à copier et attends mes fichiers dans attachments/");
      if (nInt) parts.push(IMPORT_PROMPT);
      launch(p, 4, `Mes choix sont enregistrés : ${parts.join(" ; puis ")}. Ensuite intègre tout au build.`);
    };
    let head;
    if (v.passe || v.besoin === false) head = todo({ tone: "ok", text: v.passe ? "Étape passée : pas de nouveau visuel" : `Aucun visuel nécessaire${v.raison ? " : " + v.raison : ""}`,
      primary: nextBtn(4, "Captures →"), links: [addBtn, linkBtn("Réanalyser", analyse), v.passe ? linkBtn("Annuler", () => save(4, { passe: false })) : null] });
    else if (v.besoin === undefined && !props.length) head = todo({ text: "Claude cherche les visuels qui manquent", sub: "Il propose, avec le coût. Rien n'est généré sans ton accord.",
      primary: btn("Analyser", analyse, { icon: "sparkles" }), links: [addBtn, skip] });
    else if (nReest) head = todo({ text: `${nReest} visuel${nReest > 1 ? "s" : ""} à faire estimer`, sub: "Claude rédige le prompt et calcule le coût.",
      primary: btn(`Faire estimer (${nReest})`, () => launch(p, 4, "Réestime les propositions marquées a_reestimer (outil changé par moi, ou demande source=user : rédige alors un prompt détaillé fidèle à sa demande pour l'outil choisi et choisis le modèle) ; respecte les outils autorisés ; ne génère rien."), { icon: "sparkles" }), links: [addBtn] });
    else if (nUndec) head = todo({ text: `Accepte ou refuse ${nUndec > 1 ? `les ${nUndec} propositions` : "la proposition"}`, sub: nGen || nInt ? `Déjà prêt à lancer : ${nGen + nInt}.` : null,
      primary: nGen || nInt ? btn(`Générer et intégrer (${nGen + nInt})`, runAll, { kind: "ui-secondary", icon: "sparkles" }) : null, links: [addBtn, skip] });
    else if (nGen || nInt) head = todo({ text: [nGen ? `${nGen} à générer` : "", nInt ? `${nInt} fichier${nInt > 1 ? "s" : ""} à intégrer` : ""].filter(Boolean).join(" et "),
      sub: "Claude les crée, les place dans le site et refait les captures.", primary: btn(`Lancer (${nGen + nInt})`, runAll, { icon: "sparkles" }), links: [addBtn] });
    else head = todo({ tone: "ok", text: "Visuels prêts", primary: btn("Valider →", () => { toast("Visuels validés", "ui-success"); goNext(4); }, { icon: "check" }), links: [addBtn] });

    // coût accepté (outils payants)
    const t = {};
    props.filter((x) => dec[x.id] === "accepte" && x.statut !== "genere").forEach((x) => {
      const o = byId[choix[x.id]] || {}; const u = x.unite || o.unite || "?";
      if (o.payant === false || u === "gratuit") return;
      t[choix[x.id]] = { u, v: ((t[choix[x.id]] || {}).v || 0) + (Number(x.cout) || 0) };
    });
    const costLine = Object.keys(t).length ? el("span", { class: "ui-small" }, "Coût des visuels acceptés : ", Object.entries(t).map(([id, { u, v: val }]) => `${nom(id)} ${val} ${u}`).join(" · ")) : null;

    if (needInit && dispo.length) autosave(4, toolsBody, 50);
    return [head, addBox, costLine, props.length ? el("div", { class: "vis" }, props.map(vcard)) : null, toolsFold];
  }

  // 5. Captures (après les visuels : le client valide le site complet)
  function panelCaptures(p, c) {
    const caps = c.captures || [];
    if (!caps.length) return el("div", { class: "panel" }, todo({ text: "Fais les captures du site", sub: "Ordinateur et téléphone, section par section.", primary: launchBtn(p, 5, "Faire les captures") }));
    const rem = { ...(c.remarques || {}) };
    const body = () => ({ remarques: rem, remarque_generale: gen.value });
    const gen = el("textarea", { class: "ui-textarea", placeholder: "Remarque générale (rythme, couleurs, textes…)", on: { input: () => { autosave(5, body); drawHead(); } } }, c.remarque_generale || "");
    const isMob = (x) => (x.largeur || 1440) < 800;
    const groups = { desk: caps.filter((x) => !isMob(x)), mob: caps.filter(isMob) };
    if (!S.capView || !groups[S.capView].length) S.capView = groups.desk.length ? "desk" : "mob";
    const nRem = (k) => groups[k].filter((x) => (rem[x.path] || "").trim()).length;
    const total = () => Object.values(rem).filter((v) => v && v.trim()).length + (gen.value.trim() ? 1 : 0);
    const host = (() => { try { return new URL(((((p.donnees || {})["9"]) || {}).travail || {}).url || p.url_travail).host; } catch { return p.client; } })();
    const note = (x) => {
      const t = el("textarea", { class: "ui-textarea", style: "min-height:48px", placeholder: "Une remarque ? (facultatif)", on: { input: () => { rem[x.path] = t.value; autosave(5, body); refreshTabs(); drawHead(); } } }, rem[x.path] || "");
      return t;
    };
    const label = (x) => el("b", { class: "ui-small" }, x.section || x.path.split("/").pop());
    const deskCard = (x) => el("div", { class: "capc" },
      el("div", { class: "browser" },
        el("div", { class: "bar" }, el("i"), el("i"), el("i"), el("span", { class: "url" }, host)),
        el("div", { class: "im", on: { click: () => x.data && lightbox(p, x.path, x.data) } }, x.data ? el("img", { src: x.data, loading: "lazy" }) : null)),
      el("div", { class: "b" }, label(x), note(x)));
    const mobCard = (x) => el("div", { class: "capm" },
      el("div", { class: "phone" }, el("span", { class: "notch" }),
        el("div", { class: "screen", on: { click: () => x.data && lightbox(p, x.path, x.data) } }, x.data ? el("img", { src: x.data, loading: "lazy" }) : null)),
      label(x), note(x));
    const gallery = el("div", {});
    const tabs = el("div", { class: "devtabs", role: "tablist" });
    const refreshTabs = () => tabs.replaceChildren(...[["desk", "monitor", "Ordinateur"], ["mob", "phone", "Téléphone"]].map(([k, ic, lab]) =>
      el("button", { type: "button", role: "tab", class: `devtab ${S.capView === k ? "on" : ""}`, "aria-selected": S.capView === k ? "true" : "false",
        on: { click: () => { S.capView = k; refreshTabs(); drawGallery(); } } },
        icon(ic), lab, el("span", { class: "cnt" }, String(groups[k].length)),
        nRem(k) ? el("span", { class: "remn", title: "Remarques saisies" }, String(nRem(k))) : null)));
    const drawGallery = () => {
      const k = S.capView, list = groups[k];
      gallery.replaceChildren(list.length
        ? el("div", { class: k === "desk" ? "caps" : "capsm" }, list.map(k === "desk" ? deskCard : mobCard))
        : el("div", { class: "ui-empty ui-stack", style: "align-items:center;gap:10px" },
            el("span", {}, k === "mob" ? "Pas encore de captures téléphone." : "Pas encore de captures ordinateur."),
            launchBtn(p, 5, "Les faire", k === "mob" ? "Il manque les captures téléphone (390 px) : fais-les." : "Il manque les captures ordinateur (1440 px) : fais-les.", "ui-secondary")));
    };
    const headSlot = el("div", {});
    const sendFix = () => launch(p, 3, "Applique les remarques de generateur/5-captures.json (remarques et remarque_generale), nouvelle version du build, puis refais les captures (étape 5).");
    const drawHead = () => {
      const n = total();
      headSlot.replaceChildren(c.valide && !n
        ? todo({ tone: "ok", text: "Rendu validé", primary: nextBtn(5, "Finitions →"), links: [launchBtn(p, 5, "Refaire les captures", null, "ui-ghost ui-sm")] })
        : n
          ? todo({ text: `${n} remarque${n > 1 ? "s" : ""} à envoyer à Claude`, sub: "Il corrige le site puis refait les captures.",
              primary: btn("Envoyer les corrections", async () => { await save(5, { ...body(), valide: false }); sendFix(); }, { icon: "send" }),
              links: [linkBtn("Valider quand même", () => save(5, { ...body(), valide: true }, "Rendu validé", true))] })
          : todo({ text: "Relis chaque section", sub: "Écris une remarque sous une capture si quelque chose ne va pas.",
              primary: btn("Valider le rendu →", () => save(5, { ...body(), valide: true }, "Rendu validé", true), { icon: "check" }),
              links: [launchBtn(p, 5, "Refaire les captures", null, "ui-ghost ui-sm")] }));
    };
    refreshTabs(); drawGallery(); drawHead();
    return el("div", { class: "panel" }, headSlot, tabs, gallery,
      el("label", { class: "ui-field" }, el("span", { class: "ui-label" }, "Remarque générale"), gen));
  }

  // 6. Finitions design (skill impeccable) : audit anti « AI slop », corrections acceptées une à une
  const GRAV = { haute: ["Important", "ui-error", 0], moyenne: ["Moyen", "ui-warning", 1], basse: ["Détail", "ui-outline", 2] };
  const CATEG = { "ai-slop": "Effet « fait par une IA »", typographie: "Typographie", couleurs: "Couleurs", "mise-en-page": "Mise en page",
    animations: "Animations", images: "Images", textes: "Textes", accessibilite: "Accessibilité", responsive: "Téléphone", performance: "Vitesse" };
  const FIX_PROMPT = "Mes choix sont enregistrés dans generateur/6-finitions.json : avec le skill impeccable (polish), applique UNIQUEMENT les points au statut accepte, passe chacun à corrige, nouvelle version du build, puis fais les captures « après » (mêmes sections, ordinateur 1440 et téléphone 390) et la note après.";
  function panel6(p, f, all) {
    const wrap = el("div", { class: "panel" });
    const pts = f.points || [];
    const dec = Object.fromEntries(pts.map((x) => [x.id, x.statut || "propose"]));
    const okBuild = (all["3"] || {}).statut === "termine";
    const skip = linkBtn("Passer →", () => save(6, { passe: true }, "Étape passée", true));
    const reaudit = launchBtn(p, 6, "Refaire un audit", "Nouvel audit complet sur la version actuelle du site : remplace les points non corrigés.", "ui-ghost ui-sm");
    const rem = el("textarea", { class: "ui-textarea", placeholder: "Une retouche à demander ? (facultatif)", on: { input: () => { autosave(6, () => ({ remarques: rem.value })); drawHead(); } } }, f.remarques || "");
    const headSlot = el("div", {});
    const listSlot = el("div", {});
    const count = (st) => pts.filter((x) => dec[x.id] === st).length;
    const apply = async () => { await save(6, { decisions: dec }); launch(p, 6, FIX_PROMPT); };
    const drawHead = () => {
      const nUndec = count("propose"), nAcc = count("accepte");
      let h;
      if (f.passe) h = todo({ tone: "ok", text: "Étape passée : pas de relecture du design", primary: nextBtn(6, "Contrôle qualité →"), links: [linkBtn("Annuler", () => save(6, { passe: false }))] });
      else if (!f.statut && !okBuild) h = todo({ text: "Crée d'abord le site", primary: btn("Aller à la création", () => goStep(3), { kind: "ui-secondary" }), links: [skip] });
      else if (!f.statut) h = todo({ text: "Fais relire le design par Claude", sub: "Il repère ce qui fait « site généré par IA » ou pas fini, et propose des corrections. Rien n'est modifié sans ton accord.",
        primary: launchBtn(p, 6, "Lancer la relecture"), links: [skip] });
      else if (f.statut === "audit_en_cours") h = todo({ tone: "wait", text: "Claude relit le design…", sub: "Reviens ici quand il a terminé.", primary: btn("Rafraîchir", reload, { kind: "ui-secondary" }) });
      else if (f.statut === "corrections_en_cours") h = todo({ tone: "wait", text: "Claude applique les corrections…", sub: "Puis il refait les captures.", primary: btn("Rafraîchir", reload, { kind: "ui-secondary" }) });
      else if (f.statut === "erreur") h = todo({ text: "La relecture a échoué", sub: f.erreur, primary: launchBtn(p, 6, "Relancer") });
      else if (f.valide && !rem.value.trim()) h = todo({ tone: "ok", text: "Finitions validées", primary: nextBtn(6, "Contrôle qualité →"), links: [reaudit] });
      else if (nUndec) h = todo({ text: `Accepte ou refuse ${nUndec > 1 ? `les ${nUndec} points` : "le point"}`, sub: nAcc ? `Déjà acceptés : ${nAcc}.` : "Les points importants sont en haut.",
        primary: nAcc ? btn(`Corriger (${nAcc})`, apply, { kind: "ui-secondary", icon: "sparkles" }) : null,
        links: [linkBtn("Tout accepter", () => { pts.forEach((x) => { if (dec[x.id] === "propose") dec[x.id] = "accepte"; }); quiet(6, { decisions: dec }); drawAll(); }, "check")] });
      else if (nAcc) h = todo({ text: `${nAcc} correction${nAcc > 1 ? "s" : ""} à appliquer`, sub: "Claude corrige le site puis refait les captures.", primary: btn(`Corriger (${nAcc})`, apply, { icon: "sparkles" }), links: [reaudit] });
      else if (rem.value.trim()) h = todo({ text: "Retouche à envoyer à Claude", sub: "Il corrige le site puis refait les captures.",
        primary: btn("Envoyer la retouche", async () => { await flush(); await save(6, { valide: false }); launch(p, 6, "Applique la retouche demandée dans generateur/6-finitions.json (champ remarques) avec le skill impeccable, sans contredire les points déjà corrigés ; nouvelle version du build, captures « après » à jour, puis vide remarques."); }, { icon: "send" }),
        links: [linkBtn("Valider quand même", () => save(6, { remarques: rem.value, valide: true }, "Finitions validées", true))] });
      else h = todo({ text: f.statut === "termine" ? "Compare avant / après et valide" : "Aucune correction retenue", sub: f.statut === "termine" ? "Écris une retouche en bas si quelque chose ne va pas." : null,
        primary: btn("Valider les finitions →", () => save(6, { valide: true }, "Finitions validées", true), { icon: "check" }), links: [reaudit] });
      headSlot.replaceChildren(h);
    };
    const pcard = (x) => {
      const g = GRAV[x.gravite] || GRAV.moyenne;
      const done = x.statut === "corrige";
      const st = done ? ["Corrigé", "ui-success"] : dec[x.id] === "accepte" ? ["Accepté", "ui-primary"] : dec[x.id] === "refuse" ? ["Refusé", "ui-outline"] : [g[0], g[1]];
      const decide = (val) => { dec[x.id] = dec[x.id] === val ? "propose" : val; autosave(6, () => ({ decisions: dec }), 300); drawAll(); };
      return el("div", { class: `ui-card vcard fpt ${dec[x.id] === "refuse" ? "dim" : ""}` },
        el("div", { class: "ui-row" }, el("b", {}, x.zone || "Tout le site"), el("span", { class: "ui-spacer" }), el("span", { class: `ui-badge ${st[1]}` }, st[0])),
        el("span", { class: "ui-small ui-muted" }, CATEG[x.categorie] || x.categorie || ""),
        el("span", {}, x.constat || ""),
        x.correction ? el("span", { class: "fx" }, el("b", {}, "Correction : "), x.correction) : null,
        done ? null : el("div", { class: "ui-row" },
          btn("Accepter", () => decide("accepte"), { kind: `ui-sm ${dec[x.id] === "accepte" ? "ui-success" : "ui-outline"}` }),
          btn("Refuser", () => decide("refuse"), { kind: `ui-sm ${dec[x.id] === "refuse" ? "ui-secondary" : "ui-ghost"}` })));
    };
    const order = (x) => (x.statut === "corrige" ? 10 : dec[x.id] === "refuse" ? 5 : 0) + (GRAV[x.gravite] || GRAV.moyenne)[2];
    const drawAll = () => {
      drawHead();
      listSlot.replaceChildren(pts.length ? el("div", { class: "vis" }, [...pts].sort((a, b) => order(a) - order(b)).map(pcard)) : "");
    };
    // avant / après, par section et par appareil
    const caps = f.captures || [];
    const key = (c) => `${c.section || ""}|${(c.largeur || 1440) < 800 ? "tel" : "ordi"}`;
    const pairs = {};
    caps.forEach((c) => { const k = key(c); (pairs[k] = pairs[k] || {})[c.moment === "apres" ? "apres" : "avant"] = c; });
    const fig = (c, lab) => el("figure", {}, c && c.data ? el("img", { src: c.data, loading: "lazy", on: { click: () => lightbox(p, c.path, c.data) } }) : el("div", { class: "ui-empty ui-small" }, "—"), el("figcaption", {}, lab));
    const hasAfter = caps.some((c) => c.moment === "apres");
    const compare = caps.length ? fold(hasAfter ? "Avant / après" : `Captures avant (${caps.length})`, f.statut === "termine" && !f.valide,
      el("div", { class: "ui-stack", style: "gap:16px" }, Object.entries(pairs).map(([k, v]) => {
        const [sec, dev] = k.split("|");
        return el("div", { class: "ui-stack", style: "gap:6px" }, el("b", { class: "ui-small" }, `${sec || "Page"} · ${dev === "tel" ? "téléphone" : "ordinateur"}`),
          el("div", { class: "ba" }, fig(v.avant, "Avant"), fig(v.apres, "Après")));
      }))) : null;
    const note = (f.note_avant != null || f.note_apres != null) ? el("div", { class: "notes" },
      f.note_avant != null ? el("span", {}, "Note avant : ", el("b", {}, `${f.note_avant}/10`)) : null,
      f.note_apres != null ? el("span", {}, "Note après : ", el("b", {}, `${f.note_apres}/10`)) : null) : null;
    drawAll();
    wrap.append(...[headSlot,
      f.resume ? el("div", { class: "ui-callout ui-info ui-small" }, el("b", {}, "Avis de Claude : "), f.resume) : null, note,
      listSlot, compare,
      f.statut === "termine" || f.valide ? el("label", { class: "ui-field" }, el("span", { class: "ui-label" }, "Retouche"), rem) : null].filter(Boolean));
    return wrap;
  }

  // 7. Contrôle qualité : mesures chiffrées + points à accepter, avant la mise en ligne
  const CATEG_QC = { seo: "Référencement", performance: "Vitesse", accessibilite: "Accessibilité", liens: "Liens", contact: "Contact", legal: "Mentions légales",
    technique: "Technique", responsive: "Téléphone", securite: "Sécurité", contenu: "Contenu" };
  const QC_FIX = "Mes choix sont enregistrés dans generateur/7-controle.json : applique UNIQUEMENT les points au statut accepte, passe chacun à corrige, nouvelle version du build, puis refais toutes les mesures (copie les anciennes dans mesures_avant) et la note après.";
  function panel7(p, f, all) {
    const wrap = el("div", { class: "panel" });
    const pts = f.points || [];
    const dec = Object.fromEntries(pts.map((x) => [x.id, x.statut || "propose"]));
    const okBuild = (all["3"] || {}).statut === "termine";
    const skip = linkBtn("Passer →", () => save(7, { passe: true }, "Étape passée", true));
    const remeasure = launchBtn(p, 7, "Refaire le contrôle", "Refais toutes les mesures sur la version actuelle du site : remplace les points non corrigés.", "ui-ghost ui-sm");
    const headSlot = el("div", {});
    const listSlot = el("div", {});
    const count = (st) => pts.filter((x) => dec[x.id] === st).length;
    const apply = async () => { await save(7, { decisions: dec }); launch(p, 7, QC_FIX); };
    const drawHead = () => {
      const nUndec = count("propose"), nAcc = count("accepte");
      let h;
      if (f.passe) h = todo({ tone: "ok", text: "Étape passée : pas de contrôle qualité", primary: nextBtn(7, "SEO et GEO →"), links: [linkBtn("Annuler", () => save(7, { passe: false }))] });
      else if (!f.statut && !okBuild) h = todo({ text: "Crée d'abord le site", primary: btn("Aller à la création", () => goStep(3), { kind: "ui-secondary" }), links: [skip] });
      else if (!f.statut) h = todo({ text: "Lance le contrôle qualité", sub: "Claude mesure la vitesse, l'accessibilité, le référencement et les liens, vérifie le contact et les mentions légales, puis liste ce qui reste à corriger. Rien n'est modifié sans ton accord.",
        primary: launchBtn(p, 7, "Lancer le contrôle"), links: [skip] });
      else if (f.statut === "controle_en_cours") h = todo({ tone: "wait", text: "Claude contrôle le site…", sub: "Reviens ici quand il a terminé.", primary: btn("Rafraîchir", reload, { kind: "ui-secondary" }) });
      else if (f.statut === "corrections_en_cours") h = todo({ tone: "wait", text: "Claude applique les corrections…", sub: "Puis il refait les mesures.", primary: btn("Rafraîchir", reload, { kind: "ui-secondary" }) });
      else if (f.statut === "erreur") h = todo({ text: "Le contrôle a échoué", sub: f.erreur, primary: launchBtn(p, 7, "Relancer") });
      else if (f.valide) h = todo({ tone: "ok", text: "Contrôle validé", primary: nextBtn(7, "SEO et GEO →"), links: [remeasure] });
      else if (nUndec) h = todo({ text: `Accepte ou refuse ${nUndec > 1 ? `les ${nUndec} points` : "le point"}`, sub: nAcc ? `Déjà acceptés : ${nAcc}.` : "Les points importants sont en haut.",
        primary: nAcc ? btn(`Corriger (${nAcc})`, apply, { kind: "ui-secondary", icon: "sparkles" }) : null,
        links: [linkBtn("Tout accepter", () => { pts.forEach((x) => { if (dec[x.id] === "propose") dec[x.id] = "accepte"; }); quiet(7, { decisions: dec }); drawAll(); }, "check")] });
      else if (nAcc) h = todo({ text: `${nAcc} correction${nAcc > 1 ? "s" : ""} à appliquer`, sub: "Claude corrige le site puis refait les mesures.", primary: btn(`Corriger (${nAcc})`, apply, { icon: "sparkles" }), links: [remeasure] });
      else h = todo({ text: pts.length ? "Aucune correction retenue" : "Rien à corriger", sub: pts.length ? "Tu as refusé tous les points : le site part tel quel." : null,
        primary: btn("Valider le contrôle →", () => save(7, { valide: true }, "Contrôle validé", true), { icon: "check" }), links: [remeasure] });
      headSlot.replaceChildren(h);
    };
    const pcard = (x) => {
      const g = GRAV[x.gravite] || GRAV.moyenne;
      const done = x.statut === "corrige";
      const st = done ? ["Corrigé", "ui-success"] : dec[x.id] === "accepte" ? ["Accepté", "ui-primary"] : dec[x.id] === "refuse" ? ["Refusé", "ui-outline"] : [g[0], g[1]];
      const decide = (val) => { dec[x.id] = dec[x.id] === val ? "propose" : val; autosave(7, () => ({ decisions: dec }), 300); drawAll(); };
      return el("div", { class: `ui-card vcard fpt ${dec[x.id] === "refuse" ? "dim" : ""}` },
        el("div", { class: "ui-row" }, el("b", {}, x.zone || "Tout le site"), el("span", { class: "ui-spacer" }), el("span", { class: `ui-badge ${st[1]}` }, st[0])),
        el("span", { class: "ui-small ui-muted" }, CATEG_QC[x.categorie] || x.categorie || ""),
        el("span", {}, x.constat || ""),
        x.correction ? el("span", { class: "fx" }, el("b", {}, "Correction : "), x.correction) : null,
        done ? null : el("div", { class: "ui-row" },
          btn("Accepter", () => decide("accepte"), { kind: `ui-sm ${dec[x.id] === "accepte" ? "ui-success" : "ui-outline"}` }),
          btn("Refuser", () => decide("refuse"), { kind: `ui-sm ${dec[x.id] === "refuse" ? "ui-secondary" : "ui-ghost"}` })));
    };
    const order = (x) => (x.statut === "corrige" ? 10 : dec[x.id] === "refuse" ? 5 : 0) + (GRAV[x.gravite] || GRAV.moyenne)[2];
    const drawAll = () => {
      drawHead();
      listSlot.replaceChildren(pts.length ? el("div", { class: "vis" }, [...pts].sort((a, b) => order(a) - order(b)).map(pcard)) : "");
    };
    // mesures : une tuile par mesure (valeur, état, valeur d'avant si le site a été corrigé)
    const avant = Object.fromEntries((f.mesures_avant || []).map((m) => [m.id, m]));
    const tile = (m) => el("div", { class: `mt ${m.etat || ""}`, title: m.detail || "" },
      el("span", { class: "ui-small ui-muted" }, m.libelle || m.id),
      el("b", {}, `${m.valeur ?? "—"}${m.unite ? ` ${m.unite}` : ""}`),
      avant[m.id] && avant[m.id].valeur !== m.valeur ? el("span", { class: "ui-small ui-muted" }, `avant : ${avant[m.id].valeur}${avant[m.id].unite ? ` ${avant[m.id].unite}` : ""}`) : null,
      m.seuil ? el("span", { class: "ui-small ui-muted" }, `visé : ${m.seuil}`) : null);
    const mes = f.mesures && f.mesures.length ? el("div", { class: "mes" }, f.mesures.map(tile)) : null;
    const note = (f.note_avant != null || f.note_apres != null) ? el("div", { class: "notes" },
      f.note_avant != null ? el("span", {}, "Note avant : ", el("b", {}, `${f.note_avant}/10`)) : null,
      f.note_apres != null ? el("span", {}, "Note après : ", el("b", {}, `${f.note_apres}/10`)) : null) : null;
    drawAll();
    wrap.append(...[headSlot,
      f.resume ? el("div", { class: "ui-callout ui-info ui-small" }, el("b", {}, "Avis de Claude : "), f.resume) : null, mes, note, listSlot].filter(Boolean));
    return wrap;
  }

  // 8. SEO et GEO : audit référencement (moteurs de recherche) et visibilité dans les réponses des IA, après validation du site
  const CATEG_SEO = { titres: "Titres et descriptions", structure: "Structure", donnees: "Données structurées", technique: "Technique", local: "SEO local", ia: "Visibilité IA (GEO)", contenu: "Contenu", social: "Partage (Open Graph)", images: "Images", indexation: "Indexation" };
  const SEO_FIX = "Mes choix sont enregistrés dans generateur/8-seo.json : applique UNIQUEMENT les points au statut accepte sur le build, passe chacun à corrige, nouvelle version du build, puis refais l'audit (copie les anciennes mesures dans mesures_avant) et la note après.";
  function panel8(p, f, all) {
    const wrap = el("div", { class: "panel" });
    const pts = f.points || [];
    const dec = Object.fromEntries(pts.map((x) => [x.id, x.statut || "propose"]));
    const okBuild = (all["3"] || {}).statut === "termine";
    const skip = linkBtn("Passer →", () => save(8, { passe: true }, "Étape passée", true));
    const remeasure = launchBtn(p, 8, "Refaire l'audit", "Refais l'audit SEO / GEO sur la version actuelle du site : remplace les points non corrigés.", "ui-ghost ui-sm");
    const headSlot = el("div", {});
    const listSlot = el("div", {});
    const count = (st) => pts.filter((x) => dec[x.id] === st).length;
    const apply = async () => { await save(8, { decisions: dec }); launch(p, 8, SEO_FIX); };
    const drawHead = () => {
      const nUndec = count("propose"), nAcc = count("accepte");
      let h;
      if (f.passe) h = todo({ tone: "ok", text: "Étape passée : pas d'optimisation SEO / GEO", primary: nextBtn(8, "Mise en ligne →"), links: [linkBtn("Annuler", () => save(8, { passe: false }))] });
      else if (!f.statut && !okBuild) h = todo({ text: "Crée d'abord le site", primary: btn("Aller à la création", () => goStep(3), { kind: "ui-secondary" }), links: [skip] });
      else if (!f.statut) h = todo({ text: "Le client est convaincu ? Optimise le site pour Google et les IA", sub: "Claude vérifie titres, descriptions, structure, données structurées, sitemap, robots, SEO local et lisibilité pour les IA (ChatGPT, Gemini, Perplexity, Claude), puis liste les améliorations. Rien n'est modifié sans ton accord. Étape facultative : tu peux la passer.",
        primary: launchBtn(p, 8, "Lancer l'audit SEO / GEO"), links: [skip] });
      else if (f.statut === "audit_en_cours") h = todo({ tone: "wait", text: "Claude audite le site…", sub: "Reviens ici quand il a terminé.", primary: btn("Rafraîchir", reload, { kind: "ui-secondary" }) });
      else if (f.statut === "corrections_en_cours") h = todo({ tone: "wait", text: "Claude applique les corrections…", sub: "Puis il refait l'audit.", primary: btn("Rafraîchir", reload, { kind: "ui-secondary" }) });
      else if (f.statut === "erreur") h = todo({ text: "L'audit a échoué", sub: f.erreur, primary: launchBtn(p, 8, "Relancer") });
      else if (f.valide) h = todo({ tone: "ok", text: "SEO / GEO validé", primary: nextBtn(8, "Mise en ligne →"), links: [remeasure] });
      else if (nUndec) h = todo({ text: `Accepte ou refuse ${nUndec > 1 ? `les ${nUndec} points` : "le point"}`, sub: nAcc ? `Déjà acceptés : ${nAcc}.` : "Les points importants sont en haut.",
        primary: nAcc ? btn(`Corriger (${nAcc})`, apply, { kind: "ui-secondary", icon: "sparkles" }) : null,
        links: [linkBtn("Tout accepter", () => { pts.forEach((x) => { if (dec[x.id] === "propose") dec[x.id] = "accepte"; }); quiet(8, { decisions: dec }); drawAll(); }, "check")] });
      else if (nAcc) h = todo({ text: `${nAcc} correction${nAcc > 1 ? "s" : ""} à appliquer`, sub: "Claude corrige le site puis refait l'audit.", primary: btn(`Corriger (${nAcc})`, apply, { icon: "sparkles" }), links: [remeasure] });
      else h = todo({ text: pts.length ? "Aucune correction retenue" : "Rien à corriger", sub: pts.length ? "Tu as refusé tous les points : le site part tel quel." : null,
        primary: btn("Valider le SEO / GEO →", () => save(8, { valide: true }, "SEO / GEO validé", true), { icon: "check" }), links: [remeasure] });
      headSlot.replaceChildren(h);
    };
    const pcard = (x) => {
      const g = GRAV[x.gravite] || GRAV.moyenne;
      const done = x.statut === "corrige";
      const st = done ? ["Corrigé", "ui-success"] : dec[x.id] === "accepte" ? ["Accepté", "ui-primary"] : dec[x.id] === "refuse" ? ["Refusé", "ui-outline"] : [g[0], g[1]];
      const decide = (val) => { dec[x.id] = dec[x.id] === val ? "propose" : val; autosave(8, () => ({ decisions: dec }), 300); drawAll(); };
      return el("div", { class: `ui-card vcard fpt ${dec[x.id] === "refuse" ? "dim" : ""}` },
        el("div", { class: "ui-row" }, el("b", {}, x.zone || "Tout le site"), el("span", { class: "ui-spacer" }), el("span", { class: `ui-badge ${st[1]}` }, st[0])),
        el("span", { class: "ui-small ui-muted" }, CATEG_SEO[x.categorie] || x.categorie || ""),
        el("span", {}, x.constat || ""),
        x.correction ? el("span", { class: "fx" }, el("b", {}, "Correction : "), x.correction) : null,
        done ? null : el("div", { class: "ui-row" },
          btn("Accepter", () => decide("accepte"), { kind: `ui-sm ${dec[x.id] === "accepte" ? "ui-success" : "ui-outline"}` }),
          btn("Refuser", () => decide("refuse"), { kind: `ui-sm ${dec[x.id] === "refuse" ? "ui-secondary" : "ui-ghost"}` })));
    };
    const order = (x) => (x.statut === "corrige" ? 10 : dec[x.id] === "refuse" ? 5 : 0) + (GRAV[x.gravite] || GRAV.moyenne)[2];
    const drawAll = () => {
      drawHead();
      listSlot.replaceChildren(pts.length ? el("div", { class: "vis" }, [...pts].sort((a, b) => order(a) - order(b)).map(pcard)) : "");
    };
    // mesures : une tuile par mesure (valeur, état, valeur d'avant si le site a été corrigé)
    const avant = Object.fromEntries((f.mesures_avant || []).map((m) => [m.id, m]));
    const tile = (m) => el("div", { class: `mt ${m.etat || ""}`, title: m.detail || "" },
      el("span", { class: "ui-small ui-muted" }, m.libelle || m.id),
      el("b", {}, `${m.valeur ?? "—"}${m.unite ? ` ${m.unite}` : ""}`),
      avant[m.id] && avant[m.id].valeur !== m.valeur ? el("span", { class: "ui-small ui-muted" }, `avant : ${avant[m.id].valeur}${avant[m.id].unite ? ` ${avant[m.id].unite}` : ""}`) : null,
      m.seuil ? el("span", { class: "ui-small ui-muted" }, `visé : ${m.seuil}`) : null);
    const mes = f.mesures && f.mesures.length ? el("div", { class: "mes" }, f.mesures.map(tile)) : null;
    const note = (f.note_avant != null || f.note_apres != null) ? el("div", { class: "notes" },
      f.note_avant != null ? el("span", {}, "Note avant : ", el("b", {}, `${f.note_avant}/10`)) : null,
      f.note_apres != null ? el("span", {}, "Note après : ", el("b", {}, `${f.note_apres}/10`)) : null) : null;
    drawAll();
    wrap.append(...[headSlot,
      f.resume ? el("div", { class: "ui-callout ui-info ui-small" }, el("b", {}, "Avis de Claude : "), f.resume) : null, mes, note, listSlot].filter(Boolean));
    return wrap;
  }

  // 9. Mise en ligne
  function panel9(p, m, all) {
    const wrap = el("div", { class: "panel" }, el("div", { class: "ui-skeleton", style: "height:160px" }));
    const load = (refresh) => ctx.api(`projets/${p.slug}/mise-en-ligne${refresh ? "?refresh=1" : ""}`)
      .then((plan) => { wrap.replaceChildren(...panel9body(p, m, all, plan, load).filter(Boolean)); if (refresh) toast("Vérifié", "ui-success"); })
      .catch((e) => { fail(e); wrap.replaceChildren(el("div", { class: "ui-callout ui-error" }, "Impossible de lire l'environnement de mise en ligne.")); });
    load(false);
    return wrap;
  }

  const stepRow = (state, title, ...body) => el("div", { class: `mel ${state === "todo" ? "afaire" : state}` },
    el("span", { class: "mi" }, state === "ok" ? icon("check") : null),
    el("div", { class: "ui-stack", style: "gap:6px;flex:1;min-width:0" }, el("b", {}, title), body));
  const recTable = (recs) => el("table", { class: "dnst" },
    el("tr", {}, el("th", {}, "Type"), el("th", {}, "Nom"), el("th", {}, "Valeur")),
    recs.map((r) => el("tr", {}, el("td", {}, r.type), el("td", {}, el("code", {}, r.nom)), el("td", {}, el("code", {}, r.valeur)))));

  function panel9body(p, m, all, plan, load) {
    const env = plan.env, T = plan.travail, P = plan.production;
    const agentNom = (path) => ((env.agents || []).find((a) => a.path === path) || {}).nom || path || "agent";
    const sentFor = (cible) => (plan.demandes || []).find((x) => x.cible === cible);
    const recheck = linkBtn("Revérifier", () => load(true), "eye");
    const askAgent = (cible, label) => {
      const sent = sentFor(cible);
      return el("div", { class: "ui-row", style: "gap:8px;flex-wrap:wrap" },
        btn(sent ? `${label} (renvoyer)` : label, async () => {
          if (!confirm(`Envoyer la demande DNS à ${agentNom(env.agent_dns)} ?`)) return;
          try { await ctx.api(`projets/${p.slug}/demande-dns`, { method: "POST", body: { cible } }); toast("Demande envoyée", "ui-success"); load(false); } catch (e) { fail(e); }
        }, { kind: `ui-sm ${sent ? "ui-secondary" : ""}`, icon: "send" }),
        sent ? el("span", { class: "ui-small ui-muted" }, `envoyée le ${fmtDT(sent.envoye)}`) : null);
    };
    const consoleLink = (dom) => {
      const d = (env.domaines || []).find((x) => dom === x.nom || dom.endsWith("." + x.nom));
      return d && d.console ? el("a", { class: "ui-btn ui-sm ui-secondary", href: d.console, target: "_blank", rel: "noopener" }, icon("link"), "Ouvrir la zone DNS") : null;
    };
    const dnsHowTo = (who, recs, cible, dom) => {
      if (who === "cloudflare") return el("span", { class: "ui-small" }, "Automatique : créé sur Cloudflare au moment de publier.");
      if (who === "agent") return env.agent_dns ? askAgent(cible, `Demander à ${agentNom(env.agent_dns)}`) : el("span", { class: "ui-small" }, "Choisis ton agent dans « Mes réglages » en bas de page.");
      if (who === "client") {
        const txt = `Bonjour,\n\nPour mettre en ligne le nouveau site sur ${dom}, merci de modifier (ou faire modifier par votre prestataire) les enregistrements DNS du domaine :\n${recs.map((r) => `- ${r.type}  ${r.nom}  ->  ${r.valeur}`).join("\n")}\n(et supprimer les anciens enregistrements A / AAAA / CNAME de ces deux noms).\nLa propagation prend de quelques minutes à quelques heures ; le certificat HTTPS se crée tout seul ensuite.\n\nMerci !`;
        return el("div", { class: "ui-row", style: "gap:8px" }, btn("Copier le message pour le client", () => copy(txt, "Message copié"), { kind: "ui-sm ui-secondary", icon: "file" }),
          tip("Message prêt à envoyer au client ou à son prestataire. Rien n'est envoyé automatiquement."));
      }
      return el("div", { class: "ui-row", style: "gap:8px" }, consoleLink(dom), el("span", { class: "ui-small ui-muted" }, "Ajoute ces enregistrements dans la zone DNS, puis « Revérifier »."));
    };

    // ---- 1. adresse de travail ----
    const canSub = !!(env.public && env.domaine);
    const tDns = T.mode === "sous-domaine" && !T.dns_ok;
    const tOk = T.en_ligne;
    const pubExtra = `Publie l'adresse de travail privée ${T.url_prevue} : copie du build dans /var/www/gen-${p.slug}/ rendue non indexable (robots.txt + meta noindex), puis la première fois : \`${T.commande}\`. Vérifie que l'adresse répond avant d'écrire travail.url.`;
    const modeSel = el("select", { class: "ui-select ui-sm", on: { change: () => save(9, { travail_mode: modeSel.value }) } },
      el("option", { value: "sous-domaine", selected: T.mode === "sous-domaine", disabled: !canSub }, canSub ? `${p.slug}.${env.domaine}` : "sous-domaine (aucun domaine)"),
      el("option", { value: "chemin", selected: T.mode === "chemin" }, `${env.harness_host}/gen-${p.slug}/ (sans DNS)`));
    const secTravail = [
      el("div", { class: "ui-row", style: "gap:8px;flex-wrap:wrap" }, el("span", { class: "ui-label" }, "Adresse"), modeSel, tip("Pour toi seulement : non indexée, à ne pas envoyer au client. Le chemin sous l'adresse du Harness marche tout de suite, sans DNS.")),
      tDns ? stepRow(sentFor("travail") || sentFor("joker") ? "attente" : "todo", `Créer le DNS de ${T.sous_domaine}`, recTable(T.dns), dnsHowTo(env.validation, T.dns, "travail", T.sous_domaine),
        env.validation === "agent" && env.agent_dns && !env.joker ? el("div", { class: "ui-row", style: "gap:8px" }, el("span", { class: "ui-small ui-muted" }, "Ou une fois pour tous les clients :"), askAgent("joker", "Demander le joker")) : null) : null,
      T.publie ? el("div", { class: "linkrow" }, icon("lock"), el("code", {}, T.url), el("span", { class: "ui-spacer" }),
        tOk ? el("a", { class: "ui-btn ui-sm ui-secondary", href: T.url, target: "_blank", rel: "noopener" }, icon("eye"), "Ouvrir") : el("span", { class: "ui-badge ui-warning" }, "pas encore joignable"),
        launchBtn(p, 9, "Republier", pubExtra, "ui-sm ui-ghost")) : null];

    // ---- 2. lien de proposition ----
    const hours = el("select", { class: "ui-select ui-sm", style: "max-width:120px" }, [[48, "48 h"], [24, "24 h"], [72, "72 h"], [168, "7 jours"]].map(([h, l]) => el("option", { value: h }, l)));
    const createLink = async () => {
      try { S.p = await ctx.api(`projets/${p.slug}/propal`, { method: "POST", body: { heures: Number(hours.value) } }); toast("Lien créé", "ui-success"); renderProject(); } catch (e) { fail(e); }
    };
    const revoke = async (code) => {
      if (!confirm("Couper ce lien ? Le client ne pourra plus l'ouvrir.")) return;
      try { S.p = await ctx.api(`projets/${p.slug}/propal/${code}`, { method: "DELETE" }); toast("Lien coupé", "ui-success"); renderProject(); } catch (e) { fail(e); }
    };
    const propals = m.propals || [];
    const active = propals.filter((x) => x.active);
    const secPropal = [
      env.public ? null : el("div", { class: "ui-callout ui-warning ui-small" }, "Ton Harness n'est pas public : le client ne pourra pas ouvrir ce lien."),
      el("div", { class: "ui-row", style: "gap:8px" }, el("span", { class: "ui-label" }, "Valable"), hours, btn("Créer un lien", createLink, { kind: "ui-sm ui-secondary", icon: "link" }),
        tip("Copie figée du site à une adresse impossible à deviner, non indexée, sans mot de passe et sans DNS. Coupée automatiquement à l'échéance.")),
      active.map((x) => el("div", { class: "linkrow" }, el("code", {}, x.url), el("span", { class: "ui-small ui-muted" }, left(x.expire)), el("span", { class: "ui-spacer" }),
        btn("Copier", () => copy(x.url, "Lien copié"), { kind: "ui-sm ui-secondary" }),
        el("a", { class: "ui-btn ui-sm ui-ghost", href: x.url, target: "_blank", rel: "noopener" }, "Ouvrir"),
        btn("Couper", () => revoke(x.code), { kind: "ui-sm ui-ghost" }))),
      propals.length > active.length ? el("span", { class: "ui-small ui-muted" }, `${propals.length - active.length} ancien${propals.length - active.length > 1 ? "s" : ""} lien${propals.length - active.length > 1 ? "s" : ""} expiré${propals.length - active.length > 1 ? "s" : ""} ou coupé${propals.length - active.length > 1 ? "s" : ""}`) : null];

    // ---- 3. production ----
    const pdIn = el("input", { class: "ui-input", value: P.domaine || "", placeholder: "ex. client.mu", on: { change: () => save(9, { domaine: pdIn.value }) } });
    const WHO = { client: "Le client", moi: "Moi", agent: "Mon agent", cloudflare: "Cloudflare (auto)" };
    const whoSel = el("select", { class: "ui-select", on: { change: () => save(9, { qui_dns: whoSel.value }) } }, Object.entries(WHO).map(([k, l]) =>
      el("option", { value: k, selected: k === P.qui_dns, disabled: (k === "cloudflare" && !env.cloudflare) || (k === "agent" && !env.agent_dns) }, l)));
    const prodExtra = `Mets le site en PRODUCTION sur https://${P.domaine}/ (et www.${P.domaine}) : copie du build dans /var/www/${p.slug}/ SANS noindex (retirer robots.txt Disallow et la meta noindex ; ajouter sitemap.xml et robots.txt autorisant l'indexation, liens canoniques en https://${P.domaine}/), puis la première fois : \`${P.commande}\` et \`maxxing infra site add ${p.slug}-www --dir /var/www/${p.slug} --host www.${P.domaine} --project client-prospection\`. Écris production.prepare=true dans generateur/6-mise-en-ligne.json (en gardant les autres champs). Ne touche pas au DNS.`;
    const cur = (P.ips_actuelles || []).filter((x) => x !== env.ip);
    const dnsOk = P.dns_ok && P.www_ok;
    const secProd = [
      el("div", { class: "ui-row", style: "gap:8px;flex-wrap:wrap;align-items:flex-end" },
        el("label", { class: "ui-field", style: "flex:1;min-width:200px" }, el("span", { class: "ui-label" }, "Domaine du client"), pdIn),
        el("label", { class: "ui-field", style: "min-width:170px" }, el("span", { class: "ui-label" }, "Qui modifie son DNS"), whoSel)),
      P.domaine ? [
        cur.length ? el("span", { class: "ui-small ui-muted" }, `Aujourd'hui ${P.domaine} affiche l'ancien site (${cur.join(", ")}) : il sera remplacé au changement de DNS.`) : null,
        stepRow(P.prepare ? "ok" : "todo", "1. Préparer le site sur ce serveur", P.prepare ? null : el("div", { class: "ui-row" }, launchBtn(p, 9, "Préparer", prodExtra, "ui-sm"))),
        stepRow(dnsOk ? "ok" : sentFor("production") ? "attente" : "todo", "2. Faire pointer le domaine ici", dnsOk ? null : [recTable(P.dns), dnsHowTo(P.qui_dns, P.dns, "production", P.domaine)]),
        stepRow(P.en_ligne ? "ok" : "todo", "3. HTTPS actif", P.en_ligne ? el("a", { class: "ui-link", href: `https://${P.domaine}/`, target: "_blank", rel: "noopener" }, `https://${P.domaine}/`) : el("span", { class: "ui-small ui-muted" }, dnsOk ? "Le certificat arrive dans quelques minutes." : "Après le DNS (quelques minutes à quelques heures)."))] : null];

    // ---- bandeau : la prochaine chose à faire ----
    let head;
    if (P.en_ligne) head = todo({ tone: "ok", text: `Le site est en ligne : ${P.domaine}`, primary: el("a", { class: "ui-btn", href: `https://${P.domaine}/`, target: "_blank", rel: "noopener" }, icon("globe"), "Ouvrir le site") });
    else if (P.domaine && !P.prepare) head = todo({ text: "Prépare le site sur le serveur", sub: `Pour ${P.domaine}.`, primary: launchBtn(p, 9, "Préparer", prodExtra) });
    else if (P.domaine && !dnsOk) head = todo({ tone: sentFor("production") ? "wait" : "", text: `Fais pointer ${P.domaine} vers ce serveur`, sub: { client: "Envoie le message au client (section 3).", moi: "Chez ton registrar (section 3).", agent: "Ton agent s'en charge (section 3).", cloudflare: "Automatique." }[P.qui_dns], primary: btn("Revérifier", () => load(true), { kind: "ui-secondary", icon: "eye" }) });
    else if (P.domaine) head = todo({ tone: "wait", text: "Certificat HTTPS en cours", primary: btn("Revérifier", () => load(true), { kind: "ui-secondary", icon: "eye" }) });
    else if (!T.publie) head = todo({ text: "Publie ton adresse de travail", sub: "Pour voir le site en conditions réelles, en privé.", primary: launchBtn(p, 9, "Publier", pubExtra) });
    else if (!tOk) head = todo({ tone: "wait", text: "Adresse de travail pas encore joignable", sub: tDns ? "Le DNS n'est pas encore en place." : "Certificat en cours.", primary: btn("Revérifier", () => load(true), { kind: "ui-secondary", icon: "eye" }) });
    else if (!active.length) head = todo({ text: "Envoie le site au client", sub: "Crée un lien temporaire (48 h par défaut).", primary: btn("Créer le lien", createLink, { icon: "link" }) });
    else head = todo({ text: "Quand le client valide : mise en ligne sur son domaine", sub: "Renseigne son domaine dans la section 3.", primary: btn("Renseigner le domaine", () => { secs[2].open = true; pdIn.focus(); }, { kind: "ui-secondary" }) });

    const badge = (ok, wait) => el("span", { class: `ui-badge ${ok ? "ui-success" : wait ? "ui-warning" : "ui-outline"}` }, ok ? "fait" : wait ? "en attente" : "à faire");
    const current = P.domaine ? 2 : !tOk ? 0 : !active.length ? 1 : 2;
    const sec = (i, title, ok, wait, body) => el("details", { class: "fold sec", open: i === current },
      el("summary", {}, el("span", { class: "chev" }, "›"), title, el("span", { class: "ui-spacer" }), badge(ok, wait)), el("div", { class: "fbody" }, body));
    const secs = [
      sec(0, "1. Adresse de travail (privée)", tOk, T.publie, secTravail),
      sec(1, "2. Lien pour le client", active.length > 0, false, secPropal),
      sec(2, "3. Mise en ligne sur le domaine du client", P.en_ligne, !!P.domaine, secProd)];

    // ---- mes réglages (repliés) ----
    const domIn = el("input", { class: "ui-input", value: env.domaine || "", placeholder: "ex. mondomaine.com", list: "gsw-doms" });
    const doms = el("datalist", { id: "gsw-doms" }, (env.domaines || []).map((d) => el("option", { value: d.nom })));
    const valSel = el("select", { class: "ui-select" }, Object.entries(env.validations || {}).map(([k, l]) =>
      el("option", { value: k, selected: k === env.validation, disabled: k === "cloudflare" && !env.cloudflare }, l + (k === "cloudflare" && !env.cloudflare ? " (non connecté)" : ""))));
    const agSel = el("select", { class: "ui-select" }, el("option", { value: "" }, "Choisir l'agent…"),
      (env.agents || []).map((a) => el("option", { value: a.path, selected: a.path === env.agent_dns }, a.nom + (a.actif ? "" : " (éteint)"))));
    const agField = el("label", { class: "ui-field", style: `min-width:220px;${env.validation === "agent" ? "" : "display:none"}` }, el("span", { class: "ui-label" }, "Agent"), agSel);
    const saveCfg = async () => {
      agField.style.display = valSel.value === "agent" ? "" : "none";
      if (valSel.value === "agent" && !agSel.value) return;
      try { await ctx.api("config", { method: "PUT", body: { domaine: domIn.value, validation_dns: valSel.value, agent_dns: agSel.value } }); toast("Réglages enregistrés", "ui-success"); load(true); } catch (e) { fail(e); }
    };
    [domIn, valSel, agSel].forEach((x) => x.addEventListener("change", saveCfg));
    const settings = fold(el("span", {}, "Mes réglages de mise en ligne ", env.configure ? null : el("span", { class: "ui-badge ui-warning" }, "à vérifier")), !env.configure || !env.public,
      env.configure ? null : el("span", { class: "ui-small ui-muted" }, "Détectés automatiquement : vérifie-les (ils servent à tous tes projets)."),
      env.public ? null : el("div", { class: "ui-callout ui-warning ui-small" }, `Ton Harness n'est joignable qu'en privé (${env.harness_host}) : tes clients ne verront pas les sites publiés ici. Il faut un serveur public avec un domaine.`),
      el("div", { class: "kv" },
        el("span", {}, "Serveur"), el("span", {}, `${env.harness_host} · IP ${env.ip || "inconnue"}`),
        el("span", {}, "Joker DNS"), el("span", {}, env.domaine ? (env.joker ? `oui (*.${env.domaine})` : "non : un enregistrement par client") : "—")),
      el("div", { class: "ui-row", style: "gap:8px;flex-wrap:wrap;align-items:flex-end" },
        el("label", { class: "ui-field", style: "min-width:200px" }, el("span", { class: "ui-label" }, "Domaine des adresses de travail"), domIn, doms),
        el("label", { class: "ui-field", style: "min-width:260px" }, el("span", { class: "ui-label" }, "Qui fait mes changements DNS"), valSel),
        agField));

    return [head, ...secs, el("div", { class: "ui-row" }, settings, el("span", { class: "ui-spacer" }), recheck)];
  }

  // ---------------- démarrage ----------------
  renderList();
  loadList();
  const onFocus = () => {
    if (document.visibilityState !== "visible") return;
    if (S.view === "liste") loadList();
    else if (!AUTO.size && !(document.activeElement && document.activeElement.matches("textarea,input,select"))) reload();
  };
  document.addEventListener("visibilitychange", onFocus);
  return () => { document.removeEventListener("visibilitychange", onFocus); flush(); };
}
