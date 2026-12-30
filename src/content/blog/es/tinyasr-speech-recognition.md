---
title: "TinyASR: reconocimiento de voz en 34 MB que corre en tu celular"
metaTitle: "TinyASR: el Modelo de Voz a Texto de Telegram que Pesa 34 MB"
description: TinyASR es el modelo abierto de voz a texto de Telegram. Qué cabe en 34 MB, qué tan rápido es, cómo se compara con Whisper, sus fallas y cómo probarlo.
date: 2026-12-30
tags: [TinyASR, reconocimiento de voz, voz a texto, Telegram, Whisper, IA en el dispositivo]
topics: [ai, programming]
cover: Un micrófono naranja diminuto y brillante pasa a toda velocidad junto a uno gris gigante y deja una onda de sonido
---

TinyASR es un modelo abierto de reconocimiento de voz de Telegram que convierte audio en texto **en tu propio dispositivo**, sin enviarlo a un servidor. Cada paquete de idiomas es una descarga de unos 34 MB, y en un celular reciente de gama alta puede transcribir una hora de audio en cerca de minuto y medio.

Su [repositorio](https://github.com/dkaraush/tinyasr) ya tiene más de 11.000 estrellas en GitHub. Aquí te cuento qué hace, cómo se compara con Whisper y en qué falla todavía. Me baso en su documentación, su comparativa y reportes de otros desarrolladores, no en un proyecto propio.

## Qué es TinyASR

ASR significa *automatic speech recognition*, reconocimiento automático de voz. TinyASR es una biblioteca escrita en Rust con un conjunto de modelos pequeños que, entre todos, cubren 75 idiomas. Funciona en celulares, computadores y dentro del navegador, y no necesita tarjeta gráfica.

No tienes que descargar los 75 idiomas. Vienen en paquetes de 30 a 38 MiB, agrupados por idioma: uno trae español, inglés, italiano y portugués, y otro trae inglés, ruso y ucraniano.

Además de las palabras, te entrega:

- **Puntuación y mayúsculas**, así que el texto queda listo para leer.
- **El momento de cada palabra**, útil para subtítulos.
- **Texto en vivo mientras hablas**, y una segunda pasada más precisa sobre la grabación terminada.
- **Detección del idioma**, con un modelo aparte de unos 4 MiB.

## Cómo cabe en 34 MB

Hay dos razones principales:

- **Pocos parámetros.** Tiene unos 60 millones. Whisper Large v3, el conocido modelo de OpenAI, tiene 1.550 millones.
- **Números pequeños.** Los modelos suelen guardar cada parámetro en 16 o 32 bits. TinyASR guarda la mayoría en 4, una técnica llamada *cuantización*. Se pierde algo de precisión y se ahorra mucho espacio.

La descarga es pequeña, pero la memoria que usa al funcionar es mayor: unos 120 MiB, según su documentación.

## Cómo se compara con Whisper

El proyecto publica [una comparativa](https://dkaraush.github.io/tinyasr/benchmark.html) con 25 modelos. Este es TinyASR junto a Whisper Large v3:

<figure>
  <dl class="bars plate">
    <div>
      <dt>Tamaño de la descarga</dt>
      <dd class="own"><span>TinyASR</span><i style="--v:0.011"></i><b>34 MB</b></dd>
      <dd><span>Whisper L v3</span><i style="--v:1"></i><b>3,1 GB</b></dd>
    </div>
    <div>
      <dt>Tiempo para transcribir una hora, en un Mac</dt>
      <dd class="own"><span>TinyASR</span><i style="--v:0.158"></i><b>30 s</b></dd>
      <dd><span>Whisper L v3</span><i style="--v:1"></i><b>190 s</b></dd>
    </div>
    <div>
      <dt>Palabras con error en español</dt>
      <dd class="own"><span>TinyASR</span><i style="--v:1"></i><b>5,7 %</b></dd>
      <dd><span>Whisper L v3</span><i style="--v:0.484"></i><b>2,8 %</b></dd>
    </div>
  </dl>
  <figcaption>Más corto es mejor. Cada par tiene su propia escala. Tiempos calculados con las velocidades publicadas (120× y 18,9× el tiempo real); errores de la prueba FLEURS. Datos: comparativa del propio TinyASR, 30 de diciembre de 2026.</figcaption>
</figure>

Es decir, el modelo grande todavía comete cerca de la mitad de los errores en español. En inglés la diferencia es parecida: 7,8 % contra 4,1 %.

La comparación más justa es con modelos que podrías meter en una aplicación móvil. Whisper Small es una descarga de 488 MB, 14 veces más grande, y TinyASR comete menos errores en 193 de las 197 pruebas que comparten. En español, los dos quedan casi iguales en FLEURS, y TinyASR gana en las otras cuatro pruebas.

El reconocimiento de voz de Apple también supera a TinyASR en español, inglés, francés y alemán. Si tu aplicación es solo para dispositivos Apple y esos idiomas, empieza por ahí.

Estas cifras vienen del propio proyecto, así que tómalas como guía y prueba con tu propio audio.

## Qué tan rápido es de verdad

El README ya da velocidades más altas que la comparativa, después de algunas optimizaciones: unas 48 veces más rápido que el tiempo real en un Galaxy Z Fold7, y 155 veces en un Mac con chip M5 Pro. Los dos son equipos costosos.

El resultado que me parece más útil es el de uno barato. [Un desarrollador lo probó en un Redmi Note 11](https://github.com/dkaraush/tinyasr/issues/38), un celular con 4 GB de memoria. Transcribió 135 segundos en inglés en 13,4 segundos, **10 veces más rápido que el tiempo real**. Usó unos 165 MB de memoria, más de lo que dice la documentación.

## Por qué importa

- **Privacidad.** Una nota de voz puede tener la dirección de una casa, un diagnóstico o un dato bancario. Si el audio nunca sale del celular, no hay una copia en un servidor que proteger.
- **Sin internet.** Con el paquete descargado, funciona en un avión o en un lugar sin señal.
- **Sin costo por minuto.** Los servicios en la nube cobran por el audio que envías. Aquí el trabajo lo hace el dispositivo de cada usuario.

Telegram ya lo incluye en el código de su [aplicación para Android](https://github.com/TelegramMessenger/Telegram-Android), que además es el mejor ejemplo de una integración real.

## Qué saber antes de usarlo

- **Puede perder palabras.** Hay reportes abiertos de [grabaciones que pierden lo que se dice después de una pausa](https://github.com/dkaraush/tinyasr/issues/107), y de [texto en vivo que omite la primera palabra de una frase](https://github.com/dkaraush/tinyasr/issues/30). Para el primero, quien lo reportó corta el audio en las pausas y agrega 0,3 segundos de silencio antes de cada parte.
- **Le cuestan más las conversaciones reales.** En grabaciones de reuniones en inglés, sus errores suben al 27,7 %.
- **No dice quién habla.** La documentación no menciona la separación de voces.
- **La licencia acaba de cambiar.** Era GPL hasta el 29 de diciembre de 2026, y ahora es [Apache 2.0](https://github.com/dkaraush/tinyasr/blob/HEAD/LICENSE), que permite usarlo en aplicaciones de código cerrado. Muchos artículos todavía mencionan la anterior.

No lo uses sin revisión humana donde una palabra equivocada importe, como en notas médicas o documentos legales.

## Cómo probarlo

Lo más rápido es la [demo web](https://dkaraush.github.io/tinyasr/web/). Elige un idioma y grábate, o suelta un archivo sobre la página. El modelo corre en tu navegador, y la página te dice qué tan rápido fue en tu dispositivo.

Para usarlo en una aplicación, compila la biblioteca. Necesitas Git y [Rust](https://rust-lang.org/tools/install/):

```bash
git clone https://github.com/dkaraush/tinyasr.git
cd tinyasr
cargo build --release --features c-api
```

El repositorio ya incluye los modelos, así que la descarga es grande. La biblioteca queda en `target/release/libtinyasr.a`, y las funciones que puedes llamar están en `include/tinyasr.h`. Están en C, así que puedes usarlas desde Swift, Kotlin, Python y casi cualquier otro lenguaje.

## ¿Vale la pena usarlo?

**Sí, si el audio debe quedarse en el dispositivo.** Dictado, notas de voz y subtítulos en una aplicación móvil son buenos casos, sobre todo en idiomas donde los celulares no ofrecen un buen reconocimiento.

**No, si la precisión es lo primero** y tienes un servidor. Un modelo más grande se va a equivocar menos.

En cualquier caso, graba cinco minutos del audio que tus usuarios van a enviar de verdad, con sus acentos y su ruido, y cuenta los errores. Eso te dice más que cualquier tabla.
