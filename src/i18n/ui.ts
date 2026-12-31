import { profile as en } from '../data/profile.en';
import { profile as es } from '../data/profile.es';
import { projectDetails as detailsEn } from '../data/projects.en';
import { projectDetails as detailsEs } from '../data/projects.es';
import type { LegalId } from '../data/legal';
import type { ProjectId } from '../data/types';

export const languages = { en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export const profiles = { en, es };
export const projectDetails = { en: detailsEn, es: detailsEs };

export const sections = [
  'about',
  'experience',
  'projects',
  'stack',
  'certifications',
  'education',
  'hobbies',
  'contact',
] as const;
export type SectionId = (typeof sections)[number];

const strings = {
  en: {
    'meta.title':
      'Luis Varela · Software Engineer in Medellín · Full-Stack, Mobile, DevOps',
    'meta.description':
      'Luis Varela (Luis Alejandro Varela Ojeda), software engineer in Medellín, Colombia. Full-stack web, mobile apps, DevOps and AWS. Remote worldwide.',
    'meta.imageAlt': 'Luis Varela, software engineer in Medellín, next to a glowing orange black hole',
    'nav.about': 'About',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.stack': 'Stack',
    'nav.certifications': 'Certifications',
    'nav.education': 'Education',
    'nav.hobbies': 'Hobbies',
    'nav.contact': 'Contact',
    'nav.blog': 'Blog',
    'nav.donate': 'Donate',
    'nav.menu': 'Menu',
    'nav.close': 'Close',
    'nav.home': 'Back to home',
    'hero.eyebrow1': 'Software engineer',
    'hero.eyebrow2': 'Full-stack · Mobile · DevOps',
    'hero.remote': 'Remote worldwide',
    'hero.cta': 'Get in touch',
    'hero.cv': 'Download CV',
    'hero.work': 'See my work',
    'hero.interact': 'Move your cursor · click the void',
    'nav.cv': 'CV',
    'status.title': 'System status',
    'status.location': 'Location',
    'status.role': 'Role',
    'status.scroll': 'Scroll to explore',
    'about.title': 'Engineering across the stack',
    'experience.title': 'Mission log',
    'experience.current': 'Current',
    'projects.title': 'Selected work',
    'projects.repo': 'Code',
    'projects.live': 'Live',
    'projects.admin': 'Admin panel',
    'projects.intro': 'Personal projects I designed and built end to end. All of them work, and you can try most of them right now.',
    'projects.shots': 'Screenshots',
    'projects.enlarge': 'Enlarge screenshot',
    'projects.prev': 'Previous screenshot',
    'projects.next': 'Next screenshot',
    'projects.close': 'Close',
    'projects.more': 'More details',
    'project.back': 'All projects',
    'project.open': 'Open the app',
    'project.site': 'Website and downloads',
    'project.website': 'Visit the website',
    'project.store': 'Add to Chrome',
    'themes.title': 'The themes',
    'themes.light': 'Light',
    'themes.dark': 'Dark',
    'themes.colors': 'Main colors',
    'themes.soon': 'Coming soon to the Chrome Web Store',
    'privacy.title': 'Privacy policy',
    'terms.title': 'Terms and conditions',
    'legal.updated': 'Last updated:',
    'legal.contact': 'Contact',
    'legal.contactText': 'If you write to me, I use your address and message only to answer you:',
    'project.facts': 'At a glance',
    'project.overview': 'Overview',
    'project.features': 'What it does',
    'project.how': 'How it works',
    'project.decisions': 'Engineering decisions',
    'project.stack': 'Built with',
    'project.limits': 'Limits and next steps',
    'project.others': 'Other projects',
    'stack.title': 'Tools of the trade',
    'certs.title': 'Credentials',
    'certs.verify': 'Verify',
    'certs.all': 'All credentials on LinkedIn',
    'certs.prev': 'Previous credential',
    'certs.next': 'Next credential',
    'education.title': 'Training',
    'hobbies.title': 'Beyond code',
    'hobbies.profile': 'View profile',
    'contact.title': 'Say hello',
    'contact.text':
      'Have a project, a role or just want to talk tech? Send me a message and I’ll get back to you soon.',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.message': 'Message',
    'contact.send': 'Send message',
    'contact.sending': 'Sending…',
    'contact.success': 'Message sent. Thanks! I’ll reply soon.',
    'contact.error': 'Something went wrong. Please email me directly.',
    'contact.direct': 'Or reach me directly',
    'contact.cv': 'Download my CV',
    'contact.cvOther': 'Spanish version',
    'title.about': 'About Luis Varela · Software Engineer in Medellín, Colombia',
    'title.experience': 'Full-Stack & Mobile Engineering Experience · Luis Varela',
    'title.projects': 'Web, Mobile & Desktop Software Projects · Luis Varela',
    'title.stack': 'Tech Stack: Flutter, React, Vue, Docker, AWS · Luis Varela',
    'title.certifications': 'AWS, Fortinet & Anthropic Certifications · Luis Varela',
    'title.education': 'Education in Systems Engineering · Luis Varela',
    'title.hobbies': 'Swimming, Chess & Competitive Programming · Luis Varela',
    'title.contact': 'Contact a Remote Software Engineer in Medellín · Luis Varela',
    'desc.about':
      'About Luis Varela, a software engineer in Medellín, Colombia, who works remotely on full-stack web, mobile apps, DevOps and cybersecurity.',
    'desc.experience':
      'Work experience of Luis Varela: full-stack web and mobile development with Flutter, Vue and React, from technical design to production support.',
    'desc.projects':
      'Projects by Luis Varela: a language app with AI feedback, a grocery price comparison for Colombia, a traffic simulator of Medellín and more.',
    'desc.stack':
      'What Luis Varela builds with: Flutter, React, Vue and TypeScript, Node.js, Laravel and Django, PostgreSQL, Docker, Kubernetes, AWS and GitHub Actions.',
    'desc.certifications':
      'Certifications of Luis Varela, software engineer: AWS Academy cloud security, Fortinet cybersecurity and Anthropic AI courses.',
    'desc.education':
      'Education of Luis Varela: Systems and Informatics Engineering at Universidad Nacional de Colombia in Medellín, plus data science and web development.',
    'desc.hobbies':
      "Beyond code: Luis Varela swims, plays water polo and chess, and competes in programming contests.",
    'desc.contact':
      'Hire or contact Luis Varela, software engineer in Medellín, Colombia, for remote full-stack, mobile and DevOps roles and projects worldwide.',
    'blog.title': 'Blog',
    'blog.intro': 'Tech news, tools and how things work, explained in plain words.',
    'blog.metaTitle': 'Blog: Web, Mobile & Software Engineering · Luis Varela',
    'blog.metaDescription':
      'Articles by Luis Varela, software engineer in Medellín: tech news, new tools, AI, security and programming, explained in plain words.',
    'blog.empty': 'The first article is on its way.',
    'blog.search': 'Search articles',
    'blog.filter': 'Filter by topic',
    'blog.all': 'All',
    'blog.foundOne': '1 article',
    'blog.foundMany': '{n} articles',
    'blog.none': 'No articles match your search.',
    'blog.clear': 'Show all articles',
    'topic.ai': 'AI',
    'topic.security': 'Security',
    'topic.programming': 'Programming',
    'topic.guides': 'Guides',
    'blog.back': 'All articles',
    'blog.minutes': 'min read',
    'blog.updated': 'Updated',
    'blog.toc': 'In this article',
    'blog.crumbs': 'Breadcrumb',
    'blog.home': 'Home',
    'blog.by': 'By',
    'blog.tags': 'Topics',
    'blog.copy': 'Copy',
    'blog.copied': 'Copied',
    'blog.project': 'About the project',
    'blog.contactTitle': 'Questions or corrections?',
    'blog.contactText': 'Tell me what you tried and what happened. I read every message.',
    'blog.more': 'More articles',
    'theme.toLight': 'Switch to light theme',
    'theme.toDark': 'Switch to dark theme',
    'donate.metaTitle': 'Donate · Luis Varela',
    'donate.metaDescription': 'Support the articles and projects of Luis Varela with a tip, by card from any country or with Bre-B from Colombia.',
    'donate.title': 'Fuel the mission',
    'donate.text': 'The articles on this site are free to read. If one of them or one of my projects was useful to you, you can leave a tip of any amount.',
    'donate.local': 'From Colombia',
    'donate.localText': 'Send it to this key from Nequi, Bancolombia or any other app that works with Bre-\u2060B.',
    'donate.copy': 'Copy',
    'donate.copied': 'Copied',
    'donate.qr': 'Or scan this code with your bank’s app',
    'donate.qrAlt': 'Bre-B QR code to donate to Luis Varela',
    'donate.check': 'Before you confirm, check that the name on your screen matches Luis Varela. Your bank may hide some of the letters.',
    'donate.card': 'By card, from any country',
    'donate.cardText': 'Pay with Visa, Mastercard or American Express on Wompi, the payment service of the Bancolombia group.',
    'donate.cardButton': 'Donate by card',
    'donate.cardCheck': 'The payment page is in Spanish and the amount is in Colombian pesos (COP). Check that it says “Pago a Luis Varela”, type the amount and choose “Tarjeta débito o crédito”.',
    'donate.cardQrAlt': 'QR code of the Wompi payment page',
    'donate.cardQr': 'Or scan this code to pay on your phone',
    'donate.other': 'Telling me about a mistake or an idea helps too.',
    'donate.write': 'Write to me',
    'footer.rights': 'All rights reserved',
    'footer.top': 'Back to top',
    'footer.cookies': 'Cookies',
    'consent.title': 'Permission to transmit?',
    'consent.text':
      'I’d like to use Google Analytics cookies to see how people use this site. They load only if you accept, and you can change your mind under “Cookies” in the footer.',
    'consent.more': 'How Google uses this data',
    'consent.accept': 'Accept',
    'consent.decline': 'Decline',
  },
  es: {
    'meta.title':
      'Luis Varela · Ingeniero de Software en Medellín · Full-Stack, Móvil, DevOps',
    'meta.description':
      'Luis Varela (Luis Alejandro Varela Ojeda), ingeniero de software en Medellín, Colombia. Web full-stack, apps móviles, DevOps y AWS. Trabajo remoto.',
    'meta.imageAlt': 'Luis Varela, ingeniero de software en Medellín, junto a un agujero negro naranja brillante',
    'nav.about': 'Sobre mí',
    'nav.experience': 'Experiencia',
    'nav.projects': 'Proyectos',
    'nav.stack': 'Stack',
    'nav.certifications': 'Certificaciones',
    'nav.education': 'Educación',
    'nav.hobbies': 'Hobbies',
    'nav.contact': 'Contacto',
    'nav.blog': 'Blog',
    'nav.donate': 'Donar',
    'nav.menu': 'Menú',
    'nav.close': 'Cerrar',
    'nav.home': 'Volver al inicio',
    'hero.eyebrow1': 'Ingeniero de software',
    'hero.eyebrow2': 'Full-stack · Móvil · DevOps',
    'hero.remote': 'Remoto global',
    'hero.cta': 'Contáctame',
    'hero.cv': 'Descargar CV',
    'hero.work': 'Ver mi trabajo',
    'hero.interact': 'Mueve el cursor · haz clic en el vacío',
    'nav.cv': 'CV',
    'status.title': 'Estado del sistema',
    'status.location': 'Ubicación',
    'status.role': 'Rol',
    'status.scroll': 'Desliza para explorar',
    'about.title': 'Ingeniería en todo el stack',
    'experience.title': 'Bitácora',
    'experience.current': 'Actual',
    'projects.title': 'Trabajo destacado',
    'projects.repo': 'Código',
    'projects.live': 'Demo',
    'projects.admin': 'Panel admin',
    'projects.intro': 'Proyectos personales que diseñé y construí de principio a fin. Todos funcionan, y la mayoría los puedes probar ya mismo.',
    'projects.shots': 'Capturas',
    'projects.enlarge': 'Ampliar captura',
    'projects.prev': 'Captura anterior',
    'projects.next': 'Captura siguiente',
    'projects.close': 'Cerrar',
    'projects.more': 'Más detalles',
    'project.back': 'Todos los proyectos',
    'project.open': 'Abrir la app',
    'project.site': 'Sitio web y descargas',
    'project.website': 'Visitar el sitio web',
    'project.store': 'Agregar a Chrome',
    'themes.title': 'Los temas',
    'themes.light': 'Claro',
    'themes.dark': 'Oscuro',
    'themes.colors': 'Colores principales',
    'themes.soon': 'Muy pronto en Chrome Web Store',
    'privacy.title': 'Política de privacidad',
    'terms.title': 'Términos y condiciones',
    'legal.updated': 'Última actualización:',
    'legal.contact': 'Contacto',
    'legal.contactText': 'Si me escribes, uso tu dirección y tu mensaje solo para responderte:',
    'project.facts': 'En resumen',
    'project.overview': 'Descripción',
    'project.features': 'Qué hace',
    'project.how': 'Cómo funciona',
    'project.decisions': 'Decisiones de ingeniería',
    'project.stack': 'Hecho con',
    'project.limits': 'Límites y próximos pasos',
    'project.others': 'Otros proyectos',
    'stack.title': 'Herramientas',
    'certs.title': 'Credenciales',
    'certs.verify': 'Verificar',
    'certs.all': 'Todas en LinkedIn',
    'certs.prev': 'Credencial anterior',
    'certs.next': 'Credencial siguiente',
    'education.title': 'Formación',
    'hobbies.title': 'Más allá del código',
    'hobbies.profile': 'Ver perfil',
    'contact.title': 'Hablemos',
    'contact.text':
      '¿Tienes un proyecto, una vacante o quieres hablar de tecnología? Escríbeme y te respondo pronto.',
    'contact.name': 'Nombre',
    'contact.email': 'Correo',
    'contact.message': 'Mensaje',
    'contact.send': 'Enviar mensaje',
    'contact.sending': 'Enviando…',
    'contact.success': 'Mensaje enviado. ¡Gracias! Te responderé pronto.',
    'contact.error': 'Algo salió mal. Escríbeme directamente por correo.',
    'contact.direct': 'O escríbeme directamente',
    'contact.cv': 'Descarga mi CV',
    'contact.cvOther': 'Versión en inglés',
    'title.about': 'Sobre Luis Varela · Ingeniero de Software en Medellín',
    'title.experience': 'Experiencia en Desarrollo Full-Stack y Móvil · Luis Varela',
    'title.projects': 'Proyectos de Software Web, Móvil y Escritorio · Luis Varela',
    'title.stack': 'Tecnologías: Flutter, React, Vue, Docker, AWS · Luis Varela',
    'title.certifications': 'Certificaciones de AWS, Fortinet y Anthropic · Luis Varela',
    'title.education': 'Formación en Ingeniería de Sistemas · Luis Varela',
    'title.hobbies': 'Natación, Ajedrez y Programación Competitiva · Luis Varela',
    'title.contact': 'Contacta a un Ingeniero de Software en Medellín · Luis Varela',
    'desc.about':
      'Sobre Luis Varela, ingeniero de software en Medellín, Colombia, que trabaja en remoto en web full-stack, apps móviles, DevOps y ciberseguridad.',
    'desc.experience':
      'Experiencia de Luis Varela: desarrollo web full-stack y móvil con Flutter, Vue y React, desde el diseño técnico hasta el soporte en producción.',
    'desc.projects':
      'Proyectos de Luis Varela: una app de idiomas con IA, un comparador de precios de mercado, un simulador del tráfico de Medellín y más.',
    'desc.stack':
      'Con qué trabaja Luis Varela: Flutter, React, Vue y TypeScript, Node.js, Laravel y Django, PostgreSQL, Docker, Kubernetes, AWS y GitHub Actions.',
    'desc.certifications':
      'Certificaciones de Luis Varela, ingeniero de software: seguridad en la nube de AWS Academy, ciberseguridad de Fortinet y cursos de IA de Anthropic.',
    'desc.education':
      'Formación de Luis Varela: Ingeniería de Sistemas e Informática en la Universidad Nacional de Colombia, sede Medellín, ciencia de datos y desarrollo web.',
    'desc.hobbies':
      "Más allá del código: Luis Varela nada, juega waterpolo y ajedrez, y compite en programación.",
    'desc.contact':
      'Contacta a Luis Varela, ingeniero de software en Medellín, Colombia, para roles y proyectos remotos full-stack, móviles y DevOps en todo el mundo.',
    'blog.title': 'Blog',
    'blog.intro': 'Noticias de tecnología, herramientas y cómo funcionan las cosas, en palabras sencillas.',
    'blog.metaTitle': 'Blog: Web, Móvil e Ingeniería de Software · Luis Varela',
    'blog.metaDescription':
      'Artículos de Luis Varela, ingeniero de software en Medellín: noticias de tecnología, herramientas, IA, seguridad y programación en palabras sencillas.',
    'blog.empty': 'El primer artículo viene en camino.',
    'blog.search': 'Buscar artículos',
    'blog.filter': 'Filtrar por tema',
    'blog.all': 'Todos',
    'blog.foundOne': '1 artículo',
    'blog.foundMany': '{n} artículos',
    'blog.none': 'Ningún artículo coincide con tu búsqueda.',
    'blog.clear': 'Ver todos los artículos',
    'topic.ai': 'IA',
    'topic.security': 'Seguridad',
    'topic.programming': 'Programación',
    'topic.guides': 'Guías',
    'blog.back': 'Todos los artículos',
    'blog.minutes': 'min de lectura',
    'blog.updated': 'Actualizado',
    'blog.toc': 'En este artículo',
    'blog.crumbs': 'Ruta de navegación',
    'blog.home': 'Inicio',
    'blog.by': 'Por',
    'blog.tags': 'Temas',
    'blog.copy': 'Copiar',
    'blog.copied': 'Copiado',
    'blog.project': 'Sobre el proyecto',
    'blog.contactTitle': '¿Preguntas o correcciones?',
    'blog.contactText': 'Cuéntame qué probaste y qué pasó. Leo todos los mensajes.',
    'blog.more': 'Más artículos',
    'theme.toLight': 'Cambiar a tema claro',
    'theme.toDark': 'Cambiar a tema oscuro',
    'donate.metaTitle': 'Donar · Luis Varela',
    'donate.metaDescription': 'Apoya los artículos y proyectos de Luis Varela con una propina, por Bre-B desde Colombia o con tarjeta desde cualquier país.',
    'donate.title': 'Apoya la misión',
    'donate.text': 'Los artículos de este sitio son gratis. Si alguno de ellos o de mis proyectos te sirvió, puedes dejar una propina del valor que quieras.',
    'donate.local': 'Desde Colombia',
    'donate.localText': 'Envíala a esta llave desde Nequi, Bancolombia o cualquier otra app que funcione con Bre-\u2060B.',
    'donate.copy': 'Copiar',
    'donate.copied': 'Copiado',
    'donate.qr': 'O escanea este código con la app de tu banco',
    'donate.qrAlt': 'Código QR de Bre-B para donar a Luis Varela',
    'donate.check': 'Antes de confirmar, revisa que el nombre en tu pantalla coincida con Luis Varela. Tu banco puede ocultar algunas letras.',
    'donate.card': 'Con tarjeta, desde cualquier país',
    'donate.cardText': 'Paga con Visa, Mastercard o American Express en Wompi, el servicio de pagos del grupo Bancolombia.',
    'donate.cardButton': 'Donar con tarjeta',
    'donate.cardCheck': 'El valor se escribe en pesos colombianos (COP). Revisa que la página diga “Pago a Luis Varela” antes de pagar.',
    'donate.cardQrAlt': 'Código QR de la página de pago de Wompi',
    'donate.cardQr': 'O escanea este código para pagar en tu celular',
    'donate.other': 'Contarme de un error o una idea también ayuda.',
    'donate.write': 'Escríbeme',
    'footer.rights': 'Todos los derechos reservados',
    'footer.top': 'Volver arriba',
    'footer.cookies': 'Cookies',
    'consent.title': '¿Permiso para transmitir?',
    'consent.text':
      'Me gustaría usar cookies de Google Analytics para ver cómo se usa este sitio. Solo se cargan si aceptas, y puedes cambiar de opinión en “Cookies”, al pie de la página.',
    'consent.more': 'Cómo usa Google estos datos',
    'consent.accept': 'Aceptar',
    'consent.decline': 'Rechazar',
  },
} as const;

export type UiKey = keyof (typeof strings)['en'];

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => strings[lang][key] ?? strings[defaultLang][key];
}

/** Prefix a root-relative path (e.g. "/cv/file.pdf") with Astro's base path. */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/** URL of the home page for a language, respecting Astro's base path. */
export function homeUrl(lang: Lang): string {
  return lang === defaultLang ? withBase('/') : withBase(`/${lang}/`);
}

/** URL of a section's own page (e.g. /projects/, /es/projects/), respecting Astro's base path.
 *  Keep the trailing slash: Cloudflare Pages redirects to it, and a canonical URL must not redirect. */
export function sectionUrl(lang: Lang, id: SectionId): string {
  return lang === defaultLang ? withBase(`/${id}/`) : withBase(`/${lang}/${id}/`);
}

/** URL of a project's own page (e.g. /projects/sigap/). */
export function projectUrl(lang: Lang, id: ProjectId): string {
  return `${sectionUrl(lang, 'projects')}${id}/`;
}

/** URL of an app's privacy policy or terms (e.g. /projects/qr-fast/privacy/). */
export function legalUrl(lang: Lang, id: ProjectId, doc: LegalId): string {
  return `${projectUrl(lang, id)}${doc}/`;
}

/** Text of the button that opens a project. */
export function openLabel(id: ProjectId): UiKey {
  return id === 'hydrodrag' ? 'project.site' : id === 'melondice' ? 'project.website' : id === 'qr-fast' ? 'project.store' : 'project.open';
}

/** URL of the article list, or of one article (e.g. /blog/, /es/blog/my-article/). */
export function blogUrl(lang: Lang, slug?: string): string {
  return withBase(`${lang === defaultLang ? '' : `/${lang}`}/blog/${slug ? `${slug}/` : ''}`);
}

/** URL of the donation page (/donate/, /es/donate/). */
export function donateUrl(lang: Lang): string {
  return withBase(lang === defaultLang ? '/donate/' : `/${lang}/donate/`);
}

/** URL of a hidden page (see src/data/hidden.ts). */
export function hiddenUrl(lang: Lang, id: string): string {
  return lang === defaultLang ? withBase(`/${id}/`) : withBase(`/${lang}/${id}/`);
}
