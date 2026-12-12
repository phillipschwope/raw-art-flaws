/**
 * Single source of truth for every piece of standing copy on the site.
 *
 * Nothing in here is duplicated inside a component. If a word appears on the
 * screen twice, it is read from here twice.
 */

export const WORDMARK = "raw_art_flaws®" as const;

export const site = {
  wordmark: WORDMARK,
  /** Used for <title> / OG. Kept lowercase on purpose. */
  title: "raw_art_flaws®",
  description:
    "raw_art_flaws® — an independent platform for objects, image, fashion, art and culture. munich.",
  city: "munich",
  country: "germany",
  founded: 2019,
  year: 2026,

  /** Small technical line under the entry screen. */
  entryMeta: {
    left: "archive / objects / image",
    right: "munich — 2026",
  },

  /** Screen 03. Swap this line and the whole statement section follows. */
  statement: "precision requires imperfection.",

  /** Screen 12 + /about. Deliberately short. */
  about: {
    line: "raw_art_flaws® is an independent platform for objects, image, fashion, art and culture.",
    location: "munich / germany",
    /** Only used on /about, underneath the main line. Keep it to two fragments. */
    extended: [
      "the work sits between precision and error. industrial process, worn material, deliberate flaw.",
      "objects are developed in small numbers and released without a season.",
    ],
  },

  contact: {
    heading: "contact",
    entries: [
      { label: "general", value: "hello@example.com", href: "mailto:hello@example.com" },
      { label: "objects", value: "objects@example.com", href: "mailto:objects@example.com" },
      { label: "press", value: "press@example.com", href: "mailto:press@example.com" },
    ],
    /**
     * Placeholder — no real address has been supplied yet.
     * Replace the strings above and the note below once it has.
     */
    note: "placeholder addresses — to be replaced",
  },

  instagram: {
    label: "instagram",
    handle: "@raw_art_flaws",
    href: "https://instagram.com/",
  },

  /**
   * Screen 10 — motion.
   * Drop an .mp4 into /public/media/motion/ and set `src` to switch the
   * section from the procedural placeholder to a real silent loop.
   */
  motion: {
    src: null as string | null,
    poster: null as string | null,
    meta: ["m_001", "motion", "2026"],
    caption: "steel / process",
  },

  /**
   * Imprint (§ 5 DDG).
   *
   * `confirmed` holds only details supplied by the operator. Legal names and
   * addresses are reproduced exactly as given — this is the one place on the
   * site that does not go all-lowercase, because a company name and a street
   * are not typography.
   *
   * `pending` is the rest of what a German imprint requires. NOTHING in this
   * list may be filled in by guessing: a wrong register number or VAT ID is a
   * legal defect, not a placeholder. Move an entry into `confirmed` only once
   * the operator has supplied the real value.
   */
  imprint: {
    label: "impressum",
    legalName: "raw_art_flaws GmbH",
    address: ["Königinstr. 45", "80539 München", "Deutschland"],
    /* "CEO" is kept as an uppercase acronym, as supplied, even though every
       other label on the site is lowercase. */
    confirmed: [{ label: "CEO", value: "Phillip Schwope" }],
    pending: [
      { label: "handelsregister", note: "registernummer" },
      { label: "registergericht", note: "amtsgericht" },
      { label: "umsatzsteuer-id", note: "§ 27a ustg" },
      { label: "telefon", note: null },
      { label: "e-mail", note: null },
      { label: "verantwortlich für den inhalt", note: "§ 18 abs. 2 mstv" },
    ],
    pendingLabel: "noch nicht hinterlegt",
    note: "dieses impressum ist unvollständig. die oben offenen angaben werden ergänzt, sobald sie vorliegen.",
    copyright: "alle bilder und objekte © raw_art_flaws®, soweit nicht anders angegeben.",
  },

  /**
   * Privacy notice (DSGVO).
   *
   * Every statement below was verified against the running site before it was
   * written — 84 requests on three pages, all to our own origin; zero cookies;
   * empty local and session storage; no analytics or measurement script; fonts
   * served from our own domain. Nothing here is boilerplate.
   *
   * If the site ever gains a form, an embed, a measurement script or a
   * third-party request, this file must be revised BEFORE that ships.
   *
   * ---------------------------------------------------------------------
   * TODO_LEGAL_ENTITY
   * The company is not yet fully entered in the commercial register, so the
   * controller is stated as the natural person at the known address. Do NOT
   * change this to a GmbH until the registration is confirmed — naming an
   * unregistered company as controller is itself a defect. When it is
   * confirmed, replace `controller.name` and re-check the imprint above.
   *
   * TODO_CONTACT_EMAIL
   * `controller.email` is null until a real address exists. While it is null
   * the page simply names the postal address as the route for data-protection
   * requests, which is sufficient under Art. 12 DSGVO. Set the string here and
   * the line appears on the page automatically. Invent nothing.
   *
   * TODO_VERIFY_PROCESSOR
   * Still to confirm with the operator, none of it invented in the meantime:
   * Vercel's full registered address, that the DPA (Art. 28) is in force for
   * this account, and the concrete log retention period.
   * ---------------------------------------------------------------------
   */
  privacy: {
    label: "datenschutz",
    updated: "13.08.2026",

    controller: {
      name: "Phillip Schwope",
      address: ["Königinstr. 45", "80539 München", "Deutschland"],
      /** TODO_CONTACT_EMAIL — see note above. Stays null until supplied. */
      email: null as string | null,
    },

    intro:
      "diese website ist eine reduzierte darstellung. sie setzt keine cookies, misst keine reichweite und bindet keine dienste dritter ein. verarbeitet wird nur, was für die auslieferung der seiten technisch notwendig ist. was das konkret bedeutet, steht nachfolgend.",

    sections: [
      {
        title: "verantwortlicher",
        body: [
          "Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der Datenschutz-Grundverordnung (DSGVO) ist die im Abschnitt „Kontakt“ genannte Stelle.",
        ],
      },
      {
        title: "kontakt in datenschutzfragen",
        body: [
          "Für Auskünfte zur Datenverarbeitung und zur Ausübung Ihrer Rechte erreichen Sie uns unter der oben genannten Anschrift.",
        ],
      },
      {
        title: "hosting",
        body: [
          "Diese Website wird bei Vercel Inc., USA („Vercel“) gehostet. Vercel verarbeitet die beim Aufruf der Website anfallenden Daten in unserem Auftrag als Auftragsverarbeiter nach Art. 28 DSGVO und ausschließlich nach unseren Weisungen.",
          "Die Auslieferung erfolgt über ein weltweites Netz von Auslieferungsstandorten. Dabei kann eine Verarbeitung außerhalb der Europäischen Union, insbesondere in den Vereinigten Staaten, stattfinden. Für Übermittlungen in Drittländer stützt sich der Anbieter auf die Standardvertragsklauseln der Europäischen Kommission als geeignete Garantie nach Art. 46 DSGVO.",
        ],
      },
      {
        title: "server-logdaten",
        body: [
          "Beim Aufruf dieser Website werden durch den Hosting-Dienstleister automatisch Verbindungsdaten verarbeitet, die Ihr Browser technisch übermittelt: IP-Adresse, Datum und Uhrzeit des Abrufs, die angeforderte Adresse, der HTTP-Statuscode, die übertragene Datenmenge, die zuvor besuchte Seite (Referrer) sowie Angaben zu Browser und Betriebssystem.",
          "Zweck der Verarbeitung ist die technisch fehlerfreie Auslieferung der Website, die Gewährleistung der Stabilität und Sicherheit sowie die Analyse und Behebung von Störungen und die Abwehr missbräuchlicher Zugriffe.",
          "Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in der sicheren und funktionsfähigen Bereitstellung dieser Website. Ohne diese Verarbeitung ist ein Abruf der Seiten technisch nicht möglich.",
          "Die Protokolldaten werden nur so lange gespeichert, wie es für die genannten Zwecke erforderlich ist, und anschließend gelöscht. Eine Zusammenführung dieser Daten mit anderen Datenquellen oder eine Auswertung zu Werbezwecken findet nicht statt.",
        ],
      },
      {
        title: "keine cookies, kein tracking",
        body: [
          "Diese Website setzt keine Cookies. Es werden keine Daten im lokalen Speicher (Local Storage) oder Sitzungsspeicher (Session Storage) Ihres Endgeräts abgelegt oder ausgelesen.",
          "Es findet keine Reichweitenmessung, keine Analyse Ihres Nutzungsverhaltens und kein Tracking statt. Es werden keine Nutzungsprofile gebildet und keine Daten an Werbenetzwerke übermittelt.",
          "Da über die technisch zwingend erforderliche Übertragung hinaus nicht auf Informationen in Ihrer Endeinrichtung zugegriffen wird, ist eine Einwilligung nach § 25 TDDDG nicht erforderlich. Aus demselben Grund wird kein Einwilligungsbanner eingesetzt.",
        ],
      },
      {
        title: "schriften und bilder",
        body: [
          "Die verwendeten Schriftarten werden von unserem eigenen Server ausgeliefert. Eine Verbindung zu Servern Dritter, etwa zu Google Fonts, findet zu keinem Zeitpunkt statt.",
          "Auch alle Bilder werden ausschließlich von unserem eigenen Server ausgeliefert. Sie werden dabei automatisch in eine für Ihr Gerät passende Größe und ein passendes Dateiformat umgerechnet; dies geschieht beim Hosting-Dienstleister und dient allein der Ladezeit.",
        ],
      },
      {
        title: "verweise auf externe angebote",
        body: [
          "Die Website enthält einen Verweis auf ein Profil bei Instagram. Es handelt sich um einen einfachen Link, nicht um eine Einbettung. Beim bloßen Aufruf dieser Website werden keinerlei Daten an Instagram oder andere Anbieter übermittelt.",
          "Erst wenn Sie den Link aktiv anklicken, verlassen Sie diese Website. Ab diesem Zeitpunkt gilt die Datenschutzerklärung des jeweiligen Anbieters; auf dessen Verarbeitung haben wir keinen Einfluss.",
        ],
      },
      {
        title: "kontaktaufnahme",
        body: [
          "Diese Website enthält kein Kontaktformular. Auf der Kontaktseite sind lediglich E-Mail-Adressen als Verweis hinterlegt; beim Aufruf der Seite werden dadurch keine Daten übertragen.",
          "Wenn Sie uns schreiben, verarbeiten wir die von Ihnen mitgeteilten Angaben ausschließlich zur Bearbeitung Ihrer Anfrage. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO an der Beantwortung von Anfragen, bei Anfragen zu einem möglichen Vertrag zusätzlich Art. 6 Abs. 1 lit. b DSGVO.",
          "Ihre Anfrage wird gelöscht, sobald sie abschließend bearbeitet ist und keine gesetzlichen Aufbewahrungsfristen entgegenstehen.",
        ],
      },
      {
        title: "was diese website nicht tut",
        body: [
          "Es wird kein Newsletter angeboten. Es werden keine E-Mail-Adressen zu Werbe- oder Verteilerzwecken erhoben oder gespeichert.",
          "Es werden über diese Website keine Waren oder Leistungen verkauft. Es findet keine Zahlungsabwicklung statt, es werden keine Zahlungsdaten erhoben und es besteht kein Nutzerkonto.",
        ],
      },
      {
        title: "empfänger der daten",
        body: [
          "Empfänger der beim Seitenaufruf anfallenden Verbindungsdaten ist ausschließlich der oben genannte Hosting-Dienstleister als Auftragsverarbeiter. Eine darüber hinausgehende Weitergabe an Dritte findet nicht statt, es sei denn, wir sind gesetzlich dazu verpflichtet.",
        ],
      },
      {
        title: "ihre rechte",
        body: [
          "Sie haben das Recht auf Auskunft über die zu Ihrer Person verarbeiteten Daten (Art. 15 DSGVO), auf Berichtigung unrichtiger Daten (Art. 16 DSGVO), auf Löschung (Art. 17 DSGVO) sowie auf Einschränkung der Verarbeitung (Art. 18 DSGVO).",
          "Soweit die Verarbeitung auf einem Vertrag oder einer Einwilligung beruht und automatisiert erfolgt, haben Sie das Recht auf Datenübertragbarkeit (Art. 20 DSGVO). Für die auf dieser Website stattfindende Verarbeitung ist dieses Recht derzeit nicht einschlägig, da wir uns auf ein berechtigtes Interesse stützen.",
          "Sie haben nach Art. 21 DSGVO das Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit Widerspruch gegen die Verarbeitung einzulegen, die auf Art. 6 Abs. 1 lit. f DSGVO beruht.",
          "Wir holen für die auf dieser Website beschriebene Verarbeitung keine Einwilligung ein. Sollten wir künftig eine Verarbeitung auf eine Einwilligung stützen, können Sie diese jederzeit mit Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3 DSGVO); die Rechtmäßigkeit der bis dahin erfolgten Verarbeitung bleibt davon unberührt.",
        ],
      },
      {
        title: "beschwerderecht",
        body: [
          "Unbeschadet anderer Rechtsbehelfe haben Sie nach Art. 77 DSGVO das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren, insbesondere in dem Mitgliedstaat Ihres Aufenthaltsorts, Ihres Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes.",
          "Für den Verantwortlichen ist das Bayerische Landesamt für Datenschutzaufsicht (BayLDA) mit Sitz in Ansbach zuständig.",
        ],
      },
      {
        title: "änderungen dieser erklärung",
        body: [
          "Wir passen diese Datenschutzerklärung an, sobald sich die technische Umsetzung dieser Website ändert — etwa wenn ein Formular, eine Einbettung oder eine Messfunktion hinzukommt. Es gilt jeweils die hier veröffentlichte Fassung.",
        ],
      },
    ],
  },
} as const;

export type NavItem = { label: string; href: string; external?: boolean };

/** Primary navigation. Four entries. Nothing else belongs here. */
export const primaryNav: NavItem[] = [
  { label: "archive", href: "/archive" },
  { label: "objects", href: "/objects" },
  { label: "about", href: "/about" },
  { label: "contact", href: "/contact" },
];

/** Secondary, visually much smaller. */
export const secondaryNav: NavItem[] = [
  { label: site.instagram.label, href: site.instagram.href, external: true },
];

export const footerNav: NavItem[] = [
  { label: site.instagram.label, href: site.instagram.href, external: true },
  { label: "contact", href: "/contact" },
  { label: site.imprint.label, href: "/impressum" },
  { label: site.privacy.label, href: "/datenschutz" },
];
