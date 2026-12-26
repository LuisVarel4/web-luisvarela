import { qrFastStore } from './shared';
import type { ProjectDetail, ProjectId } from './types';

/** Textos de la página de cada proyecto (/es/projects/<id>/). Mantener al día con projects.en.ts. */
export const projectDetails: Record<ProjectId, ProjectDetail> = {
  sigap: {
    metaTitle: 'SIGAP: PWA de Almuerzos Prepagados con QR · Luis Varela',
    metaDescription:
      'Cómo funciona SIGAP: una PWA de almuerzos y un panel de cafetería con React, Supabase y PostgreSQL, y tickets QR que se canjean una sola vez.',
    tagline: 'Paga tu almuerzo antes, muestra un QR y come. Una app para compradores y un panel para la cafetería, sobre la misma base de datos.',
    facts: [
      { label: 'Tipo', value: 'PWA para compradores + panel web' },
      { label: 'Desarrollo', value: 'Nov – Dic 2026' },
      { label: 'Mi parte', value: 'Producto, diseño, full stack y despliegue' },
      { label: 'Estado', value: 'MVP en línea, con pagos simulados' },
    ],
    overview: [
      'SIGAP es un sistema de almuerzos prepagados para la cafetería de la Facultad de Minas de la UNAL Medellín. Los compradores eligen un menú, pagan antes de llegar y reciben un ticket QR. En la caja, el cajero lo escanea y entrega el almuerzo.',
      'Lo difícil no es el menú, sino sus reglas: un número limitado de almuerzos por menú, descuentos para estudiantes que aplican una vez al día y tickets que deben funcionar una sola vez, aunque varios cajeros escaneen al mismo tiempo. Todas esas reglas viven en la base de datos, así que ninguna app puede saltárselas.',
    ],
    features: [
      { title: 'Ingreso sin contraseña', text: 'Un código de 6 dígitos llega al correo. Solo los correos institucionales pueden crear una cuenta.', icon: 'lucide:mail-check' },
      { title: 'Compra anticipada', text: 'Menús de los próximos días, con los almuerzos disponibles y el descuento ya aplicado.', icon: 'lucide:utensils' },
      { title: 'Ticket QR', text: 'En la app y en el correo. Una vez abierto, también se ve sin conexión.', icon: 'lucide:qr-code' },
      { title: 'Escaneo en la caja', text: 'El panel lee el QR con la cámara, o se puede escribir el código.', icon: 'lucide:scan-line' },
      { title: 'Tablero en vivo', text: 'Los almuerzos vendidos, canjeados y disponibles se actualizan con cada compra y cada escaneo.', icon: 'lucide:activity' },
      { title: 'Gestión de la cafetería', text: 'Los administradores manejan menús, capacidad, roles y descuentos, y ven la analítica de ventas.', icon: 'lucide:sliders-horizontal' },
    ],
    diagrams: [
      {
        type: 'steps',
        title: 'Del menú al almuerzo',
        text: 'El recorrido de un ticket y todas las respuestas que puede recibir el cajero.',
        steps: [
          { title: 'Elegir', text: 'El comprador elige un menú. La app solo envía el id del menú, nunca un precio.' },
          { title: 'Comprar', text: 'La base de datos revisa el rol, la fecha y los almuerzos disponibles, calcula el precio y crea juntos el pedido y su ticket.' },
          { title: 'Recibir', text: 'El ticket aparece en la app y se envía por correo.' },
          { title: 'Escanear', text: 'El cajero escanea el QR. El ticket se revisa y se marca como usado en una sola operación.' },
        ],
        outcomes: [
          { title: 'Válido', text: 'Entregar el almuerzo', ok: true },
          { title: 'Ya canjeado', text: 'Se usó antes', ok: false },
          { title: 'Otro día', text: 'No es para hoy', ok: false },
          { title: 'Vencido', text: 'Su día ya pasó', ok: false },
          { title: 'No existe', text: 'Código desconocido', ok: false },
        ],
      },
      {
        type: 'layers',
        title: 'Arquitectura',
        text: 'Un solo monorepo en TypeScript reúne las dos apps, sus reglas y sistema de diseño compartidos, y el backend.',
        layers: [
          {
            label: 'Apps',
            nodes: [
              { title: 'PWA del comprador', text: 'React, instalable, funciona sin conexión', icon: 'lucide:smartphone' },
              { title: 'Panel de la cafetería', text: 'React, escáner QR con la cámara', icon: 'lucide:monitor' },
            ],
            link: 'Peticiones HTTPS · cambios en vivo',
          },
          {
            label: 'Supabase',
            nodes: [
              { title: 'Auth', text: 'Códigos por correo, solo direcciones institucionales', icon: 'lucide:key-round' },
              { title: 'Edge Functions', text: 'Pedidos, correos con el ticket y cambios de usuarios', icon: 'lucide:zap' },
              { title: 'Realtime', text: 'Cambios en pedidos y tickets', icon: 'lucide:radio' },
            ],
            link: 'Funciones SQL · seguridad por fila',
          },
          {
            label: 'Base de datos',
            nodes: [
              { title: 'PostgreSQL', text: 'Menús, pedidos, tickets y registro de escaneos, más las reglas del negocio', icon: 'lucide:database' },
              { title: 'Tarea nocturna', text: 'Marca como vencidos los tickets sin usar', icon: 'lucide:clock' },
            ],
          },
        ],
      },
    ],
    decisions: [
      { title: 'El último almuerzo se vende una vez', text: 'Al crear un pedido se bloquea la fila del menú mientras se cuentan los almuerzos vendidos. Si varias personas compran el último al mismo tiempo, una lo obtiene y las demás ven “agotado”.' },
      { title: 'Un ticket funciona una vez', text: 'El canje es una sola actualización en la base de datos, que solo coincide con un ticket válido para hoy. Dos cajeros que escanean el mismo código no pueden ver ambos la pantalla verde.' },
      { title: 'Un descuento por día', text: 'Se puede comprar más de un almuerzo, pero el descuento va al primero de cada día. Un bloqueo por comprador y día evita que varias peticiones paralelas lo obtengan dos veces.' },
      { title: 'Nunca se confía en el navegador', text: 'Los precios, roles y descuentos se deciden en el servidor, y todas las tablas tienen seguridad por fila: cada comprador solo puede leer sus propios pedidos y tickets.' },
      { title: 'Un correo lento no frena la venta', text: 'El pedido espera el correo unos segundos como máximo y luego el envío termina en segundo plano. Si el correo falla, el ticket sigue en la app.' },
      { title: 'La concurrencia se prueba de verdad', text: '157 verificaciones de base de datos cubren permisos, precios y canjes, y un script aparte lanza compras y escaneos simultáneos. Ambos corren automáticamente en GitHub Actions, junto con lint, tipos y pruebas unitarias.' },
    ],
    limits: [
      'Los pagos son simulados. Integrar una pasarela real es el paso principal que falta antes de cobrar.',
      'La interfaz está solo en español, el idioma de sus usuarios.',
      'El código fuente es privado. Con gusto lo muestro en una llamada.',
    ],
  },

  pounce: {
    metaTitle: 'Pounce: Medidor de Salto Vertical sin Conexión · Luis Varela',
    metaDescription:
      'Cómo mide Pounce un salto vertical desde un video: física del tiempo de vuelo, detección de pose en el dispositivo y una PWA con Astro y Svelte.',
    tagline: 'Graba un salto y descubre qué tan alto fue. Todo pasa en el teléfono: sin cuenta, sin servidor y sin subir nada.',
    facts: [
      { label: 'Tipo', value: 'PWA pensada para el móvil' },
      { label: 'Desarrollo', value: 'Dic 2026' },
      { label: 'Mi parte', value: 'Producto, diseño y desarrollo' },
      { label: 'Estado', value: 'En línea, en inglés y español' },
    ],
    overview: [
      'Medir un salto vertical suele requerir una plataforma de contacto, un aparato en la pared o una app de pago. Pounce lo hace con la cámara del teléfono y un principio físico: el tiempo que pasas en el aire dice qué tan alto llegaste.',
      'Grabas un salto o importas un clip en cámara lenta, y marcas el cuadro en que los pies dejan el suelo y el cuadro en que lo vuelven a tocar. Pounce también puede buscar ambos cuadros por su cuenta. Cada salto recibe una altura, un rango animal y un lugar en tu historial.',
    ],
    features: [
      { title: 'Graba o importa', text: 'Usa la cámara de la app, o un clip en cámara lenta para más precisión.', icon: 'lucide:video' },
      { title: 'Cuadro a cuadro', text: 'Recorre el clip y pon las dos marcas. El tiempo de vuelo se actualiza al instante.', icon: 'lucide:scissors' },
      { title: 'Detección automática', text: 'La detección de pose sugiere las marcas. Siempre puedes moverlas o marcar a mano.', icon: 'lucide:person-standing' },
      { title: 'Progreso', text: 'Récords personales, promedios, mejora y consistencia, con gráficas.', icon: 'lucide:chart-line' },
      { title: 'Comparte', text: 'Tarjetas de récord en imagen y códigos QR, creados en el dispositivo.', icon: 'lucide:share-2' },
      { title: 'Tus datos son tuyos', text: 'Exporta todo en JSON o CSV e impórtalo en otro teléfono.', icon: 'lucide:hard-drive-download' },
    ],
    diagrams: [
      {
        type: 'jump',
        title: 'La física',
        text: 'La mitad del tiempo de vuelo es de subida y la otra mitad de bajada, así que ese tiempo basta para calcular la altura. Con más cuadros por segundo, equivocarse por un cuadro cuesta menos.',
        labels: {
          takeoff: 'Despegue',
          landing: 'Aterrizaje',
          height: 'Altura',
          airTime: 'Tiempo de vuelo',
          fps: 'Cuadros por segundo',
          frames: 'Cuadros en el aire',
          error: 'Error por un cuadro',
          example: 'Ejemplo: 0,5 s en el aire = 30,7 cm',
        },
      },
      {
        type: 'steps',
        title: 'Detección automática',
        text: 'Corre en un hilo en segundo plano, así que la pantalla sigue respondiendo, y se puede cancelar en cualquier momento.',
        steps: [
          { title: 'Preguntar', text: 'El modelo de pose es una descarga de unos 9 MB. Ocurre una vez y solo si aceptas.' },
          { title: 'Pasada rápida', text: 'MediaPipe Pose revisa hasta 90 cuadros de todo el clip para encontrar el vuelo.' },
          { title: 'Pasada fina', text: 'Revisa todos los cuadros cercanos al despegue y al aterrizaje.' },
          { title: 'Comparar', text: 'Si indicaste tu estatura, la subida de la cadera da una segunda estimación.' },
          { title: 'Tú decides', text: 'Las marcas llegan con un nivel de confianza, listas para confirmar o ajustar.' },
        ],
      },
      {
        type: 'layers',
        title: 'Arquitectura',
        text: 'No hay backend. El sitio es un conjunto de archivos estáticos y el teléfono hace el resto.',
        layers: [
          {
            label: 'Entrega',
            nodes: [
              { title: 'Cloudflare Pages', text: 'Páginas estáticas en dos idiomas', icon: 'lucide:cloud' },
              { title: 'Service worker', text: 'Guarda la app en el teléfono, sin conexión', icon: 'lucide:wifi-off' },
            ],
            link: 'Primera visita; luego, desde el teléfono',
          },
          {
            label: 'Interfaz',
            nodes: [
              { title: 'Páginas Astro', text: 'Estructura estática y liviana', icon: 'lucide:layout-template' },
              { title: 'Pantallas Svelte', text: 'Una isla interactiva por página', icon: 'lucide:component' },
            ],
            link: 'Funciones en TypeScript',
          },
          {
            label: 'Núcleo',
            nodes: [
              { title: 'Lógica del salto', text: 'Física, rangos, estadísticas y copias', icon: 'lucide:calculator' },
              { title: 'Worker de pose', text: 'MediaPipe en GPU, o en CPU si hace falta', icon: 'lucide:cpu' },
              { title: 'IndexedDB', text: 'Saltos guardados en el dispositivo', icon: 'lucide:database' },
            ],
          },
        ],
      },
    ],
    decisions: [
      { title: 'Manda el tiempo de vuelo', text: 'La estimación por la cadera solo avisa cuando algo se ve mal, por ejemplo una cámara inclinada. El resultado siempre sale del método de tiempo de vuelo, que es fácil de comprobar.' },
      { title: 'Privada desde la base', text: 'Los videos nunca se guardan ni se suben. La librería de pose incluye telemetría de uso, así que el worker bloquea toda petición a otros sitios antes de cargarla.' },
      { title: 'Instalación liviana', text: 'El modelo de pose queda fuera de la descarga inicial. Quien marca a mano nunca lo descarga, y después del primer uso también funciona sin conexión.' },
      { title: 'Una detección que se puede probar', text: 'El código que encuentra el salto está separado de la librería de pose. Las pruebas unitarias le dan saltos sintéticos: con ruido, con cuadros perdidos, con doble rebote o sin ningún salto.' },
    ],
    limits: [
      'Doblar las rodillas antes de aterrizar suma tiempo de vuelo e infla el resultado. La app explica cómo grabar un buen salto.',
      'La detección automática está probada con datos sintéticos. El siguiente paso es medir su precisión con muchos videos reales.',
      'El código fuente es privado. Con gusto lo muestro en una llamada.',
    ],
  },

  hydrodrag: {
    metaTitle: 'Hydrodrag: Simulador de Resistencia al Nado en Rust · Luis Varela',
    metaDescription:
      'Cómo estima Hydrodrag la resistencia de un nadador en tiempo real: 16 segmentos corporales, una app en Rust y Bevy, y versiones automatizadas.',
    tagline: 'Pon a un nadador en el agua y mira qué partes del cuerpo lo frenan, mientras lo mueves.',
    facts: [
      { label: 'Tipo', value: 'App de escritorio' },
      { label: 'Desarrollo', value: 'Dic 2026, hoy en la v0.2.1' },
      { label: 'Funciona en', value: 'Windows, Linux y macOS' },
      { label: 'Licencia', value: 'Código disponible, gratis para uso no comercial' },
    ],
    overview: [
      'En el agua, un pequeño cambio de posición puede costar más de lo que se gana con mucho entrenamiento. La forma habitual de estudiarlo es la dinámica de fluidos computacional (CFD): precisa, pero lenta y difícil de usar al borde de la piscina.',
      'Hydrodrag cambia parte de esa precisión por una respuesta inmediata. Modela al nadador con 16 segmentos corporales y recalcula la resistencia cada vez que cambia una articulación, la velocidad o la profundidad. Así, entrenadores y atletas pueden comparar posiciones y ver de dónde viene la resistencia. Como nadador competitivo, es la herramienta que quería tener.',
    ],
    features: [
      { title: 'Mapa de calor en vivo', text: 'Los colores sobre el cuerpo muestran dónde frena más el agua.', icon: 'lucide:flame' },
      { title: 'Todas las articulaciones', text: 'Cuello, espalda, hombros, codos, muñecas, caderas, rodillas y tobillos, dentro de límites humanos.', icon: 'lucide:person-standing' },
      { title: 'Brazadas completas', text: 'Libre, espalda, pecho, mariposa y patada de delfín, con una línea de tiempo para reproducir y editar.', icon: 'lucide:waves' },
      { title: 'Compara', text: 'Fija una posición o una brazada y mira cada cambio en newtons y en porcentaje.', icon: 'lucide:git-compare' },
      { title: 'Tu cuerpo', text: 'La estatura, la masa y el largo de las extremidades cambian el modelo.', icon: 'lucide:ruler' },
      { title: 'Guarda y comparte', text: 'Las posiciones y las brazadas se guardan como archivos JSON.', icon: 'lucide:file-json' },
    ],
    diagrams: [
      {
        type: 'drag',
        title: 'Mismo nadador, misma velocidad',
        text: 'Resistencia estimada por el propio motor de la app para un nadador de 1,85 m y 78 kg que avanza a 2,0 m/s. Solo cambia la posición o la profundidad.',
        labels: { form: 'Forma', friction: 'Fricción', wave: 'Ola', pose: 'Posición', total: 'Total', table: 'Ver los números', axis: 'Resistencia en newtons (N)' },
        poses: ['Flecha cerrada', 'Igual, en la superficie', 'Cabeza arriba', 'Brazos y pies sueltos', 'Rodillas dobladas'],
      },
      {
        type: 'steps',
        title: 'De una posición a un número',
        text: 'Cada pasada tarda unos milisegundos, suficiente para seguir el movimiento de un control.',
        steps: [
          { title: 'Posición', text: 'Los ángulos de las articulaciones ubican los 16 segmentos en 3D.' },
          { title: 'Muestreo', text: 'De los puntos sobre la piel, solo cuentan los que están en el agua.' },
          { title: 'Protección', text: 'Un búfer de profundidad encuentra lo que el flujo sí alcanza: la cabeza detrás de los brazos queda protegida.' },
          { title: 'Fuerzas', text: 'Cada punto suma resistencia de forma, fricción y, cerca de la superficie, de ola.' },
          { title: 'Resultado', text: 'Totales por parte del cuerpo, con el mapa de calor y las flechas de fuerza.' },
        ],
      },
      {
        type: 'layers',
        title: 'Arquitectura',
        text: 'La física no sabe nada de ventanas ni de gráficos, así que se puede probar sola y reutilizar.',
        layers: [
          {
            label: 'La usan',
            nodes: [
              { title: 'App de escritorio', text: 'Bevy para el 3D, egui para los controles', icon: 'lucide:monitor' },
              { title: 'Sitio web', text: 'Astro, en cinco idiomas, con gráficas del motor', icon: 'lucide:globe' },
            ],
            link: 'Librería en Rust · datos exportados',
          },
          {
            label: 'Núcleo',
            nodes: [
              { title: 'Cuerpo', text: 'Segmentos, articulaciones y proporciones', icon: 'lucide:bone' },
              { title: 'Motor de resistencia', text: 'Forma, fricción y ola', icon: 'lucide:wind' },
              { title: 'Brazadas', text: 'Cuadros clave y análisis del ciclo completo', icon: 'lucide:refresh-cw' },
            ],
          },
        ],
      },
      {
        type: 'steps',
        title: 'Publicación de versiones',
        text: 'Publicar una versión es crear una etiqueta de Git. GitHub Actions hace el resto y ningún archivo se compila en un computador personal.',
        steps: [
          { title: 'Etiqueta', text: 'Subir la etiqueta de la versión inicia el proceso.' },
          { title: 'Pruebas', text: 'Las pruebas de la física deben pasar antes de compilar.' },
          { title: 'Compilación', text: 'Tres sistemas en paralelo: instalador y zip para Windows, AppImage y tar.gz para Linux, y dmg universal para macOS.' },
          { title: 'Origen firmado', text: 'Cada archivo recibe una suma de verificación y una prueba firmada del commit del que salió.' },
          { title: 'Publicación', text: 'Llegan a un GitHub Release y el sitio web siempre enlaza el más reciente.' },
        ],
      },
    ],
    decisions: [
      { title: 'Una estimación, a propósito', text: 'El modelo usa fórmulas de ingeniería conocidas en lugar de simular el fluido. Está ajustado para que una buena flecha dé unos 57 N a 2 m/s, dentro de los 50–80 N reportados en nadadores de élite.' },
      { title: 'Lo que más pesa es la protección', text: 'Sumar las partes del cuerpo una por una no explicaría una flecha. Revisar qué le esconde cada parte al flujo es lo que hace que levantar la cabeza cueste tanto aquí, igual que en la piscina.' },
      { title: 'Brazadas sin congelar la app', text: 'Una brazada completa se analiza en 96 momentos en segundo plano, en unos 0,3 s, así que la interfaz sigue moviéndose mientras se calcula.' },
      { title: 'Tres sistemas, un solo código', text: 'Rust y Bevy compilan de forma nativa para Windows, Linux y macOS, y cada pull request se compila en los tres.' },
    ],
    limits: [
      'No es CFD. Sirve para comparar posiciones, no para leer valores absolutos.',
      'El modelo de brazadas aún no está calibrado: ignora los vórtices, así que subestima el empuje de la patada. Sirve para ver cuándo hay resistencia y empuje, no para leer los totales.',
      'Las apps no tienen firma de código, así que Windows y macOS muestran un aviso la primera vez.',
    ],
  },

  'qr-fast': {
    metaTitle: 'QR fast: Extensión de Chrome para Códigos QR · Luis Varela',
    metaDescription:
      'Cómo funciona QR fast: una extensión de Chrome que dibuja códigos QR en 16 estilos con tu logo, prueba cada cambio y guarda todo en tu dispositivo.',
    tagline: 'Convierte cualquier página en un código QR con un clic, dale tu estilo y comprueba que se lee antes de imprimirlo.',
    facts: [
      { label: 'Tipo', value: 'Extensión de Chrome' },
      { label: 'Desarrollo', value: 'Dic 2026' },
      { label: 'Mi parte', value: 'Producto, diseño y desarrollo' },
      { label: 'Estado', value: qrFastStore ? 'En Chrome Web Store, en inglés y español' : 'Versión 1.0, muy pronto en Chrome Web Store' },
    ],
    overview: [
      'Casi todos los generadores de códigos QR son páginas web. Sales de donde estás, pegas la dirección y recibes un cuadrado negro sin gracia, y un buen diseño muchas veces cuesta una suscripción. QR fast vive en la barra del navegador: ya sabe en qué página estás, y el código está listo al abrirla.',
      'Lo difícil de un código con estilo es que se siga leyendo. Unos corazones en vez de cuadros, un logo en el centro o unos colores suaves pueden dañarlo. Por eso QR fast vuelve a leer cada diseño antes de que lo uses y te avisa cuando es difícil de leer.',
    ],
    features: [
      { title: '16 estilos', text: 'Pixel art, retro, ASCII, neón, boceto, mosaico, corazones y más, con tus propios colores.', icon: 'lucide:palette' },
      { title: 'Tu logo', text: 'En el centro del código, con el tamaño y la forma que elijas.', icon: 'lucide:image' },
      { title: 'Movimiento', text: '6 animaciones que funcionan con todos los estilos y se guardan como GIF.', icon: 'lucide:sparkles' },
      { title: 'Más que enlaces', text: 'Wi-Fi, contactos, WhatsApp, eventos, ubicaciones y otros contenidos, 12 tipos en total.', icon: 'lucide:layout-grid' },
      { title: 'Escanear', text: 'Lee un código de la página, de un área, de una imagen o con la cámara.', icon: 'lucide:scan-line' },
      { title: 'Guardar y compartir', text: 'PNG, JPG, SVG o GIF, copiar, imprimir, o hasta 500 códigos en un ZIP.', icon: 'lucide:download' },
    ],
    diagrams: [
      {
        type: 'steps',
        title: 'La prueba de lectura',
        text: 'Se hace después de cada cambio, así ves el problema cuando todavía puedes arreglarlo.',
        steps: [
          { title: 'Cambiar', text: 'Eliges un estilo, un color, un logo o una animación.' },
          { title: 'Dibujar', text: 'El código completo se vuelve a dibujar, tal como se va a guardar.' },
          { title: 'Leer', text: 'Un lector lo lee hasta en siete tamaños. Las animaciones en bucle se revisan en cuatro momentos.' },
          { title: 'Comparar', text: 'El texto leído tiene que ser idéntico al original.' },
        ],
        outcomes: [
          { title: 'Superada', text: 'Listo para usar', ok: true },
          { title: 'Superada, claro sobre oscuro', text: 'Avisa que algunos lectores antiguos no lo leen', ok: true },
          { title: 'Falló', text: 'Sugiere qué cambiar', ok: false },
        ],
      },
      {
        type: 'layers',
        title: 'Arquitectura',
        text: 'No hay servidor ni paso de compilación: Chrome carga los mismos archivos que escribo.',
        layers: [
          {
            label: 'En Chrome',
            nodes: [
              { title: 'Popup y ventana', text: 'Editor, escáner, historial y ajustes', icon: 'lucide:app-window' },
              { title: 'Service worker', text: 'Menús del clic derecho y captura de pantalla', icon: 'lucide:cog' },
              { title: 'Capa sobre la página', text: 'Selección de área y resultado', icon: 'lucide:square-dashed-mouse-pointer' },
            ],
            link: 'Módulos de JavaScript',
          },
          {
            label: 'Núcleo',
            nodes: [
              { title: 'Dibujo', text: 'Estilos y movimiento, en canvas o SVG', icon: 'lucide:brush' },
              { title: 'Lector', text: 'El detector de Chrome, o jsQR', icon: 'lucide:scan-qr-code' },
              { title: 'Exportación', text: 'Imágenes, GIF y ZIP', icon: 'lucide:package' },
            ],
            link: 'Guardado en el dispositivo',
          },
          {
            label: 'Datos',
            nodes: [{ title: 'Almacenamiento local de Chrome', text: 'Ajustes, último diseño e historial opcional', icon: 'lucide:database' }],
          },
        ],
      },
    ],
    decisions: [
      { title: 'Pide lo mínimo', text: 'QR fast solo puede ver una página cuando la usas ahí, en vez de pedir acceso a todos los sitios que visitas. Leer el portapapeles es un permiso aparte, que solo pide si usas esa función.' },
      { title: 'Revisado por un segundo lector', text: 'La extensión prueba los códigos con jsQR. Las pruebas automáticas también leen cada estilo con ZXing, un lector independiente, para que un código no lo apruebe solo la librería que viene incluida.' },
      { title: 'Un solo dibujo para todos los formatos', text: 'Cada estilo se describe una vez, como figuras. Esa misma descripción pinta la vista previa, las imágenes y el SVG, así que guardas lo que ves.' },
      { title: 'Dos formas de escanear una imagen', text: 'Algunos sitios no dejan que una extensión cargue sus imágenes. Cuando eso pasa, QR fast busca la imagen en la pantalla y la lee desde ahí.' },
    ],
    limits: [
      'La prueba de lectura la hace un programa. Antes de imprimir muchas copias, prueba el código con un celular real.',
      'Chrome no deja que las extensiones lean algunas páginas, como sus ajustes o Chrome Web Store, así que ahí no se pueden escanear códigos.',
      'El código fuente es privado. Con gusto te lo muestro en una llamada.',
    ],
  },
};
