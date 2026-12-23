import type { Lang, SectionId } from '../i18n/ui';
import type { Cue } from '../scripts/pixel';

/**
 * Texts of the hidden pages:
 * - /lonely: opened by the rocket in the hobbies section
 * - /amaze: opened by the astronaut in the contact section
 * - /stay: opened by the space station in the education section
 */
export type HiddenId = 'lonely' | 'amaze' | 'stay';

export interface HiddenLine {
  text: string;
  /** Said by a character instead of the narrator. */
  voice?: boolean;
  /** What happens in the scene from this line on. */
  cue?: Cue;
}

export interface HiddenContent {
  title: string;
  description: string;
  /** Accessible name of the link that opens the page. */
  trigger: string;
  scene: string;
  lines: HiddenLine[];
}

/** Section with the link to each page, its background song (in public/audio) and what it pays tribute to. */
export const hiddenMeta: Record<HiddenId, { from: SectionId; audio: string; song: string; artist: string; film: string }> = {
  lonely: { from: 'hobbies', audio: '/audio/ost1.mp3', song: 'Beyond the Badlands', artist: 'Silver Maple', film: 'Blade Runner 2049 (2017)' },
  // This file starts at 1:14 of the song; the full one is in references/audio
  amaze: { from: 'contact', audio: '/audio/ost2.mp3', song: 'Sign of the Times', artist: 'Harry Styles', film: 'Project Hail Mary (2026)' },
  // This file starts at 0:33 of the song; the full one is in references/audio
  stay: { from: 'education', audio: '/audio/ost3.mp3', song: 'Cornfield Chase', artist: 'Hans Zimmer', film: 'Interstellar (2014)' },
};

export const hiddenUi = {
  en: { back: 'Back', play: 'Play music', stop: 'Stop music', next: 'Next', again: 'Again', music: 'Music', tribute: 'Non-commercial fan tribute to', rights: 'Not affiliated. Film and music belong to their owners.' },
  es: { back: 'Volver', play: 'Poner música', stop: 'Quitar música', next: 'Siguiente', again: 'Otra vez', music: 'Música', tribute: 'Homenaje sin fines comerciales a', rights: 'Sin afiliación. La película y la música son de sus dueños.' },
} as const;

export const hidden: Record<HiddenId, Record<Lang, HiddenContent>> = {
  lonely: {
    en: {
      title: 'You look lonely',
      description: 'A small reminder, hidden behind the code.',
      trigger: 'Board the rocket',
      scene: 'Pixel art scene: a tiny person on a broken bridge looks at a giant hologram of the Earth over a ruined, flooded city.',
      lines: [
        { text: 'You look lonely.', voice: true },
        { text: 'I can fix that.', voice: true },
        { text: 'Machines can talk to us now. They write, they draw, they code, and they never get tired of listening.' },
        { text: 'AI is changing how we work, how we learn, even who we turn to at 3 a.m.' },
        { text: 'But it has never felt cold water, or lost a game to a friend, or missed anyone.' },
        { text: 'It can save you an hour. What you do with that hour is still up to you.' },
        { text: 'So call someone. Go outside. Stay a little longer.', cue: { company: true } },
        { text: 'Remember to live.', cue: { company: true } },
      ],
    },
    es: {
      title: 'Te ves muy solo',
      description: 'Un pequeño recordatorio, escondido detrás del código.',
      trigger: 'Subir al cohete',
      scene: 'Escena en pixel art: una persona diminuta en un puente roto mira un holograma gigante de la Tierra sobre una ciudad inundada y en ruinas.',
      lines: [
        { text: 'Te ves muy solo.', voice: true },
        { text: 'Yo puedo arreglarlo.', voice: true },
        { text: 'Las máquinas ya hablan con nosotros. Escriben, dibujan, programan y nunca se cansan de escuchar.' },
        { text: 'La IA está cambiando cómo trabajamos, cómo aprendemos y hasta a quién buscamos a las 3 de la mañana.' },
        { text: 'Pero nunca ha sentido el agua fría, ni ha perdido una partida con un amigo, ni ha extrañado a nadie.' },
        { text: 'Puede ahorrarte una hora. Qué haces con esa hora sigue siendo cosa tuya.' },
        { text: 'Así que llama a alguien. Sal. Quédate un rato más.', cue: { company: true } },
        { text: 'Acuérdate de vivir.', cue: { company: true } },
      ],
    },
  },
  amaze: {
    en: {
      title: 'Amaze, amaze, amaze',
      description: 'Two friends in front of a green planet.',
      trigger: 'Follow the astronaut',
      scene: 'Pixel art scene: an astronaut and a five-legged alien made of rock stand on the hull of their ship, in front of a green planet with orange storms. At times everything turns red and fills with floating points of light.',
      lines: [
        { text: 'Twelve light-years from home, someone else was looking at the same planet.', cue: { shot: 'wide' } },
        { text: 'They had no language in common, no air in common, not even a common idea of light.', cue: { shot: 'wide' } },
        { text: 'So they started with what they did share: numbers, patience and curiosity.', cue: { shot: 'hull' } },
        { text: 'The answer was all around them. They just had to look at it in a different light.', cue: { shot: 'red' } },
        { text: 'Nobody solves the big problems alone.', cue: { shot: 'red' } },
        { text: 'Amaze. Amaze. Amaze.', voice: true, cue: { shot: 'hull', act: 'cheer' } },
        { text: 'So say hello first. You never know who is out there.', cue: { shot: 'hull', act: 'bump' } },
      ],
    },
    es: {
      title: 'Asombro, asombro, asombro',
      description: 'Dos amigos frente a un planeta verde.',
      trigger: 'Seguir al astronauta',
      scene: 'Escena en pixel art: un astronauta y un alienígena de roca con cinco patas están sobre el casco de su nave, frente a un planeta verde con tormentas naranjas. A ratos todo se vuelve rojo y se llena de puntos de luz que flotan.',
      lines: [
        { text: 'A doce años luz de casa, alguien más miraba el mismo planeta.', cue: { shot: 'wide' } },
        { text: 'No compartían idioma, ni aire, ni siquiera la misma idea de la luz.', cue: { shot: 'wide' } },
        { text: 'Así que empezaron por lo que sí tenían en común: los números, la paciencia y la curiosidad.', cue: { shot: 'hull' } },
        { text: 'La respuesta estaba a su alrededor. Solo había que mirarla con otra luz.', cue: { shot: 'red' } },
        { text: 'Nadie resuelve los grandes problemas a solas.', cue: { shot: 'red' } },
        { text: 'Asombro. Asombro. Asombro.', voice: true, cue: { shot: 'hull', act: 'cheer' } },
        { text: 'Así que saluda primero. Nunca sabes quién está ahí afuera.', cue: { shot: 'hull', act: 'bump' } },
      ],
    },
  },
  stay: {
    en: {
      title: 'Keep learning',
      description: 'A long trip, a big wave, a black hole and a library.',
      trigger: 'Board the space station',
      scene: 'Pixel art in four scenes: a ring-shaped ship crosses a red and blue nebula; two astronauts and a robot made of slabs stand in shallow water as a mountain-sized wave comes; the ship passes a giant black hole; and an astronaut floats inside an endless library.',
      lines: [
        { text: 'Every journey starts with a question you can’t answer yet.', cue: { shot: 'travel' } },
        { text: 'You study, you prepare, and still nobody can tell you what is on the other side.', cue: { shot: 'travel' } },
        { text: 'Those aren’t mountains.', voice: true, cue: { shot: 'wave' } },
        { text: 'Some lessons come all at once, and no class gets you ready for them.', cue: { shot: 'wave' } },
        { text: 'Time is the one thing you never get back. Choose well where you spend it.', cue: { shot: 'hole' } },
        { text: 'Nothing you learn is lost. It waits on a shelf until someone needs it.', cue: { shot: 'library' } },
        { text: 'And the people who believed in you are still there, on every page.', cue: { shot: 'library' } },
        { text: 'Keep going. Keep learning.', cue: { shot: 'library', act: 'touch' } },
      ],
    },
    es: {
      title: 'Sigue aprendiendo',
      description: 'Un viaje largo, una ola enorme, un agujero negro y una biblioteca.',
      trigger: 'Abordar la estación espacial',
      scene: 'Pixel art en cuatro escenas: una nave en forma de anillo cruza una nebulosa roja y azul; dos astronautas y un robot hecho de bloques están en agua poco profunda mientras llega una ola del tamaño de una montaña; la nave pasa junto a un agujero negro gigante; y un astronauta flota dentro de una biblioteca infinita.',
      lines: [
        { text: 'Todo viaje empieza con una pregunta que todavía no sabes responder.', cue: { shot: 'travel' } },
        { text: 'Estudias, te preparas, y aun así nadie puede decirte qué hay al otro lado.', cue: { shot: 'travel' } },
        { text: 'Esas no son montañas.', voice: true, cue: { shot: 'wave' } },
        { text: 'Algunas lecciones llegan de golpe, y ninguna clase te prepara para ellas.', cue: { shot: 'wave' } },
        { text: 'El tiempo es lo único que no se recupera. Elige bien en qué lo gastas.', cue: { shot: 'hole' } },
        { text: 'Nada de lo que aprendes se pierde. Espera en un estante hasta que alguien lo necesite.', cue: { shot: 'library' } },
        { text: 'Y quienes creyeron en ti siguen ahí, en cada página.', cue: { shot: 'library' } },
        { text: 'Sigue adelante. Sigue aprendiendo.', cue: { shot: 'library', act: 'touch' } },
      ],
    },
  },
};
