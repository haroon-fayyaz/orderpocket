/** Canonical host comes from `site` in astro.config.mjs (GitHub Pages or custom domain). */

export const appName = 'OrderPocket';

export const appTagline =
  'Turn scattered chat orders into records you own — offline on your phone.';

export const playStoreUrl =
  'https://play.google.com/store/apps/details?id=com.tactilelogic.orderpocket';

export const playStorePackage = 'com.tactilelogic.orderpocket';

/**
 * Official App Store listing URL — set when the app is live on the App Store.
 * When undefined, download buttons show the App Store badge as “Coming soon”.
 */
export const appStoreUrl = 'https://apps.apple.com/app/id6840420092';

export const appStoreAvailable = Boolean(appStoreUrl);

/** Public Google Form for support requests (must be publicly accessible). */
export const supportFormUrl =
  'https://forms.gle/RiysRQn6vVAhdvea8';

export const brand = {
  primary: '#A97142',
  primaryLight: '#FFE8D6',
  primaryDark: '#3A2010',
  background: '#FFFBF8',
  surface: '#FFFFFF',
  surfaceMuted: '#F5F5F5',
  text: '#1C1B1F',
  textMuted: '#49454F',
  border: '#E8E8E8',
  iconBg: '#F5EDE6',
} as const;