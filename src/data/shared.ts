import type { Certification, TechGroup } from './types';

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
  ],
  frontend: [
    { name: 'React', icon: 'simple-icons:react' },
    { name: 'Vue.js', icon: 'simple-icons:vuedotjs' },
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
    { name: 'Docker', icon: 'simple-icons:docker' },
    { name: 'Kubernetes', icon: 'simple-icons:kubernetes' },
    { name: 'Linux', icon: 'simple-icons:linux' },
    { name: 'Nginx', icon: 'simple-icons:nginx' },
    { name: 'GitHub Actions', icon: 'simple-icons:githubactions' },
    { name: 'Jenkins', icon: 'simple-icons:jenkins' },
    { name: 'Prometheus', icon: 'simple-icons:prometheus' },
    { name: 'Grafana', icon: 'simple-icons:grafana' },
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
