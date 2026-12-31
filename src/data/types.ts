/** Icon names come from Iconify: "simple-icons:*" (brand logos) or "lucide:*" (UI icons).
 *  Browse: https://icon-sets.iconify.design/simple-icons/  and  https://lucide.dev/icons/ */
export type IconName = string;

export interface Stat {
  value: string;
  label: string;
}

export interface Experience {
  company: string;
  role: string;
  /** Free text, e.g. "May 2025" */
  start: string;
  end: string;
  location: string;
  summary: string;
  highlights: string[];
  tech: string[];
  current?: boolean;
}

/** Projects with their own page (/projects/<id>/). Texts live in projects.en.ts and projects.es.ts. */
export const projectIds = ['melondice', 'canasta-al-dia', 'streets-simulator', 'pounce', 'hydrodrag', 'sigap', 'qr-fast', 'chrome-themes'] as const;
export type ProjectId = (typeof projectIds)[number];

export interface Project {
  id: ProjectId;
  title: string;
  kind: string;
  description: string;
  tech: string[];
  repo?: string;
  live?: string;
  /** Shown while the app is not out yet, beside the live link if there is one (e.g. its website) */
  soon?: string;
  /** Second live link, e.g. an admin panel */
  admin?: string;
  icon: IconName;
  /** The app's own logo, under public/ (copied from the app's repository) */
  logo: string;
  /** Screenshots shown in the card's gallery; the first one is the cover. */
  images?: ProjectImage[];
}

export interface ProjectImage {
  /** Path under public/, e.g. /projects/sigap/web1.webp */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** "mobile" shots are tall phone mockups and are shown narrower. */
  device: 'web' | 'mobile';
}

/** A box in a diagram */
export interface DiagramNode {
  title: string;
  text: string;
  icon?: IconName;
}

export type Diagram = { title: string; text?: string } & (
  /** Numbered steps joined by arrows; `outcomes` are the possible results of the last one. */
  | { type: 'steps'; steps: DiagramNode[]; outcomes?: { title: string; text: string; ok: boolean }[] }
  /** Stacked layers; `link` names what goes from a layer to the next one. */
  | { type: 'layers'; layers: { label: string; nodes: DiagramNode[]; link?: string }[] }
  /** Pounce: the jump arc and what one frame of error costs at each frame rate */
  | { type: 'jump'; labels: Record<'takeoff' | 'landing' | 'height' | 'airTime' | 'fps' | 'frames' | 'error' | 'example', string> }
  /** Hydrodrag: drag of the same swimmer in different poses */
  | { type: 'drag'; labels: Record<'form' | 'friction' | 'wave' | 'pose' | 'total' | 'table' | 'axis', string>; poses: string[] }
);

/** Everything on a project's own page that is not already on its card. */
export interface ProjectDetail {
  /** <title> and meta description */
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  facts: { label: string; value: string }[];
  overview: string[];
  features: DiagramNode[];
  diagrams: Diagram[];
  decisions: { title: string; text: string }[];
  /** What it doesn't do yet, or can't do */
  limits: string[];
}

export interface TechGroup {
  title: string;
  items: { name: string; icon: IconName }[];
}

export interface Certification {
  name: string;
  issuer: string;
  date?: string;
  url?: string;
  icon: IconName;
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  location?: string;
  main?: boolean;
}

export interface Hobby {
  title: string;
  description: string;
  icon: IconName;
  /** Optional external profile, e.g. Swimcloud or Chess.com */
  url?: string;
  linkLabel?: string;
  /** Pages on other sites that mention this, e.g. news or official results */
  mentions?: { label: string; url: string }[];
}

export interface Profile {
  name: string;
  /** Legal name, as other sites write it. Search engines read it as the same person as `name`. */
  fullName: string;
  firstName: string;
  lastName: string;
  role: string;
  headline: string;
  location: string;
  /** Short line under the name in the hero */
  pitch: string;
  availability: string;
  about: string[];
  stats: Stat[];
  experience: Experience[];
  projects: Project[];
  tech: TechGroup[];
  certifications: Certification[];
  education: Education[];
  hobbies: Hobby[];
  /** Path inside /public (e.g. "/cv/file.pdf"), or empty string to hide the "Download CV" buttons */
  cvUrl: string;
}
