import type { ProjectId } from './types';

/** Privacy policies, published at /projects/<id>/privacy/ and /es/projects/<id>/privacy/.
 *  App stores link to those addresses, so don't change them. Keep both languages in step, and `updated` too. */
export interface PrivacyPolicy {
  metaTitle: string;
  metaDescription: string;
  /** The policy in two or three sentences */
  summary: string;
  sections: { title: string; text?: string[]; items?: { term: string; text: string }[] }[];
}

const qrFast: { updated: Date; en: PrivacyPolicy; es: PrivacyPolicy } = {
  updated: new Date('2026-12-26'),
  en: {
    metaTitle: 'QR fast Privacy Policy · Luis Varela',
    metaDescription: 'What the QR fast Chrome extension reads, what it saves on your device and why nothing is sent to the developer.',
    summary:
      'QR fast is a Chrome extension that makes and scans QR codes. It has no server, account, analytics or ads. The extension does not send your data to the developer, and the developer does not sell or share it.',
    sections: [
      {
        title: 'What it uses, and when',
        text: ['All of this happens on your device:'],
        items: [
          { term: 'Address of the current page', text: 'Read when you open the extension, to make a code for that page.' },
          { term: 'Links and selected text', text: 'Read only when you choose QR fast in the right-click menu.' },
          { term: 'What is visible in the tab', text: 'Captured only when you ask to scan a page, an area or an image. It is used to find the code and then discarded.' },
          { term: 'Camera', text: 'Used only while you scan with it. Video is not recorded.' },
          { term: 'Clipboard', text: 'Read only if you allow it and use a clipboard feature.' },
          { term: 'What you type, and your logo', text: 'Used to draw your code.' },
        ],
      },
      {
        title: 'What it saves on your device',
        items: [
          { term: 'Settings and last design', text: 'Kept in Chrome’s local storage, including your logo.' },
          { term: 'History', text: 'Off unless you turn it on. It then keeps the codes you download, copy, print or scan.' },
          { term: 'Wi-Fi passwords', text: 'Codes made with the Wi-Fi form are never added to history. If history is on, a Wi-Fi code that you scan or paste as text is saved like any other, with its password.' },
          { term: 'Temporary data', text: 'What a QR fast window needs to open, such as the page address. Chrome deletes it when it closes.' },
        ],
      },
      {
        title: 'How to delete it',
        text: ['You can delete one code or the whole history inside the extension. Removing QR fast from Chrome deletes everything it saved.'],
      },
      {
        title: 'Internet connections',
        text: [
          'When you right-click an image to scan it, the extension may load that image again from the website that hosts it. If you open a link or write to the developer, your browser or email app handles that. The extension makes no other connections.',
        ],
      },
      {
        title: 'Limited Use',
        text: ['QR fast’s use of information complies with the Chrome Web Store User Data Policy, including the Limited Use requirements.'],
      },
      {
        title: 'Outside the extension',
        text: [
          'This policy covers the QR fast extension. The Chrome Web Store has its own privacy policy, from Google. This website uses Google Analytics only if you accept it, and those statistics have no connection with the extension.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Política de Privacidad de QR fast · Luis Varela',
    metaDescription: 'Qué lee la extensión de Chrome QR fast, qué guarda en tu dispositivo y por qué no le envía nada al desarrollador.',
    summary:
      'QR fast es una extensión de Chrome que crea y escanea códigos QR. No tiene servidor, cuentas, analítica ni anuncios. La extensión no le envía tus datos al desarrollador, y el desarrollador no los vende ni los comparte.',
    sections: [
      {
        title: 'Qué usa y cuándo',
        text: ['Todo esto pasa en tu dispositivo:'],
        items: [
          { term: 'Dirección de la página actual', text: 'Se lee cuando abres la extensión, para crear un código de esa página.' },
          { term: 'Enlaces y texto seleccionado', text: 'Se leen solo cuando eliges QR fast en el menú del clic derecho.' },
          { term: 'Lo que se ve en la pestaña', text: 'Se captura solo cuando pides escanear una página, un área o una imagen. Se usa para encontrar el código y luego se descarta.' },
          { term: 'Cámara', text: 'Se usa solo mientras escaneas con ella. No se graba video.' },
          { term: 'Portapapeles', text: 'Se lee solo si lo permites y usas una función del portapapeles.' },
          { term: 'Lo que escribes y tu logo', text: 'Se usan para dibujar tu código.' },
        ],
      },
      {
        title: 'Qué guarda en tu dispositivo',
        items: [
          { term: 'Ajustes y último diseño', text: 'Quedan en el almacenamiento local de Chrome, incluido tu logo.' },
          { term: 'Historial', text: 'Está apagado hasta que lo actives. Desde ese momento guarda los códigos que descargas, copias, imprimes o escaneas.' },
          { term: 'Contraseñas de Wi-Fi', text: 'Los códigos creados con el formulario de Wi-Fi nunca van al historial. Si el historial está activo, un código de Wi-Fi que escaneas o pegas como texto se guarda como cualquier otro, con su contraseña.' },
          { term: 'Datos temporales', text: 'Lo que una ventana de QR fast necesita para abrirse, como la dirección de la página. Chrome los borra al cerrarse.' },
        ],
      },
      {
        title: 'Cómo borrarlo',
        text: ['Puedes borrar un código o todo el historial dentro de la extensión. Si quitas QR fast de Chrome, se borra todo lo que guardó.'],
      },
      {
        title: 'Conexiones a internet',
        text: [
          'Cuando haces clic derecho en una imagen para escanearla, la extensión puede volver a cargarla desde el sitio que la aloja. Si abres un enlace o le escribes al desarrollador, de eso se encarga tu navegador o tu app de correo. La extensión no hace ninguna otra conexión.',
        ],
      },
      {
        title: 'Uso limitado',
        text: ['El uso que QR fast hace de la información cumple la Política de Datos del Usuario de Chrome Web Store, incluidos los requisitos de Uso Limitado.'],
      },
      {
        title: 'Fuera de la extensión',
        text: [
          'Esta política cubre la extensión QR fast. Chrome Web Store tiene su propia política de privacidad, la de Google. Este sitio web usa Google Analytics solo si lo aceptas, y esas estadísticas no tienen relación con la extensión.',
        ],
      },
    ],
  },
};

export const privacyPolicies: Partial<Record<ProjectId, typeof qrFast>> = { 'qr-fast': qrFast };
export const privacyIds = Object.keys(privacyPolicies) as ProjectId[];
