import type { Lang } from '../i18n/ui';
import type { ProjectImage } from './types';
import built from './themes.json';

/** The Chrome themes: one tab each at /projects/chrome-themes/. To add one:
 *  1. Run `node tools/themes/import.mjs`, which copies its images, version and colors.
 *  2. Add it to the list below. The first theme is the open tab. */
export interface ChromeTheme {
  /** Opens this tab from a link: /projects/chrome-themes/#lane-4 */
  id: string;
  /** Name of the design in the themes repository (designs/<slug>.py) */
  slug: keyof typeof built;
  title: string;
  /** Chrome Web Store links, one per package. Empty until Google approves it: paste the link here and
   *  "coming soon" turns into an install button. */
  store: { light: string; dark: string };
  en: { text: string; scene: string; note?: string };
  es: { text: string; scene: string; note?: string };
}

export const chromeThemes: ChromeTheme[] = [
  {
    id: 'lane-4',
    slug: 'swimming',
    title: 'Lane 4',
    store: { light: 'https://chromewebstore.google.com/detail/lane-4-light/daefmdclcnlghlnjgofmnedbellkaedm', dark: 'https://chromewebstore.google.com/detail/lane-4-dark/ffjnnjnjijjnnbmkckhdeagmfoppbgfo' },
    en: {
      text: 'For swimmers. Freestylers cross every new tab behind a lane rope, in pool blues by day and deep navy by night. In a final, lane 4 belongs to the fastest qualifier.',
      scene: 'swimmers and a lane rope along the bottom of a new tab',
    },
    es: {
      text: 'Para nadadores. En cada pestaña nueva pasan nadadores de estilo libre detrás de un carril, en azules de piscina de día y azul profundo de noche. En una final, el carril 4 es para quien clasificó con el mejor tiempo.',
      scene: 'nadadores y un carril en la parte de abajo de una pestaña nueva',
    },
  },
  {
    id: 'ciudad-blanca',
    slug: 'campus',
    title: 'Ciudad Blanca',
    store: { light: 'https://chromewebstore.google.com/detail/ciudad-blanca-light/hndgbbifmpbokpgpendcfamdjhdcbidm', dark: 'https://chromewebstore.google.com/detail/ciudad-blanca-dark/cfldkeadhipmpjchbjpeopbafienlcjh' },
    en: {
      text: 'A campus of white buildings and trees in the greens of the Universidad Nacional de Colombia, with a faint U and N behind the hills. In the dark version, some windows stay lit.',
      scene: 'white campus buildings, trees and green hills along the bottom of a new tab',
      note: 'Unofficial, with original artwork. Not affiliated with or endorsed by the university.',
    },
    es: {
      text: 'Un campus de edificios blancos y árboles en los verdes de la Universidad Nacional de Colombia, con una U y una N tenues detrás de las montañas. En la versión oscura, algunas ventanas quedan encendidas.',
      scene: 'edificios blancos de un campus, árboles y montañas verdes en la parte de abajo de una pestaña nueva',
      note: 'No oficial, con ilustraciones originales. No está afiliado a la universidad ni cuenta con su respaldo.',
    },
  },
  {
    id: 'ciudad-blanca-wine',
    slug: 'campus-wine',
    title: 'Ciudad Blanca Wine',
    store: { light: 'https://chromewebstore.google.com/detail/ciudad-blanca-wine-light/pfdnfihgnmmmhielkgcddbacpnajifjn', dark: 'https://chromewebstore.google.com/detail/ciudad-blanca-wine-dark/pkpfmbekanpajiaiglfldfpghfabdeaj' },
    en: {
      text: 'The same campus in the university’s wine red. The dark version keeps the red for the toolbar and the hills, and lights the windows in a warm yellow.',
      scene: 'white campus buildings, trees and wine red hills along the bottom of a new tab',
      note: 'Unofficial, with original artwork. Not affiliated with or endorsed by the university.',
    },
    es: {
      text: 'El mismo campus en el rojo vino de la universidad. La versión oscura deja el rojo para la barra y las montañas, y enciende las ventanas en un amarillo cálido.',
      scene: 'edificios blancos de un campus, árboles y montañas rojo vino en la parte de abajo de una pestaña nueva',
      note: 'No oficial, con ilustraciones originales. No está afiliado a la universidad ni cuenta con su respaldo.',
    },
  },
];

export const themeModes = ['light', 'dark'] as const;
type Mode = (typeof themeModes)[number];

const modeNames = { en: { light: 'light', dark: 'dark' }, es: { light: 'versión clara', dark: 'versión oscura' } };

export const packageOf = (theme: ChromeTheme, mode: Mode) => built[theme.slug][mode];
export const themeIcon = (theme: ChromeTheme) => `/projects/chrome-themes/${theme.slug}-icon.webp`;
export const themeImages = (theme: ChromeTheme, lang: Lang): ProjectImage[] =>
  themeModes.map((mode) => ({
    src: `/projects/chrome-themes/${theme.slug}-${mode}.webp`,
    alt: `${theme.title}, ${modeNames[lang][mode]}: ${theme[lang].scene}`,
    width: 1280,
    height: 800,
    device: 'web',
  }));

/** Every theme, for the project's card */
export const chromeThemeImages = (lang: Lang) => chromeThemes.flatMap((theme) => themeImages(theme, lang));
/** True once any theme is in the store */
export const themesInStore = chromeThemes.some((x) => x.store.light || x.store.dark);
