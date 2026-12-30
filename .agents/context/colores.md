---
name: "Cloud & Code"
description: "Sistema de diseño técnico y modular en modo claro para un portafolio profesional de Desarrollo de Software y DevOps pensado para Astro."
---

## Overview

**Cloud & Code** combina la precisión editorial de la documentación técnica moderna con la claridad estructural de las consolas de observabilidad e infraestructura. Está pensado para un ingeniero Senior de Desarrollo y DevOps/SRE que necesita comunicar arquitectura de sistemas, automatización CI/CD y calidad de código sin ruido visual.

El estilo sigue una estética **Crisp Technical**: superficies claras de alto contraste, bordes sutiles de `1px`, tipografía geométrica para titulares, sans-serif neutra de alta legibilidad para lectura técnica y fuente monoespaciada para comandos, métricas y etiquetas de infraestructura.

## Colors

La paleta parte de dos anclas tecnológicas complementarias: un **DevOps Teal** profundo (`#0F766E`) que representa infraestructura, contenedores y estabilidad operativa, y un **Dev Cobalt** (`#2563EB`) asociado al desarrollo de software, compilación y arquitectura de aplicaciones. Los tonos neutros azulados mantienen las superficies limpias y libres de fatiga visual.

- **Primary (DevOps Teal):** Acciones principales, estados activos en la barra lateral y acentos de infraestructura.
- **Secondary (Dev Cobalt):** Enlaces técnicos, insignias de desarrollo y acciones secundarias.
- **Status:** `pipeline-ok` para disponibilidad y despliegues exitosos; `error` reservado exclusivamente para alertas reales.

```yaml
colors:
  devops-teal: "#0F766E"
  dev-cobalt: "#2563EB"
  pipeline-ok: "#059669"
  light:
    primary: "#005C55"
    on-primary: "#FFFFFF"
    primary-container: "#0F766E"
    on-primary-container: "#A3FAEF"
    secondary: "#0051D5"
    on-secondary: "#FFFFFF"
    secondary-container: "#316BF3"
    on-secondary-container: "#FEFCFF"
    tertiary: "#7F4025"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#9C573A"
    on-tertiary-container: "#FFE5DB"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F8F9FF"
    on-background: "#0B1C30"
    surface: "#F8F9FF"
    surface-dim: "#CBDBF5"
    surface-bright: "#F8F9FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#EFF4FF"
    surface-container: "#E5EEFF"
    surface-container-high: "#DCE9FF"
    surface-container-highest: "#D3E4FE"
    on-surface: "#0B1C30"
    surface-variant: "#D9E5E2"
    on-surface-variant: "#3E4947"
    outline: "#6E7977"
    outline-variant: "#BDC9C6"
    inverse-surface: "#213145"
    inverse-on-surface: "#EAF1FF"
    inverse-primary: "#80D5CB"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#80D5CB"
    on-primary: "#003733"
    primary-container: "#0F766E"
    on-primary-container: "#A3FAEF"
    secondary: "#B4C5FF"
    on-secondary: "#002A78"
    secondary-container: "#0053DB"
    on-secondary-container: "#CDD7FF"
    tertiary: "#FFB598"
    on-tertiary: "#552007"
    tertiary-container: "#9C573A"
    on-tertiary-container: "#FFE5DB"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#031427"
    on-background: "#D3E4FE"
    surface: "#031427"
    surface-dim: "#031427"
    surface-bright: "#2A3A4F"
    surface-container-lowest: "#000F21"
    surface-container-low: "#0B1C30"
    surface-container: "#102034"
    surface-container-high: "#1B2B3F"
    surface-container-highest: "#26364A"
    on-surface: "#D3E4FE"
    surface-variant: "#3E4947"
    on-surface-variant: "#BDC9C6"
    outline: "#889391"
    outline-variant: "#3E4947"
    inverse-surface: "#D3E4FE"
    inverse-on-surface: "#213145"
    inverse-primary: "#006A63"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

Se emplea una tríada tipográfica técnica: **Plus Jakarta Sans** para titulares arquitectónicos, **Geist** para lectura prolongada de experiencia y biografía, y **Geist Mono** para métricas tabulares, comandos, versiones de stack y rutas de navegación. Todos los niveles superiores a `32px` cuentan con su variante `-mobile` para garantizar legibilidad incluso en anchos mínimos de `280px`–`320px`.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.15px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.1px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Geist"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Geist"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Geist"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Geist"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Geist"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Geist Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Geist Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
```

## Layout & Spacing

El sistema utiliza una arquitectura de **barra lateral persistente** en escritorio (`256px`) que se colapsa en una barra superior compacta con cajón deslizable (`drawer`) en tablet y móvil, garantizando visibilidad completa sin desbordamiento horizontal desde los `280px` de ancho mínimo hasta pantallas anchas (`max-w-5xl` para el flujo principal).

La escala de espaciado sigue múltiplos estrictos de `4px` y `8px` para alinear tarjetas, líneas de tiempo y cuadrículas de tecnologías.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 20px
```

## Elevation & Depth

La jerarquía visual se construye mediante **capas tonales** (`surface` -> `surface-container-lowest` -> `surface-container-low`) combinadas con **bordes nítidos de `1px`** (`outline-variant`). Se evitan sombras pesadas o efectos de desenfoque (`backdrop-blur`), manteniendo una apariencia limpia y rápida acorde con sitios estáticos generados en Astro.

## Shapes

Geometría **Sharp Technical**: radios contenidos que transmiten precisión de ingeniería sin resultar agresivos. Los chips de tecnologías usan `sm` (`4px`) o `DEFAULT` (`8px`), mientras que las tarjetas principales emplean `md` (`12px`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Las transiciones son rápidas y mecánicas: las interacciones de estado (hover en menús laterales, botones y enlaces) responden en `120ms`, y la apertura del menú lateral en móvil desacelera suavemente en `220ms`. Se respeta `prefers-reduced-motion` y solo se animan `transform`, `opacity` y color.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tono:** Directo, técnico, claro y profesional en español. Sin adjetivos grandilocuentes ni palabras vacías ("revolucionario", "sinérgico").
- **Mayúsculas:** Tipo oración (*sentence case*) en títulos, botones y elementos del menú lateral, respetando nombres propios de tecnologías (`Astro`, `Kubernetes`, `TypeScript`, `GCP`).
- **Acciones:** Verbos concretos (`Descargar CV`, `Copiar correo`, `Explorar arquitectura`, `Enviar mensaje`).
- **Números y fechas:** Formato tabular (`tabular-nums`) para años de experiencia, métricas de disponibilidad (`99.98%`), tiempos de build y rangos de fechas (`2022 – Actualidad`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
