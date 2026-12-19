# Sito ANAM Dance Company

Sito di **ANAM Dance Company** (Instagram @anamdancecompany): compagnia di danza contemporanea "based in Molise", "Create | Education | Dance Community", direzione artistica Alisia Ialicicco. Posizionamento deciso con l'utente (2026-12-19): prima la COMPAGNIA (produzioni, eventi), poi la FORMAZIONE. Tono artistico/editoriale, tema scuro predefinito, palette nero caldo / avorio / crema / ambra (`src/styles/theme/colors.css`). Logo vero: `src/components/ui/Logo.tsx` (SVG inline, `currentColor`; sorgente `public/assets/img/logo/anam.svg`, vettorializzato con potrace dal JPG dell'utente) usato in header, preloader e footer; favicon `public/favicon.svg`. Molti dati sono segnaposto marcati `da confermare` nei file di `src/data/`: non inventare fatti (date, nomi, premi). Costruito sul template Next.js "Plinth" (pacchetto `plinth-next`): Next.js 16 (App Router), React 19, TypeScript strict, Tailwind CSS 4, GSAP (`@gsap/react`), Lenis per lo scroll fluido.

## Struttura
- Pagine (`src/app/`, URL in italiano, sorgente unica in `src/lib/routes.ts`): `/` home, `/chi-siamo`, `/compagnia`, `/spettacoli` + `/spettacoli/[slug]`, `/eventi` + `/eventi/[slug]` (dati in `news.ts`, nome tecnico), `/formazione` (con orario), `/quote`, `/contatti` (senza modulo, mappa OSM caricata al clic), `/privacy` (testo da far verificare), `404`. Le pagine demo del template sono state eliminate (2026-12-18). Layout globale, metadata e provider in `src/app/layout.tsx` (`lang="it"`).
- **`noindex` attivo** (`robots` nei metadata di `layout.tsx`, commento "PRIMA DEL LANCIO"): toglierlo quando i contenuti sono veri.
- Componenti: `src/components/` → `global/` (Header, Menu, Footer, Reveal), `sections/`, `blocks/`, `ui/` (Button, Image, Icon…), `providers/` (cursore, preloader, scroll fluido, tema, transizioni), `layouts/PageLayout.tsx`.
- Contenuti: `src/data/` (un file per sezione o pagina), segnaposto in italiano da sostituire con quelli veri (recapiti/prezzi/indirizzo chiaramente finti, immagini grigie del template). File chiave: `general.ts` (nome, recapiti, WhatsApp, orari segreteria, dati legali), `site.ts` (testi fissi, social, footer), `services.ts` (discipline), `schedule.ts` (orario settimanale, componente `sections/schedule/WeeklySchedule.tsx` in /corsi), `team.ts`, `pricing.ts`, `faq.ts`, `testimonials.ts`, `shows.ts` e `news.ts` (sorgente unica di elenco + dettaglio: ogni elemento con `slug` genera `/spettacoli/<slug>/` e `/news/<slug>/` via `generateStaticParams`; link con `showPath()`/`newsPath()` di `routes.ts`). `projects.ts` è uno strato di compatibilità per le sezioni della home che deriva da `shows`.
- Utilità: `src/lib/` (`routes.ts` con `BASE_PATH`, `site.ts` con `SITE_URL`, `gsap.ts`, `animations.ts`, `splitText.ts`…). Icone in `src/icons/`.
- Stile: `src/app/globals.css` importa Tailwind e `src/styles/` (`theme/` token `@theme` colori/tipografia/spaziature/layout, `base.css`, `core/` componenti). Font General Sans self-hosted con `next/font/local` (`src/app/fonts/`). SEO: JSON-LD in `src/components/seo/JsonLd.tsx` + `src/lib/seo.ts` (`DanceGroup` nel layout, `Event` solo per elementi con `startDate` ISO certa), immagine di condivisione `public/og.jpg` (`ogDefaults` da spalmare nell'`openGraph` di ogni pagina: Next non fonde quello del layout).
- Config: `next.config.mjs` (`trailingSlash`, `typedRoutes`, `basePath` da `NEXT_PUBLIC_BASE_PATH`), URL pubblico da `NEXT_PUBLIC_SITE_URL`.

## Performance
- Preloader (`src/components/providers/PreloaderProvider.tsx`): intro completa solo alla prima visita della sessione (`sessionStorage`), accelerata (`introTimeScale`), attesa font max 500 ms; saltata con `prefers-reduced-motion`. Niente video di sfondo nel preloader.
- Video (`src/components/ui/Video.tsx`): gli `autoPlay` sono lazy (scaricati e avviati solo vicino al viewport, in pausa fuori); per i video visibili all'apertura (hero) usare `eager`. Video veri: mp4 compressi e brevi, oppure YouTube/Vimeo con `VideoModal`.
- Lenis: scroll fluido della rotella disattivato con `prefers-reduced-motion`.
- Misure: Lighthouse va lanciato su un server che comprime (es. `npx serve out`), non `python3 -m http.server`; lo Speed Index è poco affidabile con le animazioni d'ingresso: guardare il filmstrip.

## Comandi
`npm run dev`, `npm run build` (genera il sito statico in `out/`), `npm run typecheck`, `npm run lint`. Node ≥ 22.12. Gestore pacchetti: npm (`package-lock.json`).

## Hosting (GitHub Pages)
- Export statico: `output: 'export'` e `images.unoptimized` in `next.config.mjs` (niente server: niente API route, server action, middleware, `cookies()`/`headers()`, ottimizzazione immagini). `sitemap.ts` e `robots.ts` hanno `dynamic = 'force-static'`. Pagine dinamiche `[param]` richiedono `generateStaticParams`.
- Deploy: `.github/workflows/pages.yml` a ogni push su `main` (Settings → Pages → Source = "GitHub Actions"). Il workflow ricava dominio e sotto-percorso da `configure-pages` e imposta `NEXT_PUBLIC_SITE_URL` (solo dominio) e `NEXT_PUBLIC_BASE_PATH`. Dominio personalizzato: file `CNAME` nella root (copiato in `out/`).
- Moduli contatti e commenti blog del template: non servono all'utente (niente backend per i form).

## Verifica
Dopo le modifiche: `npm run typecheck` e `npm run lint`; dopo modifiche importanti a stile o routing anche `npm run build`.

## Orchestrazione (sessione principale)
Claude è l'orchestratore; due subagent in `.claude/agents/`: `web-developer` (pagine e componenti TSX, logica, dati, GSAP, SEO, accessibilità, immagini) e `css-expert` (token del tema, `src/styles/`, classi Tailwind, responsive).
- **Fai da solo** i compiti piccoli (≤ ~3 modifiche puntuali, un file, nessuna esplorazione): costa meno di avviare un agente.
- **Delega** i compiti più ampi. Nel prompt passa ciò che sai già (file, righe, componenti, decisioni prese dall'utente) così l'agente non riesplora.
- **Parallelo** solo se i file non si sovrappongono (con Tailwind lo stile sta anche nei TSX: attenzione). Se servono entrambi sullo stesso componente: prima `web-developer` (struttura), poi `css-expert` con i componenti ricevuti.
- **Follow-up** a un agente già usato: SendMessage, non un nuovo avvio (conserva il contesto).
- **Ambiguità**: le domande all'utente le fa l'orchestratore; gli agenti si fermano e propongono opzioni.
- **Chiusura**: esegui la verifica, riassumi all'utente le modifiche. Nessun commit/push senza richiesta.
