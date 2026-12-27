import type { Profile } from './types';
import { certifications, cv, hobbyLinks, hydrodragImages, pounceImages, qrFastImages, qrFastStore, sigapImages, techItems } from './shared';
import { chromeThemeImages, themesInStore } from './themes';

export const profile: Profile = {
  name: 'Luis Varela',
  firstName: 'Luis',
  lastName: 'Varela',
  role: 'Software Engineer',
  headline: 'Full-Stack + Mobile · DevOps',
  location: 'Medellín, Colombia',
  pitch:
    'I build mobile and web products end to end, from API contracts and data models to Flutter, Vue and React clients running in production.',
  availability: 'Open to opportunities',
  about: [
    'I’m a software engineer based in Medellín, Colombia, available for remote work worldwide, with 3+ years of technical experience, and a final-semester Systems and Informatics Engineering student at Universidad Nacional de Colombia.',
    'I deliver features from requirements through production support, using clean architecture, API and database design, and asynchronous event-driven workflows across web and mobile clients. I join planning and requirements refinement to turn business problems into technical solutions.',
    'On the infrastructure side I work with Linux, Docker, Kubernetes, CI/CD, AWS and observability with Prometheus and Grafana, backed by Fortinet and AWS Academy certifications in cybersecurity and cloud security.',
  ],
  stats: [
    { value: '3+', label: 'Years of technical experience' },
    { value: '4', label: 'Roles across web, mobile & teaching' },
    { value: '14', label: 'Certifications' },
  ],
  experience: [
    {
      company: 'Activeone',
      role: 'Software Engineer',
      start: 'May 2025',
      end: 'Present',
      location: 'Medellín · Remote',
      current: true,
      summary:
        'Full-stack web and mobile features end to end, from discovery and technical design through implementation, code review and production support.',
      highlights: [
        'Join planning and requirements refinement, and propose technical solutions to business problems with product and engineering partners.',
        'Apply clean architecture so domain rules, API contracts and client behavior stay consistent across web and mobile.',
        'Manage data models, queries and integrity between databases and application services.',
        'Design asynchronous event-driven flows for integrations and background processing.',
        'Keep authentication, error handling and delivery flows predictable in production.',
      ],
      tech: ['Flutter', 'Vue', 'React', 'REST APIs', 'Event-driven'],
    },
    {
      company: 'Freelance',
      role: 'Frontend Developer',
      start: 'Jun 2024',
      end: 'Oct 2024',
      location: 'Remote',
      summary: 'Client-facing web interfaces with React and TypeScript.',
      highlights: [
        'Built reusable components with clear state boundaries and consistent API integration.',
        'Applied responsive layout, accessible structure, typed UI contracts and explicit loading and error states.',
        'Used Git for small reviewable changes and Docker so local environments matched delivery.',
      ],
      tech: ['React', 'TypeScript', 'Docker', 'Git'],
    },
    {
      company: 'Universidad Nacional de Colombia',
      role: 'Auxiliary Student · Web Management',
      start: 'Aug 2024',
      end: 'Jul 2025',
      location: 'Medellín · On-site',
      summary:
        'Managed the Bienestar Minas website and the faculty’s internal student records.',
      highlights: [
        'Managed the site with Joomla, Bootstrap, HTML, CSS and JavaScript.',
        'Worked with secretaries, lawyers, social workers and psychologists to turn operational needs into site updates, data and reports.',
        'Maintained databases, supported workshops and automated repetitive tasks with Python.',
      ],
      tech: ['Joomla', 'Bootstrap', 'JavaScript', 'Python', 'SQL'],
    },
    {
      company: 'Universidad Nacional de Colombia',
      role: 'Teaching Assistant (Monitor)',
      start: 'Feb 2023',
      end: 'Jul 2024',
      location: 'Medellín · Hybrid',
      summary: 'Supported courses with grading, automation and in-class sessions.',
      highlights: [
        'Graded assignments and automated recurring academic tasks with Excel, Python and Apps Script.',
        'Led sessions and presentations for classes of up to 200 students.',
      ],
      tech: ['Python', 'Apps Script', 'Excel'],
    },
  ],
  projects: [
    {
      id: 'sigap',
      title: 'SIGAP',
      kind: 'Web app · PWA',
      description:
        'Prepaid lunch system for the Facultad de Minas cafeteria at UNAL Medellín. Students buy their lunch in an installable PWA and redeem it with a QR ticket; the cafeteria manages menus, users and discounts, scans tickets and follows sales on a live dashboard.',
      tech: ['TypeScript', 'PWA', 'Supabase', 'PostgreSQL', 'Edge Functions', 'Turborepo', 'Playwright'],
      live: 'https://app-sigap.luisvarela.dev/',
      admin: 'https://admin-sigap.luisvarela.dev/dashboard',
      icon: 'lucide:layout-dashboard',
      logo: '/projects/sigap/logo.svg',
      images: sigapImages('en'),
    },
    {
      id: 'pounce',
      title: 'Pounce',
      kind: 'Mobile app · PWA',
      description:
        'Vertical jump meter that runs entirely in the browser. Record a jump or import a slow-motion clip, mark takeoff and landing frame by frame, and Pounce works out the height from the flight time, to about ±1 cm at 240 fps. It works offline with no account or backend: history, animal ranks, personal records and stats stay on the device, with JSON/CSV export. It can also find the takeoff and landing for you with on-device pose detection.',
      tech: ['Astro', 'Svelte', 'TypeScript', 'Tailwind CSS', 'PWA', 'Dexie / IndexedDB', 'MediaPipe', 'Vitest', 'Cloudflare Pages'],
      live: 'https://pounce.luisvarela.dev/',
      icon: 'lucide:paw-print',
      logo: '/projects/pounce/logo.svg',
      images: pounceImages('en'),
    },
    {
      id: 'hydrodrag',
      title: 'Hydrodrag',
      kind: 'Desktop app · Simulation',
      description:
        'Swimming drag visualizer and stroke analyzer for Windows, Linux and macOS. It models the swimmer as 16 body segments and estimates form, wave and skin-friction drag in real time, with surface heatmaps and force arrows. Coaches and athletes can compare positions, play and edit full stroke cycles, and see where the resistance comes from without a full CFD run.',
      tech: ['Rust', 'Bevy', 'egui', 'Astro', 'TypeScript', 'GitHub Actions', 'Cloudflare Pages'],
      repo: 'https://github.com/LuisVarel4/Hydrodrag',
      live: 'https://hydrodrag.luisvarela.dev/',
      icon: 'lucide:waves',
      logo: '/projects/hydrodrag/logo.svg',
      images: hydrodragImages('en'),
    },
    {
      id: 'qr-fast',
      title: 'QR fast',
      kind: 'Chrome extension',
      description:
        'Chrome extension that makes a QR code from any page and gives it a style: 16 looks, your logo in the middle, your colors and 6 animations. Every change is test-scanned, so you know the code can be read before you print it. It also scans codes from a page, an image or the camera, makes up to 500 at once, and does it all on your device, with no account or tracking.',
      tech: ['JavaScript', 'Chrome Extension (MV3)', 'Canvas', 'SVG', 'Service Worker', 'Playwright', 'ZXing'],
      live: qrFastStore || undefined,
      soon: 'Coming soon to the Chrome Web Store',
      icon: 'lucide:qr-code',
      logo: '/projects/qr-fast/logo.webp',
      images: qrFastImages('en'),
    },
    {
      id: 'chrome-themes',
      title: 'Chrome themes',
      kind: 'Browser themes',
      description:
        'Original light and dark themes for Google Chrome, with artwork along the bottom of every new tab: swimmers in a pool, and a university campus in green or wine red. The artwork is drawn with code, and a check stops the build if any text would be hard to read. They contain only colors and images, so they ask for no permissions and collect nothing.',
      tech: ['Python', 'Pillow', 'Chrome Themes (MV3)', 'Generative art'],
      soon: themesInStore ? undefined : 'Coming soon to the Chrome Web Store',
      icon: 'lucide:palette',
      logo: '/projects/chrome-themes/logo.svg',
      images: chromeThemeImages('en'),
    },
  ],
  tech: [
    { title: 'Mobile', items: techItems.mobile },
    { title: 'Frontend', items: techItems.frontend },
    { title: 'Backend', items: techItems.backend },
    { title: 'Databases', items: techItems.data },
    { title: 'Cloud & DevOps', items: techItems.devops },
    { title: 'Security & AI', items: techItems.securityAi },
  ],
  certifications,
  education: [
    {
      school: 'Universidad Nacional de Colombia',
      degree: 'Systems & Informatics Engineering · final semester',
      period: 'Oct 2021 — Present',
      location: 'Medellín',
      main: true,
    },
    {
      school: 'Coursera',
      degree: 'Diploma · Data Science',
      period: 'Feb 2023 — Apr 2023',
    },
    {
      school: 'Universidad del Norte',
      degree: 'Diploma · Programming & Web Development',
      period: '2020',
    },
  ],
  hobbies: [
    {
      title: 'Swimming',
      description: 'Competitive swimmer with medals representing Universidad Nacional.',
      icon: 'lucide:waves',
      url: hobbyLinks.swimcloud,
      linkLabel: 'Swimcloud',
    },
    {
      title: 'Water polo',
      description: 'Team sport in the pool, with medals representing Universidad Nacional.',
      icon: 'lucide:volleyball',
    },
    {
      title: 'Chess',
      description: 'Strategy, patience and calculation. Challenge me to a game.',
      icon: 'lucide:chess-knight',
      url: hobbyLinks.chess,
      linkLabel: 'Chess.com',
    },
    {
      title: 'Competitive programming',
      description: 'Algorithm contests in national and international competitions, with medals.',
      icon: 'lucide:trophy',
      url: hobbyLinks.codeforces,
      linkLabel: 'Codeforces',
    },
  ],
  cvUrl: cv.en,
};
