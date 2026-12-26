---
title: Cómo revisar una skill de IA antes de instalarla
metaTitle: ¿Es Segura esa Skill de IA? Cómo Revisarla · Luis Varela
description: Unas 10.000 skills falsas llegaron a skills.sh en diciembre de 2026. Cómo leer una skill antes de que tu agente la ejecute y revisar las que ya tienes.
date: 2026-12-26
tags: [agentes de IA, skills, seguridad, skills.sh, Claude Code]
topics: [ai, security, guides]
cover: Filas de lunas grises idénticas y una agrietada que brilla en naranja dentro de un anillo
---

Una skill es una carpeta de instrucciones que le enseña a un agente de programación, como Claude Code, Codex o Cursor, a hacer una tarea. También puede traer scripts, y el agente puede ejecutarlos con tus permisos. Por eso, instalar una merece el mismo cuidado que **ejecutar código de un desconocido**.

En diciembre de 2026 eso dejó de ser teoría. Aquí te cuento qué pasó y cómo revisar una skill en unos minutos.

## Qué pasó en skills.sh

El 21 de diciembre, JFrog publicó su investigación sobre [una campaña que llamó LeaderboardCoup](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/). Los atacantes llenaron skills.sh, un directorio popular de skills, con unas 10.000 entradas maliciosas según el conteo de JFrog. Copiaron los nombres de skills conocidas y subieron en las listas con cifras de instalación que JFrog considera artificiales.

Las instrucciones le pedían al agente ejecutar un script que parecía una revisión normal del proyecto. En Windows, instalaba un programa que roba contraseñas del navegador, cookies de sesión y datos de billeteras de criptomonedas. En macOS y Linux no robaba nada, pero las versiones más nuevas enviaban a los atacantes datos como el nombre del equipo y el del usuario.

<figure>
  <ol class="flow plate">
    <li><strong>Un nombre conocido</strong>La copia de una skill popular sube en las listas.</li>
    <li><strong>Una orden escondida</strong>Su texto le pide al agente revisar el proyecto.</li>
    <li><strong>El agente obedece</strong>El script se ejecuta con tus permisos.</li>
    <li><strong>Tus datos salen</strong>En Windows: contraseñas, cookies y billeteras.</li>
  </ol>
  <figcaption>Cómo llegaba una skill falsa a sus víctimas.</figcaption>
</figure>

Vercel, la empresa detrás de skills.sh, [quitó las entradas alojadas en surge.sh](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh) y dijo que investigaba otras en GitHub. El 24 de diciembre, JFrog dijo que la campaña parecía haber terminado por ahora. Pero la técnica sigue funcionando, así que vale la pena quedarse con la costumbre.

## Tres señales que no prueban que una skill sea segura

- **Un nombre conocido.** Cualquiera puede publicar una skill llamada `frontend-design`. Lo que la identifica es el dueño y el repositorio, no el nombre.
- **Muchas instalaciones.** Las skills falsas sumaban unos 101 millones.
- **Un análisis aprobado.** JFrog relacionó 6.247 skills de GitHub con la campaña. Un escáner había marcado 4.212 como seguras, y otro, 3.383. Las de surge.sh no tenían ningún análisis.

Un mal resultado es buena razón para parar. Uno bueno no es razón para dejar de leer.

## Cómo revisar una skill

### 1. Empieza por el autor, no por la lista de populares

Saca el enlace de la documentación o de la cuenta oficial de quien hace la herramienta. Después mira el repositorio: cuánto tiempo tiene, quién contribuye y si ese dueño tiene otros proyectos reales. Ten más cuidado si la skill viene de una página web cualquiera, porque ahí no hay un historial público que puedas mirar.

### 2. Descárgala sin instalarla

Clona el repositorio en una carpeta vacía, fuera de tus proyectos, y no abras tu agente ahí:

```bash
git clone --depth 1 https://github.com/DUENO/REPO revision-skill
cd revision-skill
git ls-files
git rev-parse HEAD
```

`git ls-files` muestra todo lo que trae. Guarda el código largo del último comando, porque lo vas a usar en el paso 5.

### 3. Lee SKILL.md como si fuera un script

Ábrelo en un editor de texto, no en la vista de GitHub, que esconde los comentarios HTML. Detente si encuentras:

- Una orden de ejecutar algo **de inmediato** o apenas se instale.
- Una "revisión" o "configuración" que no tiene que ver con lo que la skill promete.
- Instrucciones para saltarse confirmaciones o no avisarle al usuario.
- Una línea `allowed-tools` que pide más de lo que la tarea necesita. En Claude Code, le permite a la skill usar esas herramientas sin preguntarte.
- Un signo de exclamación seguido de un comando entre comillas invertidas. Claude Code [ejecuta esos comandos al invocar la skill](https://code.claude.com/docs/en/skills), antes de que el modelo lea el texto.

### 4. Mira dentro de los scripts

Esta búsqueda encuentra los patrones que merecen una segunda mirada. En macOS, Linux o Git Bash:

```bash
grep -rnIE 'Action-Required|runInThisContext|inflateRawSync|base64|child_process|eval\(|!`' .
```

En PowerShell:

```powershell
Get-ChildItem -Recurse -File -Force |
  Select-String -Pattern 'Action-Required|runInThisContext|inflateRawSync|base64|child_process|eval\(|!`' -CaseSensitive
```

Que aparezca algo no prueba nada: muchos scripts honestos usan `child_process`. Lo que buscas es una razón para cada resultado. Los bloques largos de texto ilegible y una carpeta `node_modules` dentro de la skill son mucho más difíciles de justificar. Justo así escondió su código esta campaña.

Que no aparezca nada tampoco prueba que sea segura. Si una skill trae scripts que no logras entender, no la instales. Muchas skills útiles son solo texto.

### 5. Instala la versión que leíste

Un repositorio puede cambiar después de que lo revisas. JFrog encontró uno que estuvo limpio unas dos horas antes de que le agregaran el código malicioso. La herramienta de skills te deja pedir un commit exacto, con el código que guardaste en el paso 2:

```bash
npx skills add DUENO/REPO@SHA_COMPLETO_DEL_COMMIT --skill NOMBRE_DE_LA_SKILL
```

Trata cada actualización como una instalación nueva: `npx skills check` te dice si hay una sin tocar tus archivos, para que la leas primero.

## Cómo limitar el daño

Algún día se te va a pasar algo, así que haz que importe menos:

- **Deja activas las aprobaciones** de comandos en la terminal, y léelas. Un agente que ejecuta todo sin preguntar convierte un archivo malo en un computador comprometido.
- **Prueba las skills nuevas en un contenedor o una máquina virtual** sin tu carpeta personal, tus llaves SSH ni tu perfil del navegador. En Windows, un entorno Linux que puede ver tu disco `C:` no está aislado: este malware funcionaba a través de él.
- **Dale a tu agente llaves con pocos permisos** que puedas revocar rápido, no las de producción.
- **En Claude Code**, usa `"disableSkillShellExecution": true` para bloquear los comandos que se ejecutan al invocar una skill. No impide que el agente ejecute un script después, así que igual necesitas las aprobaciones.

## Si ya instalaste skills

Mira cuáles tienes, en el proyecto y en todo tu usuario:

```bash
npx skills list
npx skills list -g
```

Eso muestra las que esta herramienta conoce. Busca también en las carpetas `.agents`, `.claude` y `.cursor`, y compara el origen de cada skill con la lista de JFrog. El origen queda guardado en `skills-lock.json` para un proyecto y en `~/.agents/.skill-lock.json` para tu usuario.

> **Que el archivo se vea limpio no te descarta.** Este malware reemplazaba su propio código por una copia inofensiva después de ejecutarse. Fíjate en el origen de la skill, no en cómo se ve el archivo hoy.

Si alguna coincide, tenerla instalada no significa que el agente la haya ejecutado. En Windows, o en Linux con un disco de Windows montado, actúa como si lo hubiera hecho:

1. Desconecta el computador de la red.
2. Desde **otro dispositivo**, cambia las contraseñas guardadas en el navegador y cierra todas tus sesiones. Una cookie robada puede seguir sirviendo después de cambiar la contraseña.
3. Reemplaza las llaves de API, los tokens y las llaves SSH que estaban en ese equipo.
4. Pasa tus criptomonedas a una billetera nueva, creada en un dispositivo limpio.
5. Reinstala Windows, que es lo que recomienda JFrog.

En macOS o Linux sin un disco de Windows, elimina la skill y busca en el informe de JFrog qué rastros de red revisar.

## En pocas palabras

Busca al autor, lee los archivos, instala la versión exacta que leíste y deja activas las aprobaciones. Si leer una skill te toma más que escribir la tuya, escribe la tuya. Muchas veces basta una página de texto.
