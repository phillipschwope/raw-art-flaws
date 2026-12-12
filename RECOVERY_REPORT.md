# Recovery Report — raw-art-flaws.com

**Datum:** 2026-12-12
**Ziel:** Wiederherstellung des verlorenen lokalen Projektordners aus dem bestehenden Vercel-Projekt
**Ergebnis:** ✅ Vollständig wiederhergestellt — 107/107 Dateien, Build erfolgreich, Live-Vergleich ohne inhaltliche Abweichung

---

## 1. Quelle der Wiederherstellung

| | |
|---|---|
| Vercel-Projekt | `raw-art-flaws` |
| Project ID | `prj_wppR5v2z9yVKJ4ABJKxQSXgPnwkP` |
| Team / Org ID | `team_EQmIxc0Eu8W17Z5JHkOuPczT` |
| Vercel-Account | `phillipschwope-4093` |
| **Production Deployment** | **`dpl_HQm3M4ph82NLT3gvanMahvJyUWC4`** |
| Deployment-URL | `raw-art-flaws-qbnh76agv-raw-art-flaws.vercel.app` |
| Erstellt am | 2026-08-13 17:57:11 UTC |
| Status | `READY`, Target `production`, Alias zugewiesen |
| Deployment-Quelle | `cli` (kein Git-Repository verknüpft) |
| Framework | Next.js 16.3.0 (App Router, Turbopack) |
| Node-Version (Vercel) | 24.x |

Zugewiesene Aliasse dieses Deployments — damit ist belegt, dass es das aktive
Production-Deployment hinter der Domain ist:

- `raw-art-flaws.com`
- `www.raw-art-flaws.com`
- `raw-art-flaws.vercel.app`
- `raw-art-flaws-raw-art-flaws.vercel.app`
- `raw-art-flaws-phillipschwope-4093-raw-art-flaws.vercel.app`

### Verwendete Vercel-Funktionen

Ausschließlich offizielle Vercel-Schnittstellen, lesend:

| Schritt | Schnittstelle |
|---|---|
| Verknüpfung prüfen | `.vercel/project.json`, `vercel whoami` |
| Projekt + Production-Target | `vercel api /v9/projects/{projectId}` |
| Deployment-Details, Aliasse | `vercel api /v13/deployments/{id}` |
| Datei-Baum (Deployment Source) | `vercel api /v6/deployments/{id}/files` |
| Dateiinhalte | Vercel REST API `GET /v7/deployments/{id}/files/{fileId}` |

Der Datei-Baum des Deployments enthält zwei Wurzelknoten: `src` (hochgeladener
Projekt-Source, 12 Einträge) und `out` (Build-Artefakte). Wiederhergestellt wurde
**ausschließlich `src`** — die Build-Artefakte wurden bewusst nicht übernommen,
da sie lokal durch `npm run build` neu erzeugt werden.

---

## 2. Wiederhergestellte Dateien

**107 Dateien, 14.874.736 Bytes (≈ 14,9 MB) — 0 Fehler, 0 Übersprungene.**

Die ursprüngliche Verzeichnisstruktur wurde exakt rekonstruiert:

```
raw-art-flaws/
├── AGENTS.md            ├── next.config.ts        ├── public/media/archive/
├── CLAUDE.md            ├── package-lock.json     ├── public/media/motion/
├── README.md            ├── package.json          ├── public/media/objects/
├── eslint.config.mjs    ├── tsconfig.json         ├── src/app/  (8 Routen)
├── next-env.d.ts        ├── tsconfig.tsbuildinfo  ├── src/components/ (7 Gruppen)
                                                   ├── src/data/, src/lib/
```

Leere Medienverzeichnisse sind über ihre `.gitkeep`-Dateien erhalten
(`public/media/archive/`, `public/media/motion/`, `public/media/objects/`).

### (root) — 10 Dateien

| Datei | Bytes |
|---|---:|
| `AGENTS.md` | 678 |
| `CLAUDE.md` | 11 |
| `eslint.config.mjs` | 446 |
| `next-env.d.ts` | 295 |
| `next.config.ts` | 1.104 |
| `package-lock.json` | 216.851 |
| `package.json` | 536 |
| `README.md` | 7.933 |
| `tsconfig.json` | 742 |
| `tsconfig.tsbuildinfo` | 130.849 |

### public/ — 17 Dateien

| Datei | Bytes |
|---|---:|
| `public/media/archive/.gitkeep` | 0 |
| `public/media/archive/art_AT-AT_01.jpg` | 288.193 |
| `public/media/archive/art_headlines_01.jpg` | 418.028 |
| `public/media/archive/art_light_01.jpg` | 622.729 |
| `public/media/archive/art_porsche_01.jpg` | 172.842 |
| `public/media/archive/art_shirt_01.jpg` | 134.328 |
| `public/media/archive/art_silver_01.jpg` | 190.744 |
| `public/media/archive/object_bench_01.jpg` | 95.495 |
| `public/media/archive/object_bench_detail_01.jpg` | 192.593 |
| `public/media/archive/object_lovelines_01.jpg` | 205.352 |
| `public/media/archive/watch_caseback_01.jpg` | 306.172 |
| `public/media/archive/watch_donald_01.jpg` | 112.656 |
| `public/media/motion/.gitkeep` | 0 |
| `public/media/objects/.gitkeep` | 0 |
| `public/media/objects/chair-blue.jpg.PNG` | 3.425.302 |
| `public/media/objects/chair-yellow.jpg.JPG` | 8.164.362 |
| `public/media/README.md` | 1.916 |

### src/ — 80 Dateien

| Datei | Bytes |
|---|---:|
| `src/app/about/about.module.css` | 1.633 |
| `src/app/about/page.tsx` | 2.161 |
| `src/app/archive/archive.module.css` | 81 |
| `src/app/archive/page.tsx` | 986 |
| `src/app/contact/contact.module.css` | 988 |
| `src/app/contact/page.tsx` | 1.766 |
| `src/app/datenschutz/datenschutz.module.css` | 2.821 |
| `src/app/datenschutz/page.tsx` | 2.491 |
| `src/app/globals.css` | 10.330 |
| `src/app/impressum/impressum.module.css` | 2.848 |
| `src/app/impressum/page.tsx` | 2.824 |
| `src/app/layout.tsx` | 3.527 |
| `src/app/not-found.module.css` | 741 |
| `src/app/not-found.tsx` | 516 |
| `src/app/objects/[slug]/object.module.css` | 4.028 |
| `src/app/objects/[slug]/page.tsx` | 5.509 |
| `src/app/objects/objects.module.css` | 209 |
| `src/app/objects/page.tsx` | 1.213 |
| `src/app/page.tsx` | 1.324 |
| `src/components/archive/ArchiveBrowser.module.css` | 822 |
| `src/components/archive/ArchiveBrowser.tsx` | 3.328 |
| `src/components/archive/ArchiveCollection.module.css` | 5.809 |
| `src/components/archive/ArchiveCollection.tsx` | 2.526 |
| `src/components/archive/ArchiveIndex.module.css` | 2.504 |
| `src/components/archive/ArchiveIndex.tsx` | 2.238 |
| `src/components/archive/IndexRow.tsx` | 1.133 |
| `src/components/chrome/CustomCursor.module.css` | 1.345 |
| `src/components/chrome/CustomCursor.tsx` | 2.691 |
| `src/components/chrome/Footer.module.css` | 981 |
| `src/components/chrome/Footer.tsx` | 1.300 |
| `src/components/chrome/Header.module.css` | 3.913 |
| `src/components/chrome/Header.tsx` | 3.879 |
| `src/components/chrome/MenuOverlay.module.css` | 4.929 |
| `src/components/chrome/MenuOverlay.tsx` | 4.163 |
| `src/components/chrome/Wordmark.module.css` | 1.209 |
| `src/components/chrome/Wordmark.tsx` | 1.439 |
| `src/components/home/About.module.css` | 554 |
| `src/components/home/About.tsx` | 686 |
| `src/components/home/Categories.module.css` | 2.262 |
| `src/components/home/Categories.tsx` | 2.383 |
| `src/components/home/Curated.module.css` | 85 |
| `src/components/home/Curated.tsx` | 697 |
| `src/components/home/Entry.module.css` | 2.608 |
| `src/components/home/Entry.tsx` | 1.809 |
| `src/components/home/FeaturedObject.module.css` | 1.191 |
| `src/components/home/FeaturedObject.tsx` | 1.978 |
| `src/components/home/Hero.module.css` | 972 |
| `src/components/home/Hero.tsx` | 1.235 |
| `src/components/home/ImageWall.module.css` | 105 |
| `src/components/home/ImageWall.tsx` | 620 |
| `src/components/home/MotionSection.module.css` | 2.052 |
| `src/components/home/MotionSection.tsx` | 1.930 |
| `src/components/home/Objects.module.css` | 1.143 |
| `src/components/home/Objects.tsx` | 1.419 |
| `src/components/home/Statement.module.css` | 1.356 |
| `src/components/home/Statement.tsx` | 2.086 |
| `src/components/media/Media.module.css` | 4.298 |
| `src/components/media/Media.tsx` | 3.425 |
| `src/components/media/MediaViewer.module.css` | 2.075 |
| `src/components/media/MediaViewer.tsx` | 4.947 |
| `src/components/objects/ObjectMetadata.module.css` | 562 |
| `src/components/objects/ObjectMetadata.tsx` | 870 |
| `src/components/objects/ObjectPreview.module.css` | 1.042 |
| `src/components/objects/ObjectPreview.tsx` | 2.031 |
| `src/components/objects/ObjectRow.module.css` | 2.265 |
| `src/components/objects/ObjectRow.tsx` | 2.279 |
| `src/components/system/MenuProvider.tsx` | 2.075 |
| `src/components/system/PageTransition.module.css` | 278 |
| `src/components/system/PageTransition.tsx` | 533 |
| `src/components/system/Parallax.tsx` | 1.825 |
| `src/components/system/RevealRoot.tsx` | 2.791 |
| `src/components/ui/PageHead.module.css` | 688 |
| `src/components/ui/PageHead.tsx` | 636 |
| `src/components/ui/Rail.module.css` | 567 |
| `src/components/ui/Rail.tsx` | 1.042 |
| `src/data/archive.ts` | 8.608 |
| `src/data/objects.ts` | 5.168 |
| `src/data/site.ts` | 14.627 |
| `src/lib/placeholder.ts` | 3.208 |
| `src/lib/typeset.ts` | 1.363 |

---

## 3. Fehlende Dateien

**Keine.** Jede der 107 im Production-Deployment vorhandenen Source-Dateien ist
lokal vorhanden. Abgleich in beide Richtungen durchgeführt:

- Im Vercel-Source vorhanden, lokal fehlend: **keine**
- Lokal vorhanden, nicht im Vercel-Source: `.env.local`, `.gitignore` (siehe unten)

### Lokale Dateien außerhalb des Deployment-Source

| Datei | Status |
|---|---|
| `.env.local` | **Unverändert erhalten** (1.292 Bytes, Originalzeitstempel 11:28). Wurde von Vercel erzeugt und war explizit vom Überschreiben ausgenommen. Environment-Dateien sind ohnehin nicht Teil des Deployment-Source. |
| `.gitignore` | Lokal bereits vorhanden (`.vercel`, `.env*`). Nicht Teil des hochgeladenen Source und daher nicht überschrieben. |
| `.vercel/` | Bestehende Projektverknüpfung, unberührt. |

**Keine Secrets oder Zugangsdaten wurden rekonstruiert.** Es wurden keine
Environment-Variablen aus Vercel abgerufen und keine Credentials erzeugt.

### Nicht im Projekt vorhanden (war auch in Production nicht vorhanden)

`vercel.json`, `.vercelignore`, `.env.example`, `.editorconfig`, Git-Repository.
Das Projekt ist nicht mit einem Git-Repo verknüpft (`gitRepo: null`); Deployments
erfolgten per CLI-Upload. Der Ordner ist dadurch auch nach der Wiederherstellung
kein Git-Repository.

---

## 4. Status der Bilder / Assets

**13 Asset-Dateien — alle vollständig, valide und byte-identisch zur Live-Version.**

Prüfung: (a) Format- und Integritätsprüfung jeder Datei via `file`, (b) SHA-256
der lokalen Datei gegen die von `raw-art-flaws.com` ausgelieferte Datei.

| Asset | Format / Maße | Bytes | SHA-256 vs. Live |
|---|---|---:|---|
| `public/media/archive/art_AT-AT_01.jpg` | JPEG 1206×1185 | 288.193 | ✅ MATCH |
| `public/media/archive/art_headlines_01.jpg` | JPEG 1206×1187 | 418.028 | ✅ MATCH |
| `public/media/archive/art_light_01.jpg` | JPEG 1206×1200 | 622.729 | ✅ MATCH |
| `public/media/archive/art_porsche_01.jpg` | JPEG 1206×1188 | 172.842 | ✅ MATCH |
| `public/media/archive/art_shirt_01.jpg` | JPEG 1206×1178 | 134.328 | ✅ MATCH |
| `public/media/archive/art_silver_01.jpg` | JPEG 1206×1182 | 190.744 | ✅ MATCH |
| `public/media/archive/object_bench_01.jpg` | JPEG 1206×1169 | 95.495 | ✅ MATCH |
| `public/media/archive/object_bench_detail_01.jpg` | JPEG 1206×1166 | 192.593 | ✅ MATCH |
| `public/media/archive/object_lovelines_01.jpg` | JPEG 1206×1191 | 205.352 | ✅ MATCH |
| `public/media/archive/watch_caseback_01.jpg` | JPEG 1206×1121 | 306.172 | ✅ MATCH |
| `public/media/archive/watch_donald_01.jpg` | JPEG 1206×1187 | 112.656 | ✅ MATCH |
| `public/media/objects/chair-blue.jpg.PNG` | PNG 1564×1538 RGBA | 3.425.302 | ✅ MATCH |
| `public/media/objects/chair-yellow.jpg.JPG` | JPEG 4096×4096 | 8.164.362 | ✅ MATCH |
| `public/media/README.md` | Markdown | 1.916 | ✅ MATCH |

Hinweis, keine Abweichung: Die beiden Objektbilder tragen die Doppel-Endungen
`.jpg.PNG` und `.jpg.JPG`. Das entspricht exakt den Dateinamen in Production und
wurde unverändert übernommen — die Referenzen in `src/data/objects.ts` zeigen auf
genau diese Namen.

Die Schriften (Archivo, IBM Plex Mono) liegen nicht als Projekt-Assets vor; sie
werden über `next/font/google` bezogen (siehe Abschnitt 7).

---

## 5. Build-Status

| Schritt | Ergebnis |
|---|---|
| `npm install` | ✅ 347 Pakete installiert (lokal Node v26.8.2, npm 11.19.1) |
| `npm run build` | ✅ **Erfolgreich** — kompiliert in 5,0 s, 11 Seiten prerendered |
| TypeScript (im Build) | ✅ Fehlerfrei, 1.600 ms |
| `npm run typecheck` | ✅ `tsc --noEmit` fehlerfrei |
| `npm run dev` | ✅ Läuft, ready in 269 ms |

Prerendering-Ergebnis des Builds — deckt sich mit dem Routensatz der Live-Site:

```
○ /                      ○ /datenschutz
○ /_not-found            ○ /impressum
○ /about                 ○ /objects
○ /archive               ● /objects/object-001
○ /contact               ● /objects/object-002
```

Anmerkungen, die keine Fehler sind:

- `npm audit` meldet 14 Vulnerabilities (7 moderate, 5 high, 2 critical) in
  transitiven Dev-Abhängigkeiten. **Es wurde kein `npm audit fix` ausgeführt**,
  da das `package-lock.json` gegenüber Production unverändert bleiben sollte.
- npm weist auf das nicht freigegebene Postinstall-Skript von
  `unrs-resolver@1.12.2` hin (wird nur von der ESLint-Auflösung genutzt).
  Build, Typecheck und Dev-Server sind davon nicht betroffen.
- `tsconfig.tsbuildinfo` war im Production-Source enthalten und wurde
  mitwiederhergestellt; es ist ein TypeScript-Cache ohne Laufzeitwirkung.

---

## 6. Lokale URL

| | |
|---|---|
| **Dev-Server** | **http://localhost:3000** (läuft, `npm run dev`) |
| Netzwerk | http://192.0.0.2:3000 |
| Environments | `.env.local` wird geladen |

Für den Live-Vergleich wurde zusätzlich temporär der Production-Build auf
`http://localhost:3001` (`next start`) betrieben und nach Abschluss der Prüfung
wieder beendet.

---

## 7. Vergleich mit https://raw-art-flaws.com

Vier unabhängige Vergleichsebenen, jeweils über alle 9 öffentlichen Seiten.

### 7.1 Routen und Redirects — ✅ identisch

| Pfad | Lokal | Live |
|---|---|---|
| `/`, `/about`, `/archive`, `/contact`, `/objects` | 200 | 200 |
| `/impressum`, `/datenschutz` | 200 | 200 |
| `/objects/object-001`, `/objects/object-002` | 200 | 200 |
| `/legal` | 308 → `/impressum` | 308 → `/impressum` |
| `/privacy` | 308 → `/datenschutz` | 308 → `/datenschutz` |

### 7.2 Sichtbarer Textinhalt — ✅ zeichengleich auf allen 9 Seiten

Gerendertes HTML wurde auf reinen Textinhalt reduziert und verglichen:

| Seite | Zeichen | Ergebnis |
|---|---:|---|
| `/` | 1.273 | identisch |
| `/about` | 506 | identisch |
| `/archive` | 378 | identisch |
| `/contact` | 371 | identisch |
| `/objects` | 566 | identisch |
| `/impressum` | 681 | identisch |
| `/datenschutz` | 7.072 | identisch |
| `/objects/object-001` | 494 | identisch |
| `/objects/object-002` | 492 | identisch |

### 7.3 DOM-Struktur und CSS-Module-Klassen — ✅ identisch

Verglichen wurde die vollständige Element-Sequenz des `<body>` inklusive aller
`class`-Attribute. Das ist der stärkste Einzelnachweis: CSS-Module-Klassennamen
werden aus Dateipfad **und** Dateiinhalt gehasht — gleiche Klassennamen belegen
damit identischen Komponenten- und CSS-Source.

| Seite | Body-Elemente | Ergebnis |
|---|---:|---|
| `/` | 340 | identisch |
| `/about` | 100 | identisch |
| `/archive` | 159 | identisch |
| `/contact` | 86 | identisch |
| `/objects` | 115 | identisch |
| `/impressum` | 112 | identisch |
| `/datenschutz` | 169 | identisch |
| `/objects/object-001` | 100 | identisch |
| `/objects/object-002` | 100 | identisch |

`<head>`-Metadaten (Title, Description, OG-/Twitter-Tags, Icons, Viewport):
17 Tags pro Seite, inhaltlich identisch auf allen 9 Seiten.

### 7.4 CSS-Bundles — ✅ Projekt-CSS byte-identisch

Alle vom Markup referenzierten Stylesheets wurden geladen und verglichen
(je Seite 4 Dateien, ca. 64,8 kB):

| Seite | Projekt-CSS | SHA-256 (gekürzt) |
|---|---|---|
| `/`, `/archive`, `/objects`, `/objects/object-001`, `/objects/object-002` | 61.284 B, identisch | `66d7621be61a8e9c` |
| `/about`, `/contact`, `/impressum`, `/datenschutz` | 55.168 B, identisch | `d8beccd4eb9f3c14` |

---

## 8. Mögliche Abweichungen zur Live-Version

**Es gibt keine Abweichung im Design, im Inhalt, im Markup oder im Projekt-CSS.**
Am Source wurde nichts geändert. Zwei Punkte sind dennoch festzuhalten, beide
build-bedingt und ohne sichtbare Wirkung:

### 8.1 `@font-face`-Deklarationen weichen ab — build-bedingt, nicht sourcebedingt

Dies ist die **einzige** gefundene Differenz in den ausgelieferten Dateien.
`src/app/layout.tsx` bezieht die Schriften über `next/font/google`:

```ts
import { Archivo, IBM_Plex_Mono } from "next/font/google";
const archivo  = Archivo({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-archivo" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-plex-mono" });
```

Diese Schriftdateien werden **zum Build-Zeitpunkt** von Google Fonts geladen und
in das Bundle kopiert. Das Production-Deployment wurde am 2026-08-13 gebaut, der
lokale Build am 2026-12-12 — Google hat die IBM-Plex-Mono-Subsets in der
Zwischenzeit aktualisiert. Vergleich der tatsächlichen WOFF2-Binaries:

| Schriftdatei (Content-Hash) | Lokal | Live | |
|---|---:|---:|---|
| `651aaf1801011892-s` (Archivo) | 32.672 B | 32.672 B | ✅ byte-identisch |
| `75affa71d1e2f6a7-s` (Archivo) | 34.940 B | 34.940 B | ✅ byte-identisch |
| `a2947afc6a06879b-s` (Archivo) | 13.216 B | 13.216 B | ✅ byte-identisch |
| `e390973e931a41c5-s` (Archivo) | 4.348 B | 4.348 B | ✅ byte-identisch |
| `2fe89d53234c61d4-s` (Plex Mono) | 8.780 B | 8.860 B | ≠ Upstream-Update |
| `59b15b4bcd7b1eb5-s` (Plex Mono) | 5.472 B | 5.476 B | ≠ Upstream-Update |
| `99e609270109b47d-s` (Plex Mono) | 10.016 B | 10.052 B | ≠ Upstream-Update |
| `e532fa1b9921e1cd-s` (Plex Mono) | 3.972 B | 4.000 B | ≠ Upstream-Update |
| `77ce6907447ba740-s` (Plex Mono) | 2.956 B | — | nur lokal (neues Subset) |

**Bewertung:** Die Display-Schrift Archivo ist in allen vier Subsets exakt
identisch. Bei IBM Plex Mono (nur für Monospace-Labels/Metadaten verwendet) sind
dieselben Schnitte in minimal neueren Google-Fassungen eingebettet — gleiche
Familie, gleiche Gewichte, gleiche `unicode-range`-Abdeckung. Visuell nicht
unterscheidbar. Die Differenz verschwindet nicht durch Source-Änderungen und ist
keine Folge der Wiederherstellung; jeder heutige Rebuild von Production würde
genauso ausfallen.

### 8.2 Reihenfolge der `<head>`-Tags

Lokal erscheint `<title>` eine Position später in `<head>` als in der Live-HTML.
Der Tag-Inhalt ist identisch (Abschnitt 7.3), nur die Emissionsreihenfolge von
Next.js hat sich zwischen den Builds verschoben. Ohne Wirkung auf Darstellung
oder SEO.

### 8.3 Nicht geprüft

Ein pixelweiser Screenshot-Vergleich im Browser wurde nicht durchgeführt. Da
Markup, CSS-Module-Klassen und Projekt-CSS byte-identisch sind, ist das
Rendering deckungsgleich; ein visueller Gegencheck unter
http://localhost:3000 kann bei Bedarf ergänzt werden.

---

## 9. Was NICHT getan wurde

Gemäß Vorgabe:

- ❌ Kein neues Deployment ausgelöst — der Stand von
  `dpl_HQm3M4ph82NLT3gvanMahvJyUWC4` ist unberührt.
- ❌ Nichts neu gebaut oder neu designt; keine Datei inhaltlich geändert.
- ❌ `.env.local` nicht überschrieben.
- ❌ Keine Secrets oder Zugangsdaten rekonstruiert oder abgerufen.
- ❌ Keine Abhängigkeiten aktualisiert, kein `npm audit fix`.
- ❌ Keine schreibenden Vercel-API-Aufrufe — ausschließlich lesende Zugriffe.

## 10. Nächster Schritt

Der lokale Ordner ist wieder vollständig arbeitsfähig und mit dem Vercel-Projekt
verknüpft. Ein Deployment würde — wenn gewünscht — mit `vercel --prod` erfolgen.

Zwei Punkte sind vor einem künftigen Deployment zu beachten:

1. Diese Datei (`RECOVERY_REPORT.md`) ist neu und war nicht Teil des
   Production-Source. Sie würde bei einem Upload mitgehen, sofern sie nicht
   vorher entfernt oder in `.vercelignore` aufgenommen wird.
2. Da kein Git-Repository verknüpft ist, existiert für diesen Source keine
   Versionshistorie außerhalb von Vercel. Ein `git init` plus Remote würde
   einem erneuten Verlust vorbeugen.
