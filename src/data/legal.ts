import type { ProjectId } from './types';

/** Privacy policies and terms, published at /projects/<id>/privacy/ and /projects/<id>/terms/, and the same under /es/.
 *  App stores link to those addresses, so don't change them. Keep both languages in step, and `updated` too. */
export type LegalId = 'privacy' | 'terms';

interface LegalText {
  metaTitle: string;
  metaDescription: string;
  /** The document in two or three sentences */
  summary: string;
  sections: { title: string; text?: string[]; items?: { term: string; text: string }[] }[];
}

interface LegalDoc { updated: Date; en: LegalText; es: LegalText }

const qrFastPrivacy: LegalDoc = {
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

const chromeThemesPrivacy: LegalDoc = {
  updated: new Date('2026-12-26'),
  en: {
    metaTitle: 'Chrome Themes Privacy Policy · Luis Varela',
    metaDescription: 'The Google Chrome themes by Luis Varela contain only colors and images. They do not collect, save or send any data.',
    summary:
      'My Google Chrome themes contain only colors and images. They have no code that runs, ask for no permissions, and do not collect, save, send, sell or share any data about you.',
    sections: [
      {
        title: 'Which themes it covers',
        text: ['Every Google Chrome theme that I publish in the Chrome Web Store with a link to this page, in its light and dark versions.'],
      },
      {
        title: 'What a theme can do',
        text: [
          'A theme changes the colors of the browser and the background of the new tab page. It cannot read the pages you visit, your history, your searches or what you type.',
          'The images are inside the package, so the theme does not connect to the internet.',
        ],
      },
      {
        title: 'What Google handles',
        items: [
          { term: 'Chrome', text: 'Remembers which theme you use. If you turn on sync, Google may also save that choice in your account.' },
          { term: 'Chrome Web Store', text: 'Google processes your visit and the installation under its own privacy policy. It shows me general statistics, such as the number of installs, and the reviews that people publish.' },
        ],
      },
      {
        title: 'How to remove a theme',
        text: ['In Chrome, open Settings, then Appearance, and choose “Reset to default”. My themes leave no data of their own behind.'],
      },
      {
        title: 'Outside the themes',
        text: ['This website uses Google Analytics only if you accept it. Those statistics have no connection with the themes.'],
      },
      {
        title: 'Changes',
        text: ['If a theme ever works differently, I will update this page and its date before publishing that version.'],
      },
    ],
  },
  es: {
    metaTitle: 'Política de Privacidad de los Temas de Chrome · Luis Varela',
    metaDescription: 'Los temas para Google Chrome de Luis Varela solo contienen colores e imágenes. No recopilan, guardan ni envían ningún dato.',
    summary:
      'Mis temas para Google Chrome solo contienen colores e imágenes. No tienen código que se ejecute, no piden permisos y no recopilan, guardan, envían, venden ni comparten ningún dato tuyo.',
    sections: [
      {
        title: 'Qué temas cubre',
        text: ['Todos los temas para Google Chrome que publico en Chrome Web Store con un enlace a esta página, en sus versiones clara y oscura.'],
      },
      {
        title: 'Qué puede hacer un tema',
        text: [
          'Un tema cambia los colores del navegador y el fondo de la página de nueva pestaña. No puede leer las páginas que visitas, tu historial, tus búsquedas ni lo que escribes.',
          'Las imágenes vienen dentro del paquete, así que el tema no se conecta a internet.',
        ],
      },
      {
        title: 'De qué se encarga Google',
        items: [
          { term: 'Chrome', text: 'Recuerda qué tema usas. Si activas la sincronización, Google también puede guardar esa elección en tu cuenta.' },
          { term: 'Chrome Web Store', text: 'Google procesa tu visita y la instalación según su propia política de privacidad. A mí me muestra estadísticas generales, como el número de instalaciones, y las reseñas que publica la gente.' },
        ],
      },
      {
        title: 'Cómo quitar un tema',
        text: ['En Chrome, abre Configuración, luego Aspecto, y elige “Restablecer configuración predeterminada”. Mis temas no dejan datos propios guardados.'],
      },
      {
        title: 'Fuera de los temas',
        text: ['Este sitio web usa Google Analytics solo si lo aceptas. Esas estadísticas no tienen relación con los temas.'],
      },
      {
        title: 'Cambios',
        text: ['Si algún día un tema funciona de otra forma, actualizaré esta página y su fecha antes de publicar esa versión.'],
      },
    ],
  },
};

const chromeThemesTerms: LegalDoc = {
  updated: new Date('2026-12-26'),
  en: {
    metaTitle: 'Chrome Themes Terms and Conditions · Luis Varela',
    metaDescription: 'Terms for using the Google Chrome themes by Luis Varela: free to install and use, with original artwork and no warranty.',
    summary:
      'My Google Chrome themes are free to install and use. The artwork is mine, so please don’t sell it or publish it as your own. By installing a theme you accept these terms.',
    sections: [
      {
        title: 'Which themes they cover',
        text: ['Every Google Chrome theme that I, Luis Varela, publish in the Chrome Web Store with a link to this page, in its light and dark versions.'],
      },
      {
        title: 'What you can do',
        text: ['Install and use the themes for free, on all your devices, at home or at work. You can also share screenshots of your browser and links to the store page.'],
      },
      {
        title: 'What needs my permission',
        text: ['Selling the themes, publishing copies or modified versions, or using the artwork in another product. Write to me first.'],
      },
      {
        title: 'Ownership',
        text: ['The drawings and the design of the themes are my work, and I keep the rights to them. Names, brands and logos of others belong to their owners.'],
      },
      {
        title: 'Independent project',
        text: [
          'These themes are not made, sponsored or endorsed by Google. Google Chrome and Chrome Web Store are trademarks of Google LLC.',
          'Ciudad Blanca and Ciudad Blanca Wine are unofficial. They use colors inspired by the Universidad Nacional de Colombia, which has no affiliation with them and has not endorsed them.',
        ],
      },
      {
        title: 'No warranty',
        text: [
          'The themes are provided as they are. Chrome can change how it shows themes, so I can’t promise that they will always look the same or stay available.',
          'As far as the law allows, I am not liable for damages that come from using them. Nothing here limits the rights that consumer law gives you.',
        ],
      },
      {
        title: 'Google’s terms',
        text: ['Chrome and the Chrome Web Store have their own terms, from Google, which also apply when you use them.'],
      },
      {
        title: 'Ending and changes',
        text: [
          'You can stop using a theme at any time by removing it from Chrome.',
          'If I change these terms, I will update this page and its date. The laws of Colombia apply, without taking away the protection you have where you live.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Términos y Condiciones de los Temas de Chrome · Luis Varela',
    metaDescription: 'Términos de uso de los temas para Google Chrome de Luis Varela: gratis para instalar y usar, con ilustraciones originales y sin garantía.',
    summary:
      'Mis temas para Google Chrome se pueden instalar y usar gratis. Las ilustraciones son mías, así que no las vendas ni las publiques como tuyas. Al instalar un tema aceptas estos términos.',
    sections: [
      {
        title: 'Qué temas cubren',
        text: ['Todos los temas para Google Chrome que yo, Luis Varela, publico en Chrome Web Store con un enlace a esta página, en sus versiones clara y oscura.'],
      },
      {
        title: 'Qué puedes hacer',
        text: ['Instalar y usar los temas gratis, en todos tus dispositivos, en la casa o en el trabajo. También puedes compartir capturas de tu navegador y enlaces a la página de la tienda.'],
      },
      {
        title: 'Qué necesita mi permiso',
        text: ['Vender los temas, publicar copias o versiones modificadas, o usar las ilustraciones en otro producto. Escríbeme primero.'],
      },
      {
        title: 'Propiedad',
        text: ['Los dibujos y el diseño de los temas son obra mía y conservo sus derechos. Los nombres, marcas y logos de otros son de sus dueños.'],
      },
      {
        title: 'Proyecto independiente',
        text: [
          'Google no hace, patrocina ni respalda estos temas. Google Chrome y Chrome Web Store son marcas de Google LLC.',
          'Ciudad Blanca y Ciudad Blanca Wine no son oficiales. Usan colores inspirados en la Universidad Nacional de Colombia, que no tiene afiliación con ellos ni los ha respaldado.',
        ],
      },
      {
        title: 'Sin garantía',
        text: [
          'Los temas se entregan tal como están. Chrome puede cambiar la forma en que los muestra, así que no puedo prometer que siempre se vean igual ni que sigan disponibles.',
          'Hasta donde lo permita la ley, no respondo por daños que resulten de usarlos. Nada de esto limita los derechos que te da la ley como consumidor.',
        ],
      },
      {
        title: 'Términos de Google',
        text: ['Chrome y Chrome Web Store tienen sus propios términos, los de Google, que también aplican cuando los usas.'],
      },
      {
        title: 'Terminación y cambios',
        text: [
          'Puedes dejar de usar un tema en cualquier momento quitándolo de Chrome.',
          'Si cambio estos términos, actualizaré esta página y su fecha. Aplican las leyes de Colombia, sin quitarte la protección que tengas donde vives.',
        ],
      },
    ],
  },
};

/** Documents of each project. The key is the end of the address. */
export const legalDocs: Partial<Record<ProjectId, Partial<Record<LegalId, LegalDoc>>>> = {
  'qr-fast': { privacy: qrFastPrivacy },
  'chrome-themes': { privacy: chromeThemesPrivacy, terms: chromeThemesTerms },
};

export const legalIdsOf = (project: ProjectId) => Object.keys(legalDocs[project] ?? {}) as LegalId[];

/** Paths for the [doc].astro pages. A new list each time: Astro keeps its own notes on the one it gets. */
export const legalPaths = () => (Object.keys(legalDocs) as ProjectId[]).flatMap((project) =>
  legalIdsOf(project).map((doc) => ({ params: { project, doc }, props: { project, doc } })),
);
