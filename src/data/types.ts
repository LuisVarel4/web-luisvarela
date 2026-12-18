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

export interface Project {
  title: string;
  kind: string;
  description: string;
  tech: string[];
  repo?: string;
  live?: string;
  /** Second live link, e.g. an admin panel */
  admin?: string;
  icon: IconName;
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
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  headline: string;
  location: string;
  /** Short line under the name in the hero */
  pitch: string;
  availability: string;
  focus: string;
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
