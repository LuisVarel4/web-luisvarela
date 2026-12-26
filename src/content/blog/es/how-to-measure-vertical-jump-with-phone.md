---
title: Cómo medir tu salto vertical con el celular
metaTitle: Cómo Medir tu Salto Vertical con el Celular · Luis Varela
description: Graba un salto en cámara lenta, cuenta los cuadros que pasas en el aire y convierte ese tiempo en altura. Los pasos, la fórmula y los errores comunes.
date: 2026-12-26
tags: [salto vertical, tiempo de vuelo, cámara lenta, Pounce]
topics: [guides]
cover: El logo de Pounce, un puma sobre un resorte, en lo más alto de un salto punteado sobre el borde de un planeta
project: pounce
diagram: jump
---

No necesitas una plataforma de salto ni una pared para saber cuánto saltas. Basta un celular que grabe en cámara lenta, porque la altura depende de algo que se ve en un video: **cuánto tiempo están los dos pies en el aire**.

A esto se le llama método del tiempo de vuelo. Aquí te explico cómo hacerlo a mano, cuánto confiar en el resultado y qué suele salir mal.

## La fórmula

Cuando dejas el suelo, lo único que te frena es la gravedad. Pasas la mitad del tiempo subiendo y la otra mitad bajando, así que el tiempo total da la altura:

```text
altura (m) = 9,81 × t² ÷ 8
```

Aquí, `t` es el tiempo en el aire en segundos. Tu peso y tu estatura no importan.

Si prefieres saltarte las cuentas, busca tu tiempo en esta tabla:

| Tiempo en el aire | Altura (cm) | Altura (pulgadas) |
| --- | --- | --- |
| 0,30 s | 11,0 | 4,3 |
| 0,40 s | 19,6 | 7,7 |
| 0,50 s | 30,7 | 12,1 |
| 0,60 s | 44,1 | 17,4 |
| 0,70 s | 60,1 | 23,7 |
| 0,80 s | 78,5 | 30,9 |

## Cómo grabar el salto

1. **Usa la cámara lenta.** Elige la velocidad más alta que tenga tu celular, normalmente 120 o 240 cuadros por segundo (fps).
2. **Pon el celular en el piso**, apoyado en algo estable, a unos 2 m. No lo sostengas con la mano.
3. **Encuadra todo el cuerpo y el piso.** Los pies son lo más importante, así que no pueden salirse de la imagen.
4. **Graba con buena luz.** En un lugar oscuro los pies salen borrosos y cuesta elegir el cuadro exacto.
5. **Salta y cae en el mismo punto**, con las piernas estiradas al dejar el suelo y al volver a tocarlo.

## Cómo contar los cuadros

Abre el clip en un reproductor que avance de a un cuadro. En el computador, VLC lo hace con la tecla <kbd>E</kbd>. Luego busca dos cuadros:

- **Despegue:** el primer cuadro con los dos pies en el aire.
- **Aterrizaje:** el primer cuadro en que un pie vuelve a tocar el suelo.

Resta uno del otro y divide por los cuadros por segundo. Supón que grabaste a 240 fps, despegaste en el cuadro 412 y aterrizaste en el 532:

```text
532 − 412 = 120 cuadros
120 ÷ 240 = 0,5 s en el aire
9,81 × 0,5² ÷ 8 = 0,307 m, es decir, 30,7 cm
```

> **Divide por la velocidad a la que grabaste, no por la de reproducción.** Un clip de 240 fps suele reproducirse a 30 fps, y por eso se ve lento. Dividir esos 120 cuadros por 30 daría 4 segundos en el aire.

## Por qué importan los cuadros por segundo

Es fácil equivocarse por un cuadro, y lo que cuesta ese error depende de la velocidad de grabación. En un salto de medio segundo, un cuadro equivale a unos 4 cm a 30 fps, 2 cm a 60 fps, 1 cm a 120 fps y 0,5 cm a 240 fps.

Por eso un video normal a 30 fps te dice más o menos cuánto saltas, pero no puede mostrar que mejoraste 2 cm. La cámara lenta sí.

## Qué daña el resultado

**Doblar las piernas antes de caer.** Es el error más importante. Si encoges las rodillas o caes con los tobillos flexionados, los pies tocan el suelo más tarde y la fórmula cuenta ese tiempo extra como altura. En un [estudio de simulación de 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11368081/), solo la posición del tobillo al caer podía inflar un salto de 30 cm en un 18 %. Son más de 5 cm que no saltaste.

**Compararlo con la prueba de la pared.** En esa prueba mides tu alcance de pie, con los talones en el suelo, así que ponerte en puntas cuenta como parte del salto. El tiempo de vuelo empieza después, cuando los pies ya dejaron el suelo. Espera un número más bajo y compara solo saltos medidos de la misma forma.

**Confiar en un solo salto.** Haz tres, con descanso entre ellos, y grábalos todos desde el mismo lugar. El mejor es tu récord, y la diferencia entre ellos muestra qué tan constante eres.

## ¿Es lo bastante preciso?

Para seguir tu propio progreso, sí, siempre que grabes en cámara lenta y caigas siempre igual. My Jump, una app conocida que usa este método, se ha comparado muchas veces con equipos de laboratorio. Una [revisión de 21 estudios de 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10656545/) la encontró válida y confiable, y aclara que esto aplica a las mediciones por tiempo de vuelo.

Esa revisión habla de My Jump, no de cualquier app ni de un conteo hecho a mano. El método es sólido, y lo demás depende de cómo grabes.

## Hacerlo sin cuentas

Construí [Pounce](https://pounce.luisvarela.dev/) porque quería que esto tomara segundos. Es gratis, funciona en el navegador del celular y el video nunca sale de tu dispositivo. Grabas un salto o importas un clip en cámara lenta, marcas los dos cuadros y te da la altura junto con el margen de error de tu grabación.

<figure>
  <div class="shots">
    <img src="/projects/pounce/pounce6.webp" alt="Pantalla de cámara de Pounce con un recuadro punteado sobre la línea del piso que marca dónde van los pies" width="580" height="1204" loading="lazy" decoding="async" />
    <img src="/projects/pounce/pounce7.webp" alt="Pantalla de marcado de Pounce: despegue en el cuadro 61, aterrizaje en el 87 y 0,867 segundos en el aire" width="580" height="1204" loading="lazy" decoding="async" />
  </div>
  <figcaption>Encuadre del salto y marcas de despegue y aterrizaje (la app también está en español). Este clip se grabó a 30 fps, así que la app avisa que cada cuadro vale 7,1 cm.</figcaption>
</figure>

También puede buscar los dos cuadros por su cuenta, y siempre puedes corregirlos. Todavía no la he comparado con una plataforma de fuerza, así que toma las marcas automáticas como una sugerencia y revísalas antes de guardar el salto.

Para ver cómo funciona la detección, visita [la página del proyecto Pounce](/es/projects/pounce/).
