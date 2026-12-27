import type { Profile } from './types';
import { certifications, cv, hobbyLinks, hydrodragImages, pounceImages, qrFastImages, qrFastStore, sigapImages, techItems } from './shared';
import { chromeThemeImages, themesInStore } from './themes';

export const profile: Profile = {
  name: 'Luis Varela',
  firstName: 'Luis',
  lastName: 'Varela',
  role: 'Ingeniero de Software',
  headline: 'Full-Stack + Móvil · DevOps',
  location: 'Medellín, Colombia',
  pitch:
    'Construyo productos móviles y web de punta a punta: desde contratos de API y modelos de datos hasta clientes en Flutter, Vue y React en producción.',
  availability: 'Abierto a oportunidades',
  about: [
    'Soy ingeniero de software en Medellín, Colombia, disponible para trabajar en remoto con cualquier país, con más de 3 años de experiencia técnica, y estudiante de último semestre de Ingeniería de Sistemas e Informática en la Universidad Nacional de Colombia.',
    'Entrego funcionalidades desde los requerimientos hasta el soporte en producción, con arquitectura limpia, diseño de APIs y bases de datos, y flujos asíncronos orientados a eventos en clientes web y móviles. Participo en la planeación y el refinamiento de requerimientos para convertir problemas de negocio en soluciones técnicas.',
    'En infraestructura trabajo con Linux, Docker, Kubernetes, CI/CD, AWS y observabilidad con Prometheus y Grafana, respaldado por certificaciones de Fortinet y AWS Academy en ciberseguridad y seguridad en la nube.',
  ],
  stats: [
    { value: '3+', label: 'Años de experiencia técnica' },
    { value: '4', label: 'Roles en web, móvil y docencia' },
    { value: '14', label: 'Certificaciones' },
  ],
  experience: [
    {
      company: 'Activeone',
      role: 'Ingeniero de Software',
      start: 'May 2025',
      end: 'Actual',
      location: 'Medellín · Remoto',
      current: true,
      summary:
        'Funcionalidades web full stack y móviles de punta a punta, desde el descubrimiento y el diseño técnico hasta la implementación, la revisión de código y el soporte en producción.',
      highlights: [
        'Participo en la planeación y el refinamiento de requerimientos, y propongo soluciones técnicas a problemas de negocio junto con producto e ingeniería.',
        'Aplico arquitectura limpia para mantener coherentes las reglas de dominio, los contratos de API y el comportamiento entre web y móvil.',
        'Gestiono modelos de datos, consultas e integridad entre las bases de datos y los servicios de la aplicación.',
        'Diseño flujos asíncronos orientados a eventos para integraciones y procesamiento en segundo plano.',
        'Mantengo predecibles la autenticación, el manejo de errores y los flujos de entrega en producción.',
      ],
      tech: ['Flutter', 'Vue', 'React', 'APIs REST', 'Eventos'],
    },
    {
      company: 'Freelance',
      role: 'Desarrollador Frontend',
      start: 'Jun 2024',
      end: 'Oct 2024',
      location: 'Remoto',
      summary: 'Interfaces web para clientes con React y TypeScript.',
      highlights: [
        'Construí componentes reutilizables con límites claros de estado e integración consistente con APIs.',
        'Apliqué diseño responsivo, estructura accesible, contratos tipados y estados explícitos de carga y error.',
        'Usé Git para cambios pequeños y revisables, y Docker para que el entorno local coincidiera con la entrega.',
      ],
      tech: ['React', 'TypeScript', 'Docker', 'Git'],
    },
    {
      company: 'Universidad Nacional de Colombia',
      role: 'Estudiante auxiliar · Gestión web',
      start: 'Ago 2024',
      end: 'Jul 2025',
      location: 'Medellín · Presencial',
      summary:
        'Administré el sitio web de Bienestar Minas y los registros internos de estudiantes de la facultad.',
      highlights: [
        'Administración del sitio con Joomla, Bootstrap, HTML, CSS y JavaScript.',
        'Trabajo con secretarias, abogados, trabajadores sociales y psicólogos para convertir necesidades operativas en actualizaciones, datos e informes.',
        'Mantenimiento de bases de datos, soporte técnico en talleres y automatización de tareas repetitivas con Python.',
      ],
      tech: ['Joomla', 'Bootstrap', 'JavaScript', 'Python', 'SQL'],
    },
    {
      company: 'Universidad Nacional de Colombia',
      role: 'Monitor académico',
      start: 'Feb 2023',
      end: 'Jul 2024',
      location: 'Medellín · Híbrido',
      summary: 'Apoyo a cursos con calificación, automatización y sesiones en clase.',
      highlights: [
        'Califiqué actividades y automaticé tareas académicas recurrentes con Excel, Python y Apps Script.',
        'Dirigí sesiones y presentaciones para grupos de hasta 200 estudiantes.',
      ],
      tech: ['Python', 'Apps Script', 'Excel'],
    },
  ],
  projects: [
    {
      id: 'sigap',
      title: 'SIGAP',
      kind: 'Aplicación web · PWA',
      description:
        'Sistema de almuerzos prepagados para la cafetería de la Facultad de Minas de la UNAL Medellín. Los estudiantes compran su almuerzo en una PWA instalable y lo reclaman con un ticket QR; la cafetería gestiona menús, usuarios y descuentos, escanea tickets y sigue las ventas en un panel en vivo.',
      tech: ['TypeScript', 'PWA', 'Supabase', 'PostgreSQL', 'Edge Functions', 'Turborepo', 'Playwright'],
      live: 'https://app-sigap.luisvarela.dev/',
      admin: 'https://admin-sigap.luisvarela.dev/dashboard',
      icon: 'lucide:layout-dashboard',
      logo: '/projects/sigap/logo.svg',
      images: sigapImages('es'),
    },
    {
      id: 'pounce',
      title: 'Pounce',
      kind: 'App móvil · PWA',
      description:
        'Medidor de salto vertical que funciona por completo en el navegador. Grabas un salto o importas un clip en cámara lenta, marcas el despegue y el aterrizaje cuadro a cuadro, y Pounce calcula la altura a partir del tiempo de vuelo, con cerca de ±1 cm a 240 fps. Funciona sin conexión, sin cuenta ni backend: el historial, los rangos animales, los récords y las estadísticas se quedan en el dispositivo, con exportación a JSON/CSV. También puede encontrar el despegue y el aterrizaje por ti con detección de pose en el dispositivo.',
      tech: ['Astro', 'Svelte', 'TypeScript', 'Tailwind CSS', 'PWA', 'Dexie / IndexedDB', 'MediaPipe', 'Vitest', 'Cloudflare Pages'],
      live: 'https://pounce.luisvarela.dev/',
      icon: 'lucide:paw-print',
      logo: '/projects/pounce/logo.svg',
      images: pounceImages('es'),
    },
    {
      id: 'hydrodrag',
      title: 'Hydrodrag',
      kind: 'App de escritorio · Simulación',
      description:
        'Visualizador de resistencia al nado y analizador de brazada para Windows, Linux y macOS. Modela al nadador con 16 segmentos corporales y estima en tiempo real la resistencia de forma, de ola y de fricción, con mapas de calor y flechas de fuerza. Entrenadores y atletas pueden comparar posiciones, reproducir y editar ciclos completos de nado y ver de dónde viene la resistencia sin una simulación CFD completa.',
      tech: ['Rust', 'Bevy', 'egui', 'Astro', 'TypeScript', 'GitHub Actions', 'Cloudflare Pages'],
      repo: 'https://github.com/LuisVarel4/Hydrodrag',
      live: 'https://hydrodrag.luisvarela.dev/',
      icon: 'lucide:waves',
      logo: '/projects/hydrodrag/logo.svg',
      images: hydrodragImages('es'),
    },
    {
      id: 'qr-fast',
      title: 'QR fast',
      kind: 'Extensión de Chrome',
      description:
        'Extensión de Chrome que crea un código QR de cualquier página y le da estilo: 16 diseños, tu logo en el centro, tus colores y 6 animaciones. Cada cambio pasa una prueba de lectura, así sabes que el código se puede leer antes de imprimirlo. También escanea códigos de una página, una imagen o la cámara, crea hasta 500 a la vez, y todo pasa en tu dispositivo, sin cuenta ni rastreo.',
      tech: ['JavaScript', 'Chrome Extension (MV3)', 'Canvas', 'SVG', 'Service Worker', 'Playwright', 'ZXing'],
      live: qrFastStore || undefined,
      soon: 'Muy pronto en Chrome Web Store',
      icon: 'lucide:qr-code',
      logo: '/projects/qr-fast/logo.webp',
      images: qrFastImages('es'),
    },
    {
      id: 'chrome-themes',
      title: 'Temas de Chrome',
      kind: 'Temas para el navegador',
      description:
        'Temas originales para Google Chrome, claros y oscuros, con una ilustración en la parte de abajo de cada pestaña nueva: nadadores en una piscina y un campus universitario en verde o rojo vino. Las ilustraciones se dibujan con código, y una revisión detiene el proceso si algún texto sería difícil de leer. Solo contienen colores e imágenes, así que no piden permisos ni recopilan nada.',
      tech: ['Python', 'Pillow', 'Chrome Themes (MV3)', 'Generative art'],
      soon: themesInStore ? undefined : 'Muy pronto en Chrome Web Store',
      icon: 'lucide:palette',
      logo: '/projects/chrome-themes/logo.svg',
      images: chromeThemeImages('es'),
    },
  ],
  tech: [
    { title: 'Móvil', items: techItems.mobile },
    { title: 'Frontend', items: techItems.frontend },
    { title: 'Backend', items: techItems.backend },
    { title: 'Bases de datos', items: techItems.data },
    { title: 'Nube y DevOps', items: techItems.devops },
    { title: 'Seguridad e IA', items: techItems.securityAi },
  ],
  certifications,
  education: [
    {
      school: 'Universidad Nacional de Colombia',
      degree: 'Ingeniería de Sistemas e Informática · último semestre',
      period: 'Oct 2021 — Actual',
      location: 'Medellín',
      main: true,
    },
    {
      school: 'Coursera',
      degree: 'Diplomado · Ciencia de Datos',
      period: 'Feb 2023 — Abr 2023',
    },
    {
      school: 'Universidad del Norte',
      degree: 'Diplomado · Programación y desarrollo web',
      period: '2020',
    },
  ],
  hobbies: [
    {
      title: 'Natación',
      description: 'Nadador competitivo con medallas representando a la Universidad Nacional.',
      icon: 'lucide:waves',
      url: hobbyLinks.swimcloud,
      linkLabel: 'Swimcloud',
    },
    {
      title: 'Waterpolo',
      description: 'Deporte de equipo en la piscina, con medallas representando a la Universidad Nacional.',
      icon: 'lucide:volleyball',
    },
    {
      title: 'Ajedrez',
      description: 'Estrategia, paciencia y cálculo. Rétame a una partida.',
      icon: 'lucide:chess-knight',
      url: hobbyLinks.chess,
      linkLabel: 'Chess.com',
    },
    {
      title: 'Programación competitiva',
      description: 'Concursos de algoritmos en competencias nacionales e internacionales, con medallas.',
      icon: 'lucide:trophy',
      url: hobbyLinks.codeforces,
      linkLabel: 'Codeforces',
    },
  ],
  cvUrl: cv.es,
};
