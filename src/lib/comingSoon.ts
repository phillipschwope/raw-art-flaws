/**
 * Site-wide "coming soon" switch.
 *
 * While `true`, the root layout (src/app/layout.tsx) renders only the
 * reduced <ComingSoon /> screen for every route — the header, menu, footer,
 * cursor and the requested page itself are all skipped, regardless of which
 * URL was opened. No page, component, data file or asset is touched or
 * deleted by this: every existing route keeps working exactly as before,
 * it is simply not what gets put on screen while this flag is on.
 *
 * To return to the full site: set this back to `false`. Nothing else needs
 * to change — the normal header, navigation, footer and every page render
 * again immediately, unmodified.
 */
export const COMING_SOON_MODE = true;
