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
import { site } from "@/data/site";

import "./globals.css";

/* Two families, no more. A neutral grotesque carries everything that is read,
   a mono carries everything that is looked up. The contrast between 11px
   metadata and a 15rem statement does the work a display face would. */

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  weight: ["400", "500"],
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
  robots: { index: true, follow: true },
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
        <Script id="raf-reveal-failsafe" strategy="beforeInteractive">
          {
            '(function(){var d=document.documentElement;' +
            'var t=setTimeout(function(){d.removeAttribute("data-raf-reveal")},2500);' +
            'window.__rafRevealOk=function(){clearTimeout(t)}})()'
          }
        </Script>
      </head>
      <body>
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
      </body>
    </html>
  );
}
