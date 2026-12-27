---
title: "Blood: el nuevo lenguaje de programación, BloodQL y Blood Browser"
metaTitle: Blood, el Nuevo Lenguaje de Programación, BloodQL y su Navegador
description: Qué es el lenguaje de programación Blood, cómo se ve su código, qué hacen BloodQL y Blood Browser, y por qué todavía no conviene usarlo en producción.
date: 2026-12-26
tags: [Blood, lenguajes de programación, BloodQL, Blood Browser, programación de sistemas]
topics: [programming]
cover: Una gota naranja brillante con forma de planeta y un anillo alrededor, entre las estrellas
---

Blood es un nuevo lenguaje de programación de sistemas creado por Anomaly, el equipo detrás del agente de programación OpenCode. Se lanzó el 22 de diciembre de 2026, y cuatro días después [su repositorio](https://github.com/anomalyco/blood) tenía más de 13.000 estrellas en GitHub. Ya hay gente usándolo para crear aplicaciones de bases de datos, navegadores y juegos.

También está en **una fase muy temprana (pre-alfa)**, y sus propios autores piden no usarlo en producción. Aquí te cuento qué ofrece, qué son BloodQL y Blood Browser, y si vale la pena dedicarle tiempo hoy. Me baso en la documentación oficial y en pruebas publicadas, no en un proyecto propio.

<figure>
  <video controls playsinline preload="none" width="1600" height="900" poster="/blog/blood-title.webp" aria-label="Un líquido rojo corre por piedra tallada y llena la palabra BLOOD mientras aparecen datos del lenguaje: lanzado el 22 de diciembre de 2026; más de 13.700 estrellas en GitHub en cuatro días; 3,6 millones de líneas de código; 0,2 segundos para revisar un cambio de una línea; sin recolector de basura">
    <source src="/blog/blood-title-es.mp4" type="video/mp4" />
    <a href="/blog/blood-title-es.mp4">Ver el video</a>
  </video>
  <figcaption>Blood en cifras, 20 segundos, con sonido. Datos: <a href="https://github.com/anomalyco/blood">repositorio oficial</a>, 26 de diciembre de 2026.</figcaption>
</figure>

## Qué es Blood

Blood compila a código nativo y a WebAssembly, así que compite más con Rust, Go, Zig y C++ que con Python o JavaScript. Es de código abierto con licencia MIT, y su compilador está escrito en Blood.

Lo definen cuatro ideas:

- **Memoria segura sin recolector de basura.** Como Rust, revisa quién es dueño de cada valor al compilar. A diferencia de Rust, no tiene sintaxis para los tiempos de vida (*lifetimes*): el compilador los deduce.
- **Las funciones dicen qué usan.** Si una función lee archivos o el reloj, su firma lo dice, y una prueba puede cambiar ese servicio por uno falso.
- **Revisiones rápidas.** Reutiliza resultados anteriores. El equipo dice que revisar un cambio de una línea en sus 3,6 millones de líneas toma unos 0,2 segundos.
- **Trae mucho incluido.** El mismo repositorio tiene bibliotecas para interfaces, SQL, HTTP, compresión y más.

## Cómo se ve el código

Este ejemplo es del [README oficial](https://github.com/anomalyco/blood#examples):

```rust
fn page_size() -> u64 needs { std.sys.Fs } {
    let text = std.sys.Fs.read_text("page_size.txt") ?? ""
    std.num.parse_u64(text.trim()) ?? 25
}

test "read the page size from a file" {
    provide { std.sys.MemFs } {
        std.sys.write_text("page_size.txt", "50\n")?
        assert page_size() == 50
    }
}
```

`needs { std.sys.Fs }` significa que la función usa el sistema de archivos. `??` da un valor para usar si algo falla. En la prueba, `provide` cambia el disco real por uno en memoria, así que no necesitas una biblioteca de *mocks* ni archivos temporales.

Las pruebas también pueden buscar errores por su cuenta. Esta función tiene uno:

```rust
fn page_count(rows: u64) -> u64 { rows / 25 }

test "all rows fit on the pages" (seed: u64, mut random: std.Tape) {
    let rows = random.pick(1000)
    assert page_count(rows) * 25 >= rows
}
```

Blood prueba valores al azar, descubre que falla con 535 filas y reduce el caso al más pequeño: 1 fila. La división redondea hacia abajo, así que la última página desaparece.

## Qué es BloodQL

El nombre suena a lenguaje de consultas, pero [BloodQL](https://github.com/UrosNikolic/bloodql) es una **aplicación de escritorio para trabajar con bases de datos**, como DBeaver o TablePlus. Sigues escribiendo SQL normal. Es un proyecto de la comunidad escrito en Blood, no un producto de Anomaly.

Se conecta a PostgreSQL, MySQL, SQLite y ClickHouse, en Macs con Apple Silicon y en Linux. Además de ver y editar tablas, puede:

- Convertir una consulta en una gráfica o un tablero.
- Explicar por qué una consulta es lenta y, en PostgreSQL, probar un índice y luego deshacerlo.
- Comparar dos esquemas y escribir el SQL que los deja iguales.
- Dejar que un agente de IA trabaje con tu base de datos, preguntándote antes de cambiar una fila.

Su gran argumento es la velocidad. En [la prueba de su propio autor](https://github.com/UrosNikolic/bloodql/blob/HEAD/docs/SPEED.md), abrió en 62 ms, contra unos 2 segundos de Beekeeper Studio y 4,5 de DBeaver. No encontré una prueba independiente de esas cifras.

Si lo que buscas es un motor de consultas, mira [blood_sql](https://github.com/pauldix/blood_sql), otro proyecto que ejecuta SQL sobre archivos Parquet, CSV y JSON. Todavía no tiene una versión publicada.

## Qué es Blood Browser

[Blood Browser](https://github.com/context-dot-dev/blood-browser) no reemplaza a Chrome en tu computador. Es un **navegador sin ventana** (*headless*): los programas lo usan para abrir páginas, ejecutar su JavaScript, tomar capturas y extraer datos. Lo escribió desde cero en Blood la empresa Context.dev, que se dedica a recorrer sitios web. No usa Chromium y cabe en un archivo de 26 MB.

Funciona con scripts de Playwright, Puppeteer y Selenium, y los agentes de IA pueden usarlo por MCP.

Aquí sí hay una prueba externa. [Sulat lo comparó con Chrome sin ventana](https://news.sulat.com/2026/12/26/blood-browser/), y quien la hizo aclara que usa Context.dev:

<figure>
  <dl class="bars plate">
    <div>
      <dt>Recorrer 933 páginas</dt>
      <dd class="own"><span>Blood Browser</span><i style="--v:0.296"></i><b>7,06 s</b></dd>
      <dd><span>Chrome</span><i style="--v:1"></i><b>23,83 s</b></dd>
    </div>
    <div>
      <dt>Memoria máxima en ese recorrido</dt>
      <dd class="own"><span>Blood Browser</span><i style="--v:0.034"></i><b>32 MB</b></dd>
      <dd><span>Chrome</span><i style="--v:1"></i><b>941,5 MB</b></dd>
    </div>
    <div>
      <dt>JavaScript pesado (Mandelbrot)</dt>
      <dd class="own"><span>Blood Browser</span><i style="--v:1"></i><b>250,7 ms</b></dd>
      <dd><span>Chrome</span><i style="--v:0.028"></i><b>7,0 ms</b></dd>
    </div>
  </dl>
  <figcaption>Más corto es mejor. Cada par tiene su propia escala. Datos: Sulat, 26 de diciembre de 2026.</figcaption>
</figure>

En 26 sitios reales grabados, Blood Browser fue más rápido en 17 y Chrome en 9.

Es decir, le va bien con muchas páginas sencillas y servidores pequeños, y mal con scripts pesados. No reproduce audio ni video, y no ha tenido una auditoría de seguridad. Sus autores recomiendan no abrir páginas en las que no confías en un equipo con datos secretos.

## Otros proyectos que vale la pena mirar

- **bgrep, bfd y bjq:** las versiones de Anomaly de `ripgrep`, `fd` y `jq`, herramientas de búsqueda y JSON.
- **[Blood Native](https://github.com/erkamyaman/blood-native):** aplicaciones de iOS y Android en Blood, dibujadas con las vistas nativas de React Native.
- **[BLOOM](https://bloom.vogel.dev):** Doom, reescrito en Blood.

La lista [awesome-blood](https://github.com/ibraschwan/awesome-blood) reúne cientos más. Muchos tienen apenas unos días, así que mira quién está detrás antes de ejecutar uno.

## ¿De verdad es más rápido?

Depende de la tarea. [Bitdoze probó bgrep](https://www.bitdoze.com/blood-programming-language/) y fue el doble de rápido que ripgrep en un registro de 472 MB, pero más lento en uno de 50 MB. ripgrep arranca en 1 ms, y bgrep tardó 37.

Sirve como regla para todas estas cifras: la mayoría viene de los propios autores, y el lenguaje cambia cada pocos días. Mide tu propio caso antes de decidir.

## Qué saber antes de usarlo

- **Se va a romper.** No hay compatibilidad entre versiones antes de la 1.0, y no encontré una fecha para esa versión.
- **La seguridad de memoria tiene huecos.** La [política de seguridad](https://github.com/anomalyco/blood/blob/HEAD/.github/SECURITY.md) dice que el compilador todavía acepta algunos programas inseguros.
- **El cifrado no está auditado.** Eso incluye TLS, la capa detrás de HTTPS.
- **En Windows es experimental.** Las plataformas principales son macOS 15 en Apple Silicon y Linux.
- **No puedes aportar código.** El equipo recibe reportes de errores, pero no acepta *pull requests* de afuera.

En [Hacker News](https://news.ycombinator.com/item?id=51013015), la crítica principal fue que aparecieron millones de líneas muy rápido y parecen escritas en gran parte por IA, así que poca gente puede haberlas revisado. No encontré una declaración clara del equipo sobre qué parte lo está.

## Cómo probarlo

En macOS o Linux, los pasos oficiales son:

```sh
curl -fsSLO https://github.com/anomalyco/blood/raw/HEAD/tools/install/install.sh &&
  sh install.sh
export PATH="$HOME/.blood/bin:$PATH"

blood new hello && cd hello
blood test
blood run
```

También necesitas las Xcode Command Line Tools en Mac, o Clang 16 o más nuevo en Linux. Abre `install.sh` antes de ejecutarlo, y usa una máquina virtual o un contenedor si puedes. Si te va a ayudar un agente de programación, ten el mismo cuidado con sus skills: aquí explico [cómo revisar una antes de instalarla](/es/blog/how-to-check-ai-agent-skill-before-installing/).

## ¿Vale la pena aprenderlo?

**Para el trabajo, todavía no.** Rust, Go y Zig son opciones más seguras para cualquier cosa de la que dependan otras personas.

**Para aprender, sí.** Declarar qué usa cada función, y tener pruebas que reducen un error a su caso más pequeño, son ideas que puedes llevar a cualquier lenguaje. Un fin de semana con una herramienta pequeña de terminal basta para saber si te gusta.
