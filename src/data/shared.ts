import type { Certification, ProjectImage, TechGroup } from './types';

/** Language-neutral data shared by the EN and ES versions. */

export const contact = {
  email: 'luisvarela2002@gmail.com',
  linkedin: 'https://www.linkedin.com/in/luisvare-la/',
  github: 'https://github.com/LuisVarel4',
};

/** CV files live in public/cv/. Set a value to '' to hide that download. */
export const cv = {
  en: '/cv/Luis-Varela-CV-EN.pdf',
  es: '/cv/Luis-Varela-CV-ES.pdf',
};

/** Profiles linked from the hobbies section. */
export const hobbyLinks = {
  swimcloud: 'https://www.swimcloud.com/swimmer/3605581/',
  chess: 'https://www.chess.com/member/slavorck',
  codeforces: 'https://codeforces.com/profile/SLAVORCK',
};

/** Pages on other sites that mention Luis by full name. Also listed in the structured data. */
export const mentions = {
  unalAscun2026: {
    title: 'Talento, disciplina y orgullo UNAL en los Juegos Nacionales Universitarios ASCUN 2026',
    url: 'https://bienestaruniversitario.medellin.unal.edu.co/talento-disciplina-y-orgullo-unal-en-los-juegos-nacionales-universitarios-ascun-2026',
  },
  ascunResults2026: {
    title: '50 mts Pecho Masculina Universitaria · XXXIII Juegos Universitarios Nacionales ASCUN 2026',
    url: 'https://nacional2026.ascundeportes.org/fase/esquema/3/fase/9821',
  },
  waterPolo2022: {
    title: 'Polo Acuático Masculino · Universidad Nacional de Colombia Sede Medellín · XXIX Juegos Universitarios Nacionales Cali 2022',
    url: 'https://nacional2022.ascundeportes.org/equipo/equipo/306162',
  },
};

/** Tech names are the same in both languages, only the group titles are translated. */
export const techItems = {
  mobile: [
    { name: 'Flutter', icon: 'simple-icons:flutter' },
    { name: 'Dart', icon: 'simple-icons:dart' },
    { name: 'Kotlin', icon: 'simple-icons:kotlin' },
    { name: 'React Native', icon: 'simple-icons:react' },
    { name: 'FlutterFlow', icon: 'lucide:layers' },
    { name: 'Firebase', icon: 'simple-icons:firebase' },
    { name: 'PWA', icon: 'simple-icons:pwa' },
  ],
  frontend: [
    { name: 'React', icon: 'simple-icons:react' },
    { name: 'Vue.js', icon: 'simple-icons:vuedotjs' },
    { name: 'Svelte', icon: 'simple-icons:svelte' },
    { name: 'Next.js', icon: 'simple-icons:nextdotjs' },
    { name: 'Astro', icon: 'simple-icons:astro' },
    { name: 'TypeScript', icon: 'simple-icons:typescript' },
    { name: 'JavaScript', icon: 'simple-icons:javascript' },
    { name: 'Tailwind CSS', icon: 'simple-icons:tailwindcss' },
    { name: 'Figma', icon: 'simple-icons:figma' },
  ],
  backend: [
    { name: 'Node.js', icon: 'simple-icons:nodedotjs' },
    { name: 'Laravel', icon: 'simple-icons:laravel' },
    { name: 'Django', icon: 'simple-icons:django' },
    { name: 'PHP', icon: 'simple-icons:php' },
    { name: 'Python', icon: 'simple-icons:python' },
    { name: 'Java', icon: 'simple-icons:openjdk' },
    { name: 'Rust', icon: 'simple-icons:rust' },
    { name: 'REST APIs', icon: 'lucide:network' },
    { name: 'Microservices', icon: 'lucide:webhook' },
  ],
  data: [
    { name: 'PostgreSQL', icon: 'simple-icons:postgresql' },
    { name: 'MySQL', icon: 'simple-icons:mysql' },
    { name: 'Redis', icon: 'simple-icons:redis' },
    { name: 'DynamoDB', icon: 'simple-icons:amazondynamodb' },
    { name: 'Supabase', icon: 'simple-icons:supabase' },
    { name: 'Snowflake', icon: 'simple-icons:snowflake' },
  ],
  devops: [
    { name: 'AWS', icon: 'simple-icons:amazonwebservices' },
    { name: 'Google Cloud', icon: 'simple-icons:googlecloud' },
    { name: 'Cloudflare', icon: 'simple-icons:cloudflare' },
    { name: 'Docker', icon: 'simple-icons:docker' },
    { name: 'Kubernetes', icon: 'simple-icons:kubernetes' },
    { name: 'Linux', icon: 'simple-icons:linux' },
    { name: 'Nginx', icon: 'simple-icons:nginx' },
    { name: 'GitHub Actions', icon: 'simple-icons:githubactions' },
    { name: 'Jenkins', icon: 'simple-icons:jenkins' },
    { name: 'Prometheus', icon: 'simple-icons:prometheus' },
    { name: 'Grafana', icon: 'simple-icons:grafana' },
    { name: 'Backstage', icon: 'simple-icons:backstage' },
  ],
  securityAi: [
    { name: 'Fortinet', icon: 'simple-icons:fortinet' },
    { name: 'WireGuard', icon: 'simple-icons:wireguard' },
    { name: 'AWS IAM', icon: 'lucide:key-round' },
    { name: 'Vuln. assessment', icon: 'lucide:shield-check' },
    { name: 'Claude', icon: 'simple-icons:claude' },
    { name: 'Cursor', icon: 'simple-icons:cursor' },
    { name: 'GitHub Copilot', icon: 'simple-icons:githubcopilot' },
    { name: 'MCP', icon: 'simple-icons:modelcontextprotocol' },
  ],
} satisfies Record<string, TechGroup['items']>;

/** Certification names stay in their original language (as issued). Dates are YYYY-MM. */
export const certifications: Certification[] = [
  {
    name: 'Introduction to subagents',
    issuer: 'Anthropic',
    date: '2026-11',
    icon: 'simple-icons:anthropic',
  },
  {
    name: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic',
    date: '2026-11',
    icon: 'simple-icons:anthropic',
  },
  {
    name: 'Claude Code 101',
    issuer: 'Anthropic',
    date: '2026-11',
    icon: 'simple-icons:anthropic',
  },
  {
    name: 'Claude Platform 101',
    issuer: 'Anthropic',
    date: '2026-11',
    icon: 'simple-icons:anthropic',
  },
  {
    name: 'AI Fluency for Builders',
    issuer: 'Anthropic',
    date: '2026-11',
    icon: 'simple-icons:anthropic',
  },
  {
    name: 'AI Capabilities and Limitations',
    issuer: 'Anthropic',
    date: '2026-11',
    icon: 'simple-icons:anthropic',
  },
  {
    name: 'Fortinet Certified Fundamentals Cybersecurity',
    issuer: 'Fortinet',
    date: '2025-11',
    icon: 'simple-icons:fortinet',
  },
  {
    name: 'Fortinet NSE 2 Certified in Cybersecurity',
    issuer: 'Fortinet',
    date: '2025-11',
    icon: 'simple-icons:fortinet',
  },
  {
    name: 'Fortinet NSE 1 Certified in Cybersecurity',
    issuer: 'Fortinet',
    date: '2025-11',
    icon: 'simple-icons:fortinet',
  },
  {
    name: 'Technical Introduction to Cybersecurity 3.0',
    issuer: 'Fortinet',
    date: '2025-11',
    icon: 'lucide:shield',
  },
  {
    name: 'Introduction to the Threat Landscape 3.0',
    issuer: 'Fortinet',
    date: '2025-11',
    icon: 'lucide:shield-alert',
  },
  {
    name: 'AWS Academy Cloud Security Foundations',
    issuer: 'AWS Academy',
    date: '2025-08',
    icon: 'lucide:cloud-cog',
  },
  {
    name: 'AWS Academy Cloud Foundations',
    issuer: 'AWS Academy',
    date: '2025-05',
    icon: 'lucide:cloud',
  },
  {
    name: 'Introducción a las habilidades profesionales en análisis de datos',
    issuer: 'LinkedIn',
    icon: 'simple-icons:linkedin',
  },
];

/** Alt texts are translated, so each screenshot carries both languages. */
type Shot = Omit<ProjectImage, 'alt'> & { alt: { en: string; es: string } };

const localize = (shots: Shot[], lang: 'en' | 'es'): ProjectImage[] =>
  shots.map((shot) => ({ ...shot, alt: shot.alt[lang] }));

/** SIGAP screenshots (public/projects/sigap/, WebP). Third-party names and emails are blurred. */
const sigapShots: Shot[] = [
  { src: '/projects/sigap/web2.webp', device: 'web', width: 1600, height: 810,
    alt: { en: 'Cafeteria panel: live dashboard with sold, redeemed and available lunches', es: 'Panel de la cafetería: tablero en vivo con almuerzos vendidos, canjeados y disponibles' } },
  { src: '/projects/sigap/mobile3.webp', device: 'mobile', width: 405, height: 831,
    alt: { en: 'Buyer app: today\'s menu with the student discount applied', es: 'App del comprador: menú del día con el descuento del estudiante aplicado' } },
  { src: '/projects/sigap/web3.webp', device: 'web', width: 1600, height: 818,
    alt: { en: 'Cafeteria panel: QR ticket scanner with manual code entry', es: 'Panel de la cafetería: escáner de tickets QR con ingreso manual del código' } },
  { src: '/projects/sigap/mobile5.webp', device: 'mobile', width: 410, height: 828,
    alt: { en: 'Buyer app: QR ticket to show at the cashier', es: 'App del comprador: ticket QR para presentar en la caja' } },
  { src: '/projects/sigap/web4.webp', device: 'web', width: 1600, height: 814,
    alt: { en: 'Cafeteria panel: sales and redemption analytics', es: 'Panel de la cafetería: analítica de ventas y canjes' } },
  { src: '/projects/sigap/mobile4.webp', device: 'mobile', width: 416, height: 835,
    alt: { en: 'Buyer app: order history with ticket status', es: 'App del comprador: historial de pedidos con el estado de cada ticket' } },
  { src: '/projects/sigap/web1.webp', device: 'web', width: 1600, height: 808,
    alt: { en: 'Cafeteria panel: menu management with capacity and sales', es: 'Panel de la cafetería: gestión de menús con capacidad y ventas' } },
  { src: '/projects/sigap/mobile1.webp', device: 'mobile', width: 405, height: 833,
    alt: { en: 'Buyer app: passwordless sign-in with an email code', es: 'App del comprador: inicio de sesión sin contraseña con código al correo' } },
  { src: '/projects/sigap/web5.webp', device: 'web', width: 1600, height: 818,
    alt: { en: 'Cafeteria panel: user roles and discounts (names blurred)', es: 'Panel de la cafetería: roles y descuentos de usuarios (nombres difuminados)' } },
  { src: '/projects/sigap/mobile2.webp', device: 'mobile', width: 416, height: 828,
    alt: { en: 'Buyer app: profile with role and discount', es: 'App del comprador: perfil con rol y descuento' } },
];

export const sigapImages = (lang: 'en' | 'es') => localize(sigapShots, lang);

/** Pounce screenshots (public/projects/pounce/, WebP with the phone frame baked in). */
const pounceShots: Shot[] = [
  { src: '/projects/pounce/pounce1.webp', device: 'mobile', width: 580, height: 1204,
    alt: { en: 'Welcome screen: how to film and measure a jump', es: 'Pantalla de bienvenida: cómo grabar y medir un salto' } },
  { src: '/projects/pounce/pounce2.webp', device: 'mobile', width: 580, height: 1204,
    alt: { en: 'Home: personal best, animal rank and jumps this week', es: 'Inicio: mejor marca, rango animal y saltos de la semana' } },
  { src: '/projects/pounce/pounce6.webp', device: 'mobile', width: 580, height: 1204,
    alt: { en: 'Measure: in-browser camera with a framing guide for the feet', es: 'Medir: cámara en el navegador con guía para encuadrar los pies' } },
  { src: '/projects/pounce/pounce7.webp', device: 'mobile', width: 580, height: 1204,
    alt: { en: 'Frame-by-frame takeoff and landing markers with air time', es: 'Marcadores de despegue y aterrizaje cuadro a cuadro con el tiempo de vuelo' } },
  { src: '/projects/pounce/pounce3.webp', device: 'mobile', width: 580, height: 1204,
    alt: { en: 'Jump details: height, air time, frame rate and note', es: 'Detalle del salto: altura, tiempo de vuelo, cuadros por segundo y nota' } },
  { src: '/projects/pounce/pounce4.webp', device: 'mobile', width: 580, height: 1204,
    alt: { en: 'Progress: animal ranks and jump history with PR badges', es: 'Progreso: rangos animales e historial de saltos con insignias de récord' } },
  { src: '/projects/pounce/pounce5.webp', device: 'mobile', width: 580, height: 1204,
    alt: { en: 'Stats: best jump, average, improvement and consistency', es: 'Estadísticas: mejor salto, promedio, mejora y consistencia' } },
];

export const pounceImages = (lang: 'en' | 'es') => localize(pounceShots, lang);

/** Hydrodrag desktop app screenshots (public/projects/hydrodrag/, WebP). */
const hydrodragShots: Shot[] = [
  { src: '/projects/hydrodrag/hydro1.webp', device: 'web', width: 1600, height: 900,
    alt: { en: 'Glide with the head up: surface heatmap, force arrows and drag per body segment', es: 'Deslizamiento con la cabeza arriba: mapa de calor, flechas de fuerza y resistencia por segmento' } },
  { src: '/projects/hydrodrag/hydro2.webp', device: 'web', width: 1600, height: 900,
    alt: { en: 'Arms pressing down near the surface, with the drag vs. speed curve and view options', es: 'Brazos presionando hacia abajo cerca de la superficie, con la curva de resistencia y velocidad y las opciones de vista' } },
  { src: '/projects/hydrodrag/hydro3.webp', device: 'web', width: 1600, height: 900,
    alt: { en: 'Legs bent at the surface: the thighs cause most of the form and wave drag', es: 'Piernas flexionadas en la superficie: los muslos causan la mayor parte de la resistencia de forma y de ola' } },
];

export const hydrodragImages = (lang: 'en' | 'es') => localize(hydrodragShots, lang);

/** QR fast's page in the Chrome Web Store. Empty until Google approves it: paste the link here and
 *  the "coming soon" texts turn into an install button on the card, the project page and the articles. */
export const qrFastStore: string = 'https://chromewebstore.google.com/detail/qr-fast/pobmaaghenjnleegcnoppbifgncnokle';

/** QR fast store images (public/projects/qr-fast/<lang>/, WebP), with the interface in each language. */
export const qrFastImages = (lang: 'en' | 'es'): ProjectImage[] =>
  [
    { file: 'styles', en: 'Style tab: a pixel art code with a logo, its test scan passed, and the list of styles', es: 'Pestaña de estilo: un código pixel art con logo, su prueba de lectura superada y la lista de estilos' },
    { file: 'themes', en: 'The same code in all 16 styles', es: 'El mismo código en los 16 estilos' },
    { file: 'logo', en: 'Logo tab: a logo in the middle of the code, with its size and shape', es: 'Pestaña de logo: un logo en el centro del código, con su tamaño y su forma' },
    { file: 'content', en: 'Content tab in the dark theme: a code for a calendar event', es: 'Pestaña de contenido en el tema oscuro: un código para un evento de calendario' },
    { file: 'scan', en: 'Scanner: read a code from the page, an area, the camera or an image', es: 'Escáner: lee un código de la página, de un área, de la cámara o de una imagen' },
  ].map((x) => ({ src: `/projects/qr-fast/${lang}/${x.file}.webp`, alt: x[lang], width: 1280, height: 800, device: 'web' }));

/** Streets simulator screenshots (public/projects/streets-simulator/<lang>/, WebP), with the interface in each language. */
export const streetsImages = (lang: 'en' | 'es'): ProjectImage[] =>
  [
    { file: 'edit', en: 'Adding a lane to the Avenida Regional, with the vehicles on each street and the change in speed', es: 'Un carril más en la Avenida Regional, con los vehículos en cada calle y el cambio en la velocidad' },
    { file: 'line', en: 'Drawing a new metro line across Medellín, station by station', es: 'Trazado de una nueva línea de metro que cruza Medellín, estación por estación' },
    { file: 'close', en: 'The Avenida Regional closed: average speed drops and more hours are lost in traffic', es: 'La Avenida Regional cerrada: baja la velocidad promedio y se pierden más horas en tacos' },
    { file: 'plates', en: 'Pico y placa suspended at 7:00, compared with today', es: 'El pico y placa suspendido a las 7:00, comparado con hoy' },
    { file: 'landing', en: 'Home page: the main streets of the valley, colored by how full they are', es: 'Página de inicio: las vías principales del valle, coloreadas según qué tan llenas están' },
  ].map((x) => ({ src: `/projects/streets-simulator/${lang}/${x.file}.webp`, alt: x[lang], width: 1600, height: 900, device: 'web' }));

/** Canasta al Día screenshots (public/projects/canasta-al-dia/<lang>/, WebP), with the interface in each language. */
export const canastaImages = (lang: 'en' | 'es'): ProjectImage[] =>
  [
    { file: 'home', en: 'Home page: rice, oil, coffee and milk with their lowest price and the store that has it', es: 'Página de inicio: arroz, aceite, café y leche con su precio más bajo y la tienda que lo tiene' },
    { file: 'compare', en: 'White rice compared across the chains, from the cheapest, with the date and source of each price', es: 'Arroz blanco comparado entre cadenas, desde la más barata, con la fecha y la fuente de cada precio' },
    { file: 'basket', en: 'A basket of products and its total in each chain', es: 'Una canasta de productos y su total en cada cadena' },
    { file: 'table', en: 'Table with every price, the lowest one in each row highlighted', es: 'Tabla con todos los precios, con el más bajo de cada fila resaltado' },
    { file: 'history', en: 'Price history of white sugar over the last year', es: 'Historial del precio del azúcar blanca en el último año' },
  ].map((x) => ({ src: `/projects/canasta-al-dia/${lang}/${x.file}.webp`, alt: x[lang], width: 1600, height: 1000, device: 'web' }));

/** Melondice screenshots (public/projects/melondice/, WebP with the phone frame baked in), from its store listing's demo account. */
const melondiceShots: Shot[] = [
  { src: '/projects/melondice/practice.webp', device: 'mobile', width: 580, height: 1245,
    alt: { en: 'Practice: an English sentence and the Spanish translation being written', es: 'Práctica: una oración en inglés y su traducción al español a medio escribir' } },
  { src: '/projects/melondice/correct.webp', device: 'mobile', width: 580, height: 1245,
    alt: { en: 'Result: 10 out of 10, with the best version and why it works', es: 'Resultado: 10 de 10, con la mejor versión y por qué funciona' } },
  { src: '/projects/melondice/fix.webp', device: 'mobile', width: 580, height: 1245,
    alt: { en: 'Result: 6 out of 10 in French, with the corrected word highlighted and explained', es: 'Resultado: 6 de 10 en francés, con la palabra corregida resaltada y explicada' } },
  { src: '/projects/melondice/languages.webp', device: 'mobile', width: 580, height: 1245,
    alt: { en: 'Choosing the two languages and a level from A1 to C2', es: 'Selección de los dos idiomas y del nivel, de A1 a C2' } },
  { src: '/projects/melondice/progress.webp', device: 'mobile', width: 580, height: 1245,
    alt: { en: 'Progress: days in a row and average score at each level', es: 'Progreso: días seguidos y puntaje promedio en cada nivel' } },
  { src: '/projects/melondice/history.webp', device: 'mobile', width: 580, height: 1245,
    alt: { en: 'Recent translations with their scores', es: 'Traducciones recientes con sus puntajes' } },
  { src: '/projects/melondice/dark.webp', device: 'mobile', width: 580, height: 1245,
    alt: { en: 'A result in the dark theme', es: 'Un resultado en el tema oscuro' } },
];

export const melondiceImages = (lang: 'en' | 'es') => localize(melondiceShots, lang);
