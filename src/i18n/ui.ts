import { profile as en } from '../data/profile.en';
import { profile as es } from '../data/profile.es';

export const languages = { en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export const profiles = { en, es };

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
    'meta.title': 'Luis Varela · Software Engineer',
    'meta.description':
      'Luis Varela, software engineer in Medellín, Colombia. Full-stack and mobile development with Flutter, Vue and React, DevOps and cybersecurity.',
    'nav.about': 'About',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.stack': 'Stack',
    'nav.certifications': 'Certifications',
    'nav.education': 'Education',
    'nav.hobbies': 'Hobbies',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.close': 'Close',
    'nav.home': 'Back to home',
    'hero.eyebrow1': 'Software engineer',
    'hero.eyebrow2': 'Full-stack · Mobile · DevOps',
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
    'projects.intro': 'Personal projects I designed and built end to end. All of them are live and fully functional.',
    'projects.shots': 'Screenshots',
    'projects.enlarge': 'Enlarge screenshot',
    'projects.prev': 'Previous screenshot',
    'projects.next': 'Next screenshot',
    'projects.close': 'Close',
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
    'desc.about':
      "About Luis Varela: software engineer from Medellín, Colombia, focused on full-stack and mobile development, DevOps and cybersecurity.",
    'desc.experience':
      "Professional experience of Luis Varela as a software engineer: roles, responsibilities, achievements and technologies used.",
    'desc.projects':
      "Software projects by Luis Varela: full-stack, mobile and DevOps work, with the technologies behind each one.",
    'desc.stack':
      "Technologies and tools Luis Varela works with: Flutter, Vue, React, backend, DevOps and cybersecurity.",
    'desc.certifications':
      "Certifications and courses completed by Luis Varela in software engineering, cloud, DevOps and security.",
    'desc.education':
      "Education and academic background of Luis Varela, software engineer.",
    'desc.hobbies':
      "Beyond code: Luis Varela swims, plays water polo and chess, and competes in programming contests.",
    'desc.contact':
      "Get in touch with Luis Varela, software engineer in Medellín, Colombia, for projects and collaborations.",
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
    'meta.title': 'Luis Varela · Ingeniero de Software',
    'meta.description':
      'Luis Varela, ingeniero de software en Medellín, Colombia. Desarrollo full-stack y móvil con Flutter, Vue y React, DevOps y ciberseguridad.',
    'nav.about': 'Sobre mí',
    'nav.experience': 'Experiencia',
    'nav.projects': 'Proyectos',
    'nav.stack': 'Stack',
    'nav.certifications': 'Certificaciones',
    'nav.education': 'Educación',
    'nav.hobbies': 'Hobbies',
    'nav.contact': 'Contacto',
    'nav.menu': 'Menú',
    'nav.close': 'Cerrar',
    'nav.home': 'Volver al inicio',
    'hero.eyebrow1': 'Ingeniero de software',
    'hero.eyebrow2': 'Full-stack · Móvil · DevOps',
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
    'projects.intro': 'Proyectos personales que diseñé y construí de principio a fin. Todos están en línea y son completamente funcionales.',
    'projects.shots': 'Capturas',
    'projects.enlarge': 'Ampliar captura',
    'projects.prev': 'Captura anterior',
    'projects.next': 'Captura siguiente',
    'projects.close': 'Cerrar',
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
    'desc.about':
      "Sobre Luis Varela: ingeniero de software de Medellín, Colombia, enfocado en desarrollo full-stack y móvil, DevOps y ciberseguridad.",
    'desc.experience':
      "Experiencia profesional de Luis Varela como ingeniero de software: cargos, responsabilidades, logros y tecnologías.",
    'desc.projects':
      "Proyectos de software de Luis Varela: desarrollo full-stack, móvil y DevOps, con las tecnologías de cada uno.",
    'desc.stack':
      "Tecnologías y herramientas con las que trabaja Luis Varela: Flutter, Vue, React, backend, DevOps y ciberseguridad.",
    'desc.certifications':
      "Certificaciones y cursos de Luis Varela en ingeniería de software, nube, DevOps y seguridad.",
    'desc.education':
      "Educación y formación académica de Luis Varela, ingeniero de software.",
    'desc.hobbies':
      "Más allá del código: Luis Varela nada, juega waterpolo y ajedrez, y compite en programación.",
    'desc.contact':
      "Contacta a Luis Varela, ingeniero de software en Medellín, Colombia, para proyectos y colaboraciones.",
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

/** URL of a section's own page (e.g. /projects, /es/projects), respecting Astro's base path. */
export function sectionUrl(lang: Lang, id: SectionId): string {
  return lang === defaultLang ? withBase(`/${id}`) : withBase(`/${lang}/${id}`);
}

/** URL of a hidden page (see src/data/hidden.ts). */
export function hiddenUrl(lang: Lang, id: string): string {
  return lang === defaultLang ? withBase(`/${id}`) : withBase(`/${lang}/${id}`);
}
