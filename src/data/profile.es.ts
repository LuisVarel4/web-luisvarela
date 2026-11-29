import type { Profile } from './types';
import { certifications, cv, hobbyLinks, techItems } from './shared';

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
  focus: 'Flutter · Vue · React',
  about: [
    'Soy ingeniero de software en Medellín, Colombia, con más de 3 años de experiencia técnica, y estudiante de último semestre de Ingeniería de Sistemas e Informática en la Universidad Nacional de Colombia.',
    'Entrego funcionalidades desde los requerimientos hasta el soporte en producción, con arquitectura limpia, diseño de APIs y bases de datos, y flujos asíncronos orientados a eventos en clientes web y móviles. Participo en la planeación y el refinamiento de requerimientos para convertir problemas de negocio en soluciones técnicas.',
    'En infraestructura trabajo con Linux, Docker, Kubernetes, CI/CD, AWS y observabilidad con Prometheus y Grafana, respaldado por certificaciones de Fortinet y AWS Academy en ciberseguridad y seguridad en la nube.',
  ],
  stats: [
    { value: '3+', label: 'Años de experiencia técnica' },
    { value: '4', label: 'Roles en web, móvil y docencia' },
    { value: '5', label: 'Certificaciones' },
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
  // TODO: reemplaza/agrega tus propios proyectos con links a repo/demo.
  projects: [
    {
      title: 'Clientes de producto multiplataforma',
      kind: 'Móvil + Web · Activeone',
      description:
        'Entrega de funcionalidades en apps móviles con Flutter y apps web con Vue/React que comparten los mismos contratos de API, autenticación y manejo de errores, con procesamiento en segundo plano orientado a eventos.',
      tech: ['Flutter', 'Vue', 'React', 'REST'],
      icon: 'lucide:smartphone',
    },
    {
      title: 'Sitio web Bienestar Minas',
      kind: 'Web · UNAL',
      description:
        'Gestión de contenido y mantenimiento front-end del sitio de bienestar estudiantil de la Facultad de Minas, además de herramientas internas de datos.',
      tech: ['Joomla', 'Bootstrap', 'JavaScript'],
      icon: 'lucide:globe',
    },
    {
      title: 'Scripts de automatización para cursos',
      kind: 'Herramientas · UNAL',
      description:
        'Automatizaciones con Python, Apps Script y hojas de cálculo que redujeron el trabajo manual de calificación y reportes en cursos grandes.',
      tech: ['Python', 'Apps Script'],
      icon: 'lucide:terminal',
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
    },
  ],
  cvUrl: cv.es,
};
