# PORTFOLIO REDESIGN — MASTER PLAN
### Florencia López · Senior UX/UI Designer Portfolio

> **Objetivo:** transformar el portfolio en una web de nivel **Senior UX/UI Designer** —
> rápida, elegante, sobria y memorable. Referencias: **Apple · Linear · Stripe · Notion** y
> minimalismo editorial suizo. Sensación final: **calma, confianza, claridad, sofisticación, profesionalismo**.
>
> **Restricción de diseño:** sin efectos innecesarios, sin glassmorphism excesivo, sin animaciones
> distractoras, sin tendencias pasajeras.
>
> **Stack actual:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript (strict) · Tailwind v4 ·
> Framer Motion 12 · GSAP 3 (ScrollTrigger, SplitText, ScrambleText) · Lenis · ogl (WebGL).
>
> **Estado de este documento:** estrategia, auditoría y arquitectura. **No incluye implementación de código.**
> Elaborado con la perspectiva de un equipo: Senior UX Designer · Product Designer · Creative Director ·
> Frontend Architect · Performance Engineer.

**Direcciones definitivas confirmadas con la diseñadora:**
| Sección | Dirección elegida |
|---|---|
| Projects | **Editorial Index** |
| About | **Narrative + Timeline** |
| Contact | **Statement + Direct** |
| Secuencia del roadmap | **Foundation-first** |

---

## TABLA DE CONTENIDOS
1. [Auditoría completa](#1-auditoría-completa)
2. [Revisión de UX y diseño](#2-revisión-de-ux-y-diseño)
3. [Rediseño de Projects (3 enfoques + definitivo)](#3-rediseño-de-projects)
4. [Sección About](#4-sección-about)
5. [Sección Contact](#5-sección-contact)
6. [Benchmarking](#6-benchmarking)
7. [Arquitectura final recomendada](#7-arquitectura-final-recomendada)
8. [Roadmap de implementación](#8-roadmap-de-implementación)
9. [Quick wins y mejoras futuras](#9-quick-wins-y-mejoras-futuras)

---

## 1. AUDITORÍA COMPLETA

Metodología: 3 auditorías paralelas (performance/bundle/CWV · arquitectura/calidad · routing/SEO/a11y/responsive)
+ lectura directa de archivos. Cada hallazgo incluye **causa · impacto · prioridad · solución**.

### 1.1 Resumen ejecutivo

El proyecto tiene **bases sólidas** (Server Components, `next/font`, TS strict sin `any`, cleanup diligente de
efectos, un patrón de motion documentado y una arquitectura de Projects sofisticada). Los problemas se concentran en
**3 frentes**: (a) configuración que desactiva optimizaciones (`images.unoptimized`, `ignoreBuildErrors`),
(b) **contenido inexistente** (About/Contact son stubs; los assets de proyectos son placeholders), y
(c) **accesibilidad** (contraste insuficiente y falta de soporte a `prefers-reduced-motion`).

**Core Web Vitals (estimado actual → objetivo):**
| Métrica | Actual (estimado) | Objetivo |
|---|---|---|
| LCP | ~2.0–3.0 s | < 2.0 s |
| CLS | > 0.10 | < 0.05 |
| INP | en riesgo (handlers de mouse) | < 200 ms |

**Bundle JS (runtime) estimado:** ~350–400 KB. Pesos principales: GSAP + plugins, Framer Motion, ogl, Lenis, lucide.

### 1.2 Tabla maestra de hallazgos (ordenada por prioridad)

#### 🔴 ALTA

| # | Hallazgo | Causa | Impacto | Solución |
|---|---|---|---|---|
| A1 | `images.unoptimized: true` (`next.config.mjs`) | Optimización de imágenes desactivada | Sin WebP/resize/responsive; mobile descarga imágenes tamaño desktop → LCP y datos | Quitar la flag; migrar `<img>` → `next/image` con `width/height/sizes` |
| A2 | `typescript.ignoreBuildErrors: true` (`next.config.mjs`) | Build ignora errores de tipos | Esconde bugs (incl. error real en `tailwind.config.ts`) | `false` + arreglar `darkMode: 'class'` (no `['class']`) |
| A3 | Imágenes sin `width/height` (`selected-work.tsx`, `project-preview-media.tsx`, about/contact) | Dimensiones no declaradas | **CLS** ~0.15–0.25 al cargar | Dimensiones explícitas o `aspect-ratio` + `next/image` |
| A4 | Assets reales inexistentes (`lib/projects-data.ts` → `/projects/*.mp4`, `gallery: /placeholder.jpg`) | TODOs sin completar | Casos de estudio vacíos; no hay qué optimizar | Subir media real a `/public/projects/<slug>/` |
| A5 | **Contraste**: `#9A9A9A` sobre `#0A0A0A` ≈ 3.8:1; `text-white/30–40` ≈ 2.1:1 | Grises/opacidades bajas | **Fallan WCAG AA** en eyebrows, meta y copy secundario (uso masivo) | Subir a `text-white/60`+ o token gris ≥ 4.5:1 |
| A6 | `prefers-reduced-motion` no respetado por Framer/GSAP/aurora | Solo el spotlight CSS lo respeta | Accesibilidad (usuarios con sensibilidad vestibular) | `useReducedMotion()` global; degradar reveals; off para parallax/aurora/scrub |
| A7 | SEO técnico ausente | Sin `sitemap.ts`/`robots.ts`/OG image/JSON-LD; OG sin `url/images`; About/Contact solo `title` | Indexación pobre; previews sociales rotos | Añadir `app/sitemap.ts`, `app/robots.ts`, OG 1200×630, JSON-LD (`Person` + `CreativeWork`), canonical |
| A8 | LCP del hero: `soft-aurora.tsx` (ogl) | Compila shader Perlin 3D en mount; import eager | Bloquea hilo (50–100 ms mobile); compite con el render del hero | `next/dynamic({ ssr:false })` + fallback gradiente; **gating** por mobile/reduced-motion/save-data |

#### 🟠 MEDIA

| # | Hallazgo | Causa | Impacto | Solución |
|---|---|---|---|---|
| M1 | `tsconfig.json` `target: ES6` | Target antiguo | Transpilación de más → bundle mayor | Subir a `ES2020`/`ESNext` |
| M2 | Sin code-splitting (0 usos de `dynamic`/`lazy`/`Suspense`) | Todo eager | JS inicial innecesario | Lazy-load aurora; lazy de cards si la lista crece |
| M3 | `loading-screen.tsx`: cortina fija 1.7 s acoplada al hero | Delay hardcodeado | Frágil vs LCP real; puede ocultar o desincronizar la entrada | Hacerla adaptativa al `load` real o eliminarla |
| M4 | INP: `scrambled-text.tsx` recalcula `Math.hypot` por carácter en cada `pointermove` | Handler O(n)/move sin throttle | Input delay (200+ chars = 200+ cálculos/move) | Throttle a `requestAnimationFrame`; limitar al área del título |
| M5 | `custom-cursor.tsx` spring `stiffness=500` | Física agresiva | Trabajo de composición alto → INP en equipos modestos | Bajar a ~250–300; gating por dispositivo |
| M6 | Projects desktop con anchos px fijos (`w-[368.31px]`, `w-[340px]`, `w-[1113.75px]`) | Layout no fluido | No escala > 1920px ni en 768–1279px (cae a mobile) | Medidas fluidas/grid (se resuelve en el rediseño Editorial Index) |
| M7 | Duplicación: eyebrow+heading repetido **6×** (`components/home/*`) | Sin componente compartido | Mantenimiento y deriva visual | Extraer `<SectionEyebrow>` / `<SectionHeading>` |
| M8 | **109** literales de color hex/rgba en 22 archivos pese a tokens en `:root` | Estilos inline/gradientes hardcodeados | Cambiar la marca = editar 100+ sitios | `lib/design-tokens.ts` + consumir vía Tailwind/CSS vars |
| M9 | `EASE`/duraciones duplicados (`home/motion.ts` vs `projects/animations.ts`) | Dos sistemas de motion | Inconsistencia sutil | Consolidar en `lib/motion-config.ts` con tiers (cinematic/snappy) |
| M10 | Cards sin `React.memo` (`project-card.tsx`, `older-work-card.tsx`) | No memoizadas | Re-render de todas las cards al filtrar | `React.memo` + callbacks estables |
| M11 | Dependencias/archivos posiblemente sin uso: `recharts`, `tailwindcss-animate`/`tw-animate-css`, ~40 primitives shadcn, `spotlight.tsx`, `theme-provider` | Scaffolding | Bundle/ruido | Auditar imports y **purgar** lo no usado |

#### 🟢 BAJA

| # | Hallazgo | Solución |
|---|---|---|
| B1 | Campo `Project.number` es string ("01") con nombre confuso | Renombrar a `numeral`/`displayNumber` |
| B2 | Constante mágica `PARALLAX = 8` sin comentar; presets de motion sin tipo exportado | Documentar; `export type` de presets |
| B3 | Sin `focus-visible` explícito; sin skip-link | Añadir outline accesible + skip-link a `<main>` |
| B4 | Footer solo vive en `contact-section.tsx` (sin montar) | Footer global persistente |

**Memory leaks:** ❌ no se detectaron. `lenis-provider`, `soft-aurora`, `scrambled-text`, `custom-cursor`,
`use-projects-reveal` limpian correctamente rAF, listeners, contexto WebGL (`WEBGL_lose_context`) y ScrollTrigger.
El riesgo real es **INP** (handlers costosos), no fugas.

**Problemas de hydration:** no se observaron errores activos; `suppressHydrationWarning` presente en `html/body`
(compat React 19). Mantener vigilancia al introducir contenido dependiente de cliente.

### 1.3 Lo que está BIEN — conservar
- **Server Components** en `layout.tsx` y páginas; providers cliente acotados.
- **`next/font`** (Space Grotesk, subset latin, `display: swap`).
- Patrón **"direct-object"** documentado en `home/motion.ts` (workaround real de React 19 + Framer Motion 12 donde
  la herencia de variantes no propagaba en el primer mount). **No revertir.**
- Arquitectura **dual** de Projects (mobile stacked / desktop horizontal) y el **freeze del pin** en
  `use-projects-reveal.ts` (evita jank al filtrar). Capturar esta lógica al rediseñar.
- **TypeScript strict**, 0 `any`; tokens en `:root`; convenciones de nombres consistentes.

---

## 2. REVISIÓN DE UX Y DISEÑO

Evaluación con 4 lentes: **Senior Product Designer · Senior UX Designer · Creative Director · Frontend Architect**.

| Dimensión | Diagnóstico | Propuesta concreta |
|---|---|---|
| Jerarquía visual | Base editorial buena, pero el hero y las secciones compiten en peso; los eyebrows en gris pierden contraste y jerarquía | Escala tipográfica nombrada (display/h1/h2/body/caption); **un solo acento** (`#A78BFA`) por vista |
| Storytelling | La home enumera capacidades pero **no demuestra** un caso (problema→proceso→resultado) | Introducir un caso destacado con prueba; case studies reales en `/projects/[slug]` |
| Claridad del mensaje | Copy potente pero repite "cinematic/immersive" | Reducir a **1 promesa + 1 prueba**; lenguaje más concreto |
| Conversión | CTAs existen, pero **Contact y About son stubs** (`RoutePlaceholder`) → el flujo se corta | Construir Contact y About reales (ver §4–§5) |
| Legibilidad | Texto secundario por debajo de WCAG AA | Subir contraste (ver A5) |
| Espaciados | Escala de padding coherente | Mantener; formalizar en tokens |
| Consistencia visual | Colores hardcodeados generan deriva | Tokens centralizados (M8) |
| Microinteracciones | Scramble y parallax con encanto pero costo INP | Reservar a above-the-fold; throttle; respetar reduced-motion |
| Navegación | Clara (Home/Projects/About/Contact), nav mobile con `aria-label` | Añadir skip-link, focus-visible, footer persistente |
| Flujo del usuario | 3 de 4 destinos sin contenido real | Completar destinos; CTAs encadenados hacia Contact |

**Elementos que se sienten débiles / genéricos / innecesarios / poco memorables:**
- Marquee "LET'S GET IN TOUCH" (efecto de moda, poco senior) → reemplazar por statement tipográfico.
- Blobs de glow repetidos en cada sección → reducir a atmósfera mínima y consistente.
- Cortina de carga fija 1.7 s → adaptativa o eliminar.
- Custom cursor → opcional; si se mantiene, abaratar y ofrecer fallback.
- Texto en gris muy claro → resta confianza y legibilidad.

**Lo memorable a potenciar:** la voz editorial, el enfoque en **sistemas complejos + accesibilidad** (diferenciador
real), y la calma del dark mode sobrio.

---

## 3. REDISEÑO DE PROJECTS

Replanteo desde cero. Se documentan **3 enfoques completos**; el **definitivo elegido es A — Editorial Index**.

### 3.1 Enfoque A — Editorial Index ✅ (DEFINITIVO)

**Concepto:** un índice tipográfico numerado, leído como un documento de estudio (Linear / Notion / editorial suizo).
La sobriedad y la legibilidad son el espectáculo; la media aparece **bajo demanda**.

- **Estructura visual:** encabezado (eyebrow + título "Projects" + filtro por industria como **tabs/inline**, no
  dropdown) y debajo una **lista de filas**: `Nº · Título · Industria · Año · →`. Reglas finas separan filas.
- **Layout:** desktop = filas anchas **fluidas** (sin px fijos), tipografía grande, mucho aire. Mobile = mismas filas
  full-width apiladas.
- **Comportamiento responsive:** una sola estructura escala de mobile a ultrawide; sin el doble layout frágil actual.
- **Animaciones:** reveal por línea (line-mask) con stagger por `delay` (patrón direct-object ya probado). Sin scrub
  pesado. Filtro reordena con transición suave (`AnimatePresence`/layout) respetando reduced-motion.
- **Microinteracciones:** en hover la fila se realza, el **número vira al acento**, la flecha `→` se desplaza, y
  entra un **panel lateral/inferior** con media + 3 métricas/resultados clave. En mobile, el tap abre el case study.
- **Experiencia desktop:** escaneo rápido tipo índice; el hover premia con preview sin saturar.
- **Experiencia mobile:** lista táctil clara; cero dependencias de hover; performance excelente.

**Recorrido del usuario (definitivo):**
1. **Entra** a `/projects` y ve primero un **índice legible** (no media pesada) → carga rápida, sensación de control.
2. **Explora** recorriendo filas; filtra por industria (Tecnología, Wellness, Comercial, Arte & Cultura, Creative).
3. **Métricas/resultados:** chips concisos en hover/expand (p. ej. "−40% tiempo de tarea", "Design System 60+ comp.",
   "Onboarding 3→1 pasos"); si no hay métricas duras, usar **resultados cualitativos** ("flujo validado con operarios").
4. **Caso de estudio** (`/projects/[slug]`): plantilla editorial
   **Problem → Role/Context → Process (Discover · Define · Design · Deliver) → Solution (media real) → Results → Next**,
   con galería real y links a **Figma/Behance**.

**Por qué es el definitivo:** máxima sobriedad y escala, lectura como documento de estudio, mejor performance/CLS,
mobile trivial, y alineación directa con Apple/Linear/Notion y con la restricción "sin efectos innecesarios".

```
DESKTOP — Editorial Index
──────────────────────────────────────────────
Projects                       ALL · Tech · Wellness · Comercial · Arte · Creative
──────────────────────────────────────────────
01   PACKAPP            Tecnología        2024   →     ┐ hover: media + métricas
02   GITANO TATTOO      Arte & Cultura    2024   →     │ entran desde la derecha
03   ANDREA FINTEN      Wellness          2024   →     ┘
04   IPHONESHOP         Comercial         2023   →
05   riskOfDev          Tecnología        2024   →
06   SANNABIS           Wellness          2023   →
──────────────────────────────────────────────
```

### 3.2 Enfoque B — Cinematic Horizontal Gallery (alternativa)

Refinamiento del scroll horizontal actual: **una pieza por foco**, media grande, transiciones cinematográficas con
pin/scrub. Desktop de alto impacto "Awwwards"; mobile = carrusel vertical full-bleed. **Pros:** wow visual. **Contras:**
exige assets de alta calidad y cuidado extremo de performance (GSAP scrub + WebGL); choca parcialmente con "sin
animaciones distractoras". Microinteracciones: paralaje sutil, índice de progreso, captions que entran por máscara.

### 3.3 Enfoque C — Featured Spotlight + Grid (alternativa)

Un **caso estrella a pantalla completa** (problem→process→result resumido) + **grilla sobria** del resto debajo
(estilo Stripe/agencia premium). Jerarquiza el mejor trabajo y da entrada clara a la metodología. Desktop: spotlight +
grid 3 col; mobile: spotlight + grid 1 col. **Pros:** storytelling fuerte desde el primer scroll. **Contras:** depende
de tener un caso realmente destacado y media pulida.

---

## 4. SECCIÓN ABOUT

**Definitivo: Narrative + Timeline** (se documentan también *Editorial Manifesto* y *Process-led* como alternativas).
Evita el típico bloque foto + texto; busca cercanía, credibilidad y método.

### 4.1 Narrative + Timeline ✅ (DEFINITIVO)

**Narrativa (scrollytelling sobrio), de arriba a abajo:**
1. **Manifiesto** (1–2 líneas): "I design for clarity — turning complex systems into calm, human experiences."
2. **Process** en 4 fases con microcopy: **Discover · Define · Design · Deliver** (refuerza metodología).
3. **Timeline** de experiencia **2023 → now**: Packapp · riskOfDev (hitos con año + rol + 1 línea de impacto).
4. **Certificaciones:** Coderhouse · Coursera · LinkedIn Learning.
5. **Retrato editorial** grayscale → color en hover (un único momento de calidez, no decorativo).
6. **CTA:** *Download CV* (`/public/cv-florencia-lopez.pdf`, **falta subir**) + link a Contact.

- **Contenido recomendado:** bio en primera persona; foco en sistemas complejos y accesibilidad como diferenciador;
  1 frase de prueba social/credibilidad.
- **Componentes:** `<SectionEyebrow>`, `<ProcessSteps>`, `<Timeline>` vertical, `<Portrait>`, botón CV.
- **Animaciones/microinteracciones:** reveals por fase con `whileInView` (+ reduced-motion); subrayado/línea que
  "dibuja" los hitos al entrar; números de proceso que viran al acento. Nada que distraiga de la lectura.

```
ABOUT — Narrative + Timeline
──────────────────────────────
"I design for clarity."           ← manifiesto (display)
──
PROCESS   01 Discover   02 Define   03 Design   04 Deliver
──
TIMELINE  2023 ─●─ riskOfDev ──●── Packapp ──●──→ now
──
Certs: Coderhouse · Coursera · LinkedIn Learning      [ Download CV ↓ ]
[ retrato grayscale→color ]
```

### 4.2 Alternativas
- **Editorial Manifesto:** gran frase a pantalla completa + principios + retrato + bio concisa. Muy "statement".
- **Process-led:** foco en *cómo* trabaja, con proceso interactivo paso a paso + bio/timeline secundarios.

---

## 5. SECCIÓN CONTACT

**Definitivo: Statement + Direct** (se documentan también *Premium Form* y *Split form + panel* como alternativas).
Objetivos: conseguir clientes, entrevistas y networking; sentirse premium; evitar el formulario genérico.

### 5.1 Statement + Direct ✅ (DEFINITIVO)

- **Estructura/Layout:** un **gran statement tipográfico** ("Let's build something clear") + acceso **directo**:
  - **Email con copy-to-clipboard** (`florencialopez.uxui@gmail.com`) con estado "Copied ✓".
  - **Book a call** (Calendly/Cal.com) como CTA destacado.
  - **LinkedIn · Behance** (verificar URLs reales).
  - Línea de **disponibilidad**: "Open to select collaborations · replies < 24h".
  - **Formulario minimal opcional** (nombre · email · mensaje) como CTA secundario.
- **CTA principal:** email / Book a call. **CTAs secundarios:** redes, descargar CV.
- **Estados de interacción:** hover/focus/copied/loading/success/error con feedback elegante (sin glassmorphism;
  microcopys claros; foco visible accesible).
- **Animaciones:** entrada del statement por máscara/stagger; check animado en "copied" y "success". Sutiles.
- **Experiencia mobile:** statement compacto; acciones apiladas como **lista táctil** grande (email, call, redes).
- Reutiliza los datos del actual `contact-section.tsx`. Añadir **footer global persistente** (marca + nav + © +
  "developed with Next.js & Tailwind").

```
CONTACT — Statement + Direct
──────────────────────────────
   LET'S BUILD
   SOMETHING CLEAR              ← display
──
✉  florencialopez.uxui@gmail.com   [ copy ]      [ ✦ Book a call ]
LinkedIn · Behance
Availability: open to select collaborations · < 24h reply
( opcional ) name · email · message →  [ Send ]
```

### 5.2 Alternativas
- **Premium Form:** formulario cuidado con campos inteligentes (tipo de proyecto, presupuesto) y validación elegante.
- **Split form + panel:** formulario + panel de credibilidad/disponibilidad (respuesta < 24h, ubicación, links).

---

## 6. BENCHMARKING

Patrones de portfolios y productos de referencia — **qué incorporar** y **qué evitar**.

| Referencia | Patrón exitoso | Incorporar | Evitar |
|---|---|---|---|
| **Apple** | Jerarquía tipográfica, respiración, scroll con propósito | Escala y claridad; cada pantalla = 1 idea | Pin/scroll excesivo |
| **Linear** | Precisión, gris + un acento, dark sobrio, microinteracciones mínimas | **Índice editorial**, foco, restraint | Saturación de efectos |
| **Stripe** | Storytelling de producto, diagramas/prueba, performance impecable | Caso **problema→resultado** con métricas | Ilustración decorativa sin función |
| **Notion** | Calidez editorial, contenido como documento | Legibilidad y estructura tipo doc | Densidad excesiva |
| **Portfolios UX/Product senior (Awwwards-tier)** | Case studies profundos, resultados medibles, sobriedad | Profundidad de caso + prueba de impacto | Cursores/marquees/parallax gratuitos, glassmorphism, tendencias pasajeras |

**Síntesis:** el diferencial senior no es el efecto, es la **demostración de criterio** (proceso + resultado) servida
con calma editorial y performance impecable. Esa es la apuesta de este rediseño.

---

## 7. ARQUITECTURA FINAL RECOMENDADA

**Sistema de diseño**
- `lib/design-tokens.ts` (color, espaciado, escala tipográfica nombrada) sobre los tokens `:root` existentes;
  consumir **siempre** vía Tailwind/CSS vars. Eliminar los ~109 literales.
- `lib/motion-config.ts`: un único `EASE` + tiers (`cinematic`, `snappy`) + helper de reduced-motion. Conservar el
  patrón direct-object documentado.

**Primitivas compartidas**
- `<SectionEyebrow>`, `<SectionHeading>`, contenedor `max-w-7xl` consistente, `<Portrait>`, `<Timeline>`,
  `<ProcessSteps>`, `<CopyEmail>`.

**Datos**
- Extender `Project` con `metrics: { label; value }[]`, `caseStudy: { problem; process; results }`, `featured?`.
  Renombrar `number` → `numeral`. Datos siguen en `lib/projects-data.ts`.

**Páginas (App Router)**
- `/` (home, orden actual, optimizada) · `/projects` (**Editorial Index**) · `/projects/[slug]` (**case study real**) ·
  `/about` (**Narrative + Timeline**) · `/contact` (**Statement + Direct**) · **footer global**.
- SEO: `app/sitemap.ts`, `app/robots.ts`, OG image (global + por proyecto vía `generateMetadata`), JSON-LD
  (`Person` + `CreativeWork`), canonical.

**Performance**
- `next/image` en todo; `next/dynamic({ ssr:false })` para el aurora con fallback gradiente y **gating**
  (mobile/reduced-motion/save-data); throttle de handlers (`rAF`); `React.memo` en cards; purga de deps sin uso;
  `target: ES2020`; quitar `images.unoptimized` e `ignoreBuildErrors`.

---

## 8. ROADMAP DE IMPLEMENTACIÓN

**Secuencia elegida: Foundation-first** (base medible antes de construir encima). Las fases son trabajo posterior.

### Fase 1 — Fundaciones (quick wins · alto impacto / bajo esfuerzo)
1. `next.config.mjs`: quitar `images.unoptimized` y `ignoreBuildErrors`; arreglar tipo de `tailwind.config.ts`.
2. **Accesibilidad de contraste**: subir grises/opacidades a ≥ WCAG AA.
3. `useReducedMotion()` global + degradado de animaciones; gating del aurora.
4. **SEO**: `sitemap.ts`, `robots.ts`, OG image, JSON-LD, completar OpenGraph.
5. `next/dynamic` + fallback del aurora; `target: ES2020`.
6. Migrar imágenes a `next/image` con dimensiones (mata el CLS).
7. Throttle de `scrambled-text`/custom cursor.

### Fase 2 — Projects (Editorial Index)
- Rediseñar `/projects` como índice editorial fluido; reescribir `/projects/[slug]` como case study real
  (Problem→Process→Results); subir **media real** a `/public/projects/<slug>/`; extender el modelo `Project`.

### Fase 3 — About (Narrative + Timeline)
- Construir `/about` (manifiesto · process · timeline · certs · retrato · CV). Subir `cv-florencia-lopez.pdf`.

### Fase 4 — Contact (Statement + Direct)
- Construir `/contact` (statement · copy email · Book a call · redes · disponibilidad · form minimal) + **footer global**.

### Fase 5 — Pulido / "Awwwards"
- Unificar tokens y motion; `React.memo`; purgar deps/primitives; QA de CWV y a11y (Lighthouse/axe);
  contenido final; OG por proyecto; analítica.

### Prioridades (impacto ↓)
1. Contraste + reduced-motion (a11y) → 2. `next/image` + quitar `unoptimized` (LCP/CLS) → 3. SEO técnico →
4. Lazy aurora (LCP/INP) → 5. Projects/case studies → 6. About → 7. Contact → 8. Tokens/motion/limpieza.

---

## 9. QUICK WINS Y MEJORAS FUTURAS

**Quick wins (máximo retorno inmediato):**
- Subir contraste de textos secundarios.
- `prefers-reduced-motion` respetado globalmente.
- `sitemap.ts` + `robots.ts` + OG image.
- `images.unoptimized: false` + `next/image` con dimensiones.
- Lazy-load + gating del aurora.

**Mejoras futuras:**
- Light mode (la infraestructura `darkMode: 'class'` ya existe).
- Búsqueda/orden de proyectos y persistencia de filtro.
- i18n ES/EN (la diseñadora es de Argentina; público mixto).
- Sección notes/blog (autoridad/SEO).
- Tests E2E (Playwright) para flujos clave y presupuestos de performance en CI.

---

*Documento de estrategia. La implementación se aborda en fases separadas según el roadmap (Foundation-first).*
