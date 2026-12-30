# AGENTS.md

## Proyecto
<!-- 1–2 líneas: qué es y para quién -->
Portafolio profesional enfocado en mostrar mis habilidades y experiencia como desarrollador de software, ingeniero DevOps y técnico en sistemas.

## Mapa
<!-- Solo lo no obvio: puntos de entrada, módulos clave. Detalle en docs/ -->

## Stack
<!-- tecnología: propósito -->
por el momento se tiene pensado construir con estas tecnologias:

- Astro

## Comandos
- Dev / build / lint:
- Test de un archivo:
- Suite completa:

- `pnpm run dev`
- `pnpm run build`
- `pnpm run lint`

## Skills (globales y de proyecto)
<!-- Globales: ~/.agents/skills/ (o la ruta configurada en tu CLI/IDE) -->
<!-- Proyecto: .agents/skills/ -->
<!-- Lista opcional de skills locales y cuándo activarlas:
- `nombre-skill`: cuándo usarla
-->

- **Carga bajo demanda:** antes de iniciar una tarea especializada, revisa el nombre y la descripción de las skills disponibles (globales y en `.agents/skills/`) y carga únicamente las que coincidan con la intención actual. Evita cargar skills irrelevantes para no saturar el contexto.
- **Precedencia:** si una skill global y una del proyecto cubren lo mismo o se contradicen, prevalece la del proyecto. Las reglas de `Restricciones` de este archivo prevalecen sobre cualquier skill.
- **Combinación y criterio:** si una tarea involucra varias disciplinas (ej. stack + testing + git), aplica las skills correspondientes sin duplicar pasos. Si es una tarea simple sin skill aplicable, resuélvela directamente.

## Flujo de trabajo
Trabaja como un agente principal guiado por skills, protegiendo el tamaño y la claridad del contexto. Solo delega exploración puntual en un subagente cuando leer directamente saturaría tu contexto:
- **Tareas acotadas (1–2 archivos, causa conocida):** ve directo al cambio, verifica con su test y cierra. Sin subagentes.
- **Tareas complejas (3+ archivos o diseño abierto):** antes de editar, plantea un plan breve con los archivos afectados, las skills aplicables y el criterio de "hecho". Avanza en pasos secuenciales verificables.
- **Exploración directa primero:** usa búsquedas dirigidas (`grep`/glob) y rangos de líneas antes que archivos completos; no releas lo que ya está en contexto ni vuelques logs extensos sin filtrar.
- **Subagente de exploración (opcional, solo si es necesario):** úsalo únicamente cuando necesites rastrear muchos archivos o dependencias entre módulos (ej. mapear un flujo completo o buscar patrones en 4+ archivos).
  - **Alcance:** máximo 1 subagente a la vez, de solo lectura. No edita archivos, no ejecuta tests ni instalaciones, no planifica ni decide, y no crea subagentes. Respeta las mismas `Restricciones` (sin leer `.env` ni credenciales).
  - **Qué recibe:** objetivo concreto, rutas o módulos iniciales, skill aplicable si corresponde (o sus instrucciones clave) y criterio de "hecho".
  - **Qué devuelve:** ≤15 líneas con conclusión, rutas `archivo:línea` relevantes y riesgos o vacíos detectados. Sin volcar código ni logs.
  - **Tras recibir su resumen:** abre en el agente principal únicamente los rangos/archivos exactos que vayas a editar o verificar.
- **Ejecución ordenada:** puedes agrupar lecturas independientes si tu herramienta lo permite, pero aplica y valida ediciones de forma secuencial para mantener diffs limpios y fáciles de depurar.
- **Autorevisión antes de cerrar:** revisa tu `git diff` como si auditases un PR ajeno, comprobando regresiones, casos borde, tipado, cumplimiento de las skills activas y ausencia de cambios fuera de alcance.
- **Memoria (Engram):** si Engram está disponible, consúltalo antes de explorar (o antes de lanzar un subagente de exploración) y guarda solo decisiones, contratos, bloqueos y estado de tareas largas.

## Convenciones
- Responde en español; código, commits e identificadores en inglés.
- Tras implementar, ejecuta solo los tests afectados (límite máx. 5 min / 300s) e indica el comando de la suite completa.
- Si el mismo intento falla 2 veces seguidas: detente, resume causa e hipótesis, y pide intervención. No repitas el enfoque.
- Respeta tipado, linters y formato del repo.
- Utilizar el mcp de `astro-docs` para seguir estandares de la documentacion

## Restricciones
- Pide confirmación antes de: `git push`, `git reset --hard`, borrados masivos, migraciones o cambios en BD no local, e instalar dependencias.
- Nunca imprimas en consola/chat ni commitees `.env` o credenciales. Pide confirmación antes de leer o editar un `.env` local; exige doble confirmación si es de staging o producción.

## Estrategia de branching
Se utiliza **Trunk-Based Development**: existe una rama principal (`main`) y para nuevas funcionalidades o correcciones se crean ramas cortas según las convenciones de `CONTRIBUTING.md`, con el objetivo de lograr despliegues más rápidos y frecuentes.
