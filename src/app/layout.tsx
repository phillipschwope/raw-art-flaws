import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Archivo, IBM_Plex_Mono } from "next/font/google";

import Header from "@/components/chrome/Header";
import MenuOverlay from "@/components/chrome/MenuOverlay";
import Footer from "@/components/chrome/Footer";
import CustomCursor from "@/components/chrome/CustomCursor";
import { MenuProvider } from "@/components/system/MenuProvider";
import RevealRoot from "@/components/system/RevealRoot";
import PageTransition from "@/components/system/PageTransition";
import ComingSoon from "@/components/system/ComingSoon";
import { site } from "@/data/site";
import { COMING_SOON_MODE } from "@/lib/comingSoon";

import "./globals.css";

/* Two families, no more. A neutral grotesque carries everything that is read,
   a mono carries everything that is looked up. The contrast between 11px
   metadata and a 15rem statement does the work a display face would. */

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  // 600 added solely for the coming-soon brand mark (ComingSoon.module.css),
  // so it can be set at a real semi-bold instance instead of the browser
  // synthesising a fake bold from 500. Nothing else on the site requests
  // 600 — every other element keeps using 400 or 500 exactly as before.
  weight: ["400", "500", "600"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  display: "swap",
  weight: ["400"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://raw-art-flaws.local"),
  title: {
    default: site.title,
    template: `%s — ${site.wordmark}`,
  },
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    type: "website",
    locale: "en",
  },
  // Kept out of search results while the reduced placeholder is the only
  // thing on screen — every URL currently renders the same content, which
  // is not worth indexing under all those paths. Reverts automatically with
  // COMING_SOON_MODE.
  robots: COMING_SOON_MODE ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1f1f1" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
  ],
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-raf-reveal is rendered on the server, not written by a script, so
    // the client markup matches and hydration stays clean. It is only ever
    // removed — never added — at runtime.
    <html lang="en" data-raf-reveal="" className={`${archivo.variable} ${plexMono.variable}`}>
      <head>
        {/* The reveal failsafe is only needed while the reveal machinery
            (RevealRoot, [data-reveal]) is actually in play. The coming-soon
            screen uses neither, so it is skipped along with everything else
            below while COMING_SOON_MODE is on — see src/lib/comingSoon.ts. */}
        {!COMING_SOON_MODE ? (
          <Script id="raf-reveal-failsafe" strategy="beforeInteractive">
            {
              '(function(){var d=document.documentElement;' +
              'var t=setTimeout(function(){d.removeAttribute("data-raf-reveal")},2500);' +
              'window.__rafRevealOk=function(){clearTimeout(t)}})()'
            }
          </Script>
        ) : null}
      </head>
      <body>
        {COMING_SOON_MODE ? (
          /* Reduced placeholder: no header, no menu, no footer, no cursor,
             no page content — every route renders this and only this while
             the flag is on. Flip COMING_SOON_MODE back to `false` and the
             block below (untouched) takes over again exactly as it was. */
          <main id="main">
            <ComingSoon />
          </main>
        ) : (
          <>
            {/* Two independent ways out of the hidden start-state, because content
                must never be hidden by something that is not guaranteed to show it
                again:

                1. scripting disabled — this stylesheet un-hides everything;
                2. scripting enabled but broken (chunk fails, hydration throws) —
                   the failsafe below drops the attribute after 2.5s.

                When the bundle is healthy, RevealRoot calls __rafRevealOk() on
                mount and the reveal animations run exactly as designed. */}
            <noscript>
              <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
            </noscript>

            <a className="rafSkip" href="#main">
              skip to content
            </a>

            <MenuProvider>
              <Header />
              <MenuOverlay />

              <main id="main">
                <PageTransition>{children}</PageTransition>
              </main>

              <Footer />
            </MenuProvider>

            <CustomCursor />
            <RevealRoot />
          </>
        )}
      </body>
    </html>
  );
}
