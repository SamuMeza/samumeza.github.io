<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- 
  AGENTS.md — Portfolio v2
  Autor: Samuel Meza
  Stack: Next.js 16 + Bun + using-agent-skills + TDD
  Diseño: Inspirado en Koji (anime profesional)
-->

# 🤖 AGENTS.md — Reglas Estrictas de Desarrollo con IA

**IMPORTANTE**: Este documento contiene las reglas, directrices y estándares ESENCIALES de desarrollo. Cada cambio arquitectónico relevante debe reflejarse aquí. La documentación detallada está en `docs/`.

---

## 🌐 Reglas Generales Inmutables

1. **SIEMPRE responder en español**
2. **SIEMPRE usar `bun`** como package manager y runtime (NUNCA Node.js/npm)
3. **PROHIBIDO inventar código o asumir APIs deprecadas — SIEMPRE consultar documentación en `./node_modules`**:
   - Antes de codificar cualquier integración (Next.js, next-intl, Framer Motion, etc.), el agente **DEBE** inspeccionar los tipos (`.d.ts`), exports de `package.json` o documentación empaquetada en `./node_modules/<paquete>/`.
   - NUNCA basarse en conocimiento preentrenado sin contrastar contra la versión instalada exacta.
4. **SIEMPRE seguir el flujo de `using-agent-skills`** (`./.agents/skills/using-agent-skills/SKILL.md`) antes de codificar
5. **PROHIBIDO valores arbitrarios en `px`** en CSS/Tailwind (ej. `w-[24px]` prohibido; usar escala estándar de Tailwind basada en `rem`/`em`/`%`/`vw`/`vh`, ej. `w-6`, `p-4`)
6. **PROHIBIDO `zod`** — usar validación manual con TypeScript/type guards
7. **PROHIBIDO CSS Modules** — solo Tailwind CSS v4
8. **PROHIBIDO named functions** para componentes de página/sección — usar `export default function Component()`

---

## 📚 Documentación del Proyecto

Consultar y mantener sincronizada:

- **Arquitectura**: `docs/ARCHITECTURE.md`
- **Diseño**: `docs/DESIGN_SYSTEM.md` (paleta, tipografía, tokens)
- **Decisiones**: `docs/DECISIONS.md` (ADRs)
- **Roadmap**: `docs/ROADMAP.md`
- **i18n**: `docs/I18N.md`
- **SEO**: `docs/SEO.md`

---

## ️ Contexto del Proyecto

**Portfolio profesional v2** de Samuel Meza — Frontend Developer con alma anime.

**Características**:
- Bilingüe (es/en) con next-intl
- Diseño inspirado en Koji (anime profesional, NO sutil)
- Dark mode por defecto
- Animaciones con Framer Motion (mediante client wrappers aislados para preservar Server Components)
- Sin blog (solo portfolio estático + contacto)
- Avatar profesional generado con NanoBanana

---

## 📁 Estructura de Directorios (INNEGOCIABLE)

```text
samumeza-portfolio-v2/
├── .agents/
│   └── skills/               # Skills de ingeniería y flujo de trabajo
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DESIGN_SYSTEM.md
│   ├── DECISIONS.md
│   ├── ROADMAP.md
│   ├── I18N.md
│   └── SEO.md
├── public/
│   ├── images/
│   │   ├── avatar.webp       # Avatar NanoBanana
│   │   └── projects/         # Screenshots de proyectos
│   └── favicon.ico           # Easter egg 4-estrellas
├── src/
│   ├── app/
│   │   ├── [locale]/         # Rutas localizadas
│   │   │   ├── page.tsx      # Home (Hero + About + Skills + Projects)
│   │   │   ├── projects/
│   │   │   │   └── page.tsx  # Página de proyectos
│   │   │   ├── contact/
│   │   │   │   └── page.tsx  # Página de contacto
│   │   │   └── layout.tsx    # Layout localizado
│   │   └── globals.css       # Tailwind CSS v4 (@import "tailwindcss")
│   ├── components/
│   │   ├── ui/               # shadcn/ui (no tocar)
│   │   ├── animation/        # Client wrappers de animación (Framer Motion)
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── ThemeToggle.tsx
│   │   │   └── LocaleSwitcher.tsx
│   │   └── sections/
│   │       ├── Hero.tsx
│   │       ├── About.tsx
│   │       ├── Skills.tsx
│   │       ├── Projects.tsx
│   │       └── Contact.tsx
│   ├── hooks/
│   │   ├── useTheme.ts
│   │   └── useLocale.ts
│   ├── i18n/
│   │   ├── request.ts        # getRequestConfig (next-intl/server)
│   │   └── routing.ts        # defineRouting, createNavigation (next-intl/routing)
│   ├── lib/
│   │   └── utils.ts          # cn(), helpers
│   ├── types/
│   │   ├── project.ts
│   │   └── skill.ts
│   ├── messages/
│   │   ├── es.json
│   │   └── en.json
│   └── middleware.ts         # Middleware para redirección automática de locale
├── tests/
│   ├── unit/                 # Vitest + RTL (mirror de src)
│   │   ├── helpers/
│   │   │   └── render-with-intl.tsx
│   │   ├── setup.ts          # Setup matchers jest-dom
│   │   ├── components/
│   │   └── hooks/
│   └── e2e/                  # Bun.WebView
│       ├── helpers/
│       │   └── webview-runner.ts
│       └── navigation.spec.ts
├── eslint.config.mjs
├── next.config.ts
├── tsconfig.json
├── vitest.config.ts
└── package.json
```

---

## 🎨 Sistema de Diseño — "Anime Profesional"

### Paleta de Colores (Inspiración Anime Explícita)

| Token | Dark Mode | Light Mode | Inspiración |
|-------|-----------|------------|-------------|
| `background` | `#0B0C10` | `#FAFBFC` | Vacío espacial / Papel limpio |
| `foreground` | `#E2E8F0` | `#1A202C` | Texto principal |
| `primary` | `#E85D04` | `#D9480F` | **Naranja Goku** (Gi quemado) |
| `secondary` | `#3A86FF` | `#2563EB` | **Azul SSJ** (Aura eléctrica) |
| `accent` | `#FFD700` | `#B8941F` | **Dorado Super Saiyan** (detalles mínimos) |
| `muted` | `#1F2937` | `#E5E7EB` | Fondos secundarios |
| `border` | `#374151` | `#D1D5DB` | Bordes sutiles |

**Implementación en Tailwind CSS v4 (`src/app/globals.css`)**:
En Tailwind v4 NO existe `tailwind.config.ts`. Los tokens se declaran en `globals.css` mediante variables CSS y `@theme inline`:
```css
@import "tailwindcss";

:root {
  --background: #fafbfc;
  --foreground: #1a202c;
  --primary: #d9480f;
  --secondary: #2563eb;
  --accent: #b8941f;
  --muted: #e5e7eb;
  --border: #d1d5db;
}

.dark, [data-theme="dark"] {
  --background: #0b0c10;
  --foreground: #e2e8f0;
  --primary: #e85d04;
  --secondary: #3a86ff;
  --accent: #ffd700;
  --muted: #1f2937;
  --border: #374151;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  --color-secondary: var(--secondary);
  --color-accent: var(--accent);
  --color-muted: var(--muted);
  --color-border: var(--border);
}
```

**Regla de oro**: El dorado (`accent`) se usa en **máximo 3 elementos** por página. Nunca como fondo grande.

### Tipografía

- **Principal**: Inter (Google Fonts) — clean, profesional
- **Código**: JetBrains Mono (Google Fonts)
- **Títulos**: Inter Bold (700-900) — grande, sin miedo al espacio

### Iconos

- **Lucide React** exclusivamente (viene con shadcn/ui)

### Animaciones

- **Framer Motion** — máximo 500ms
- Respetar `prefers-reduced-motion`
- Efectos sutiles: fade-in, slide-up, scale

---

## 🎯 Reglas de React y Componentes

### Server vs Client Components

- **Server Components por defecto**
- `'use client'` SOLO cuando sea estrictamente necesario:
  - Hooks de estado (`useState`, `useReducer`)
  - Event listeners del DOM
  - APIs del navegador (`localStorage`, `window`)
- **Framer Motion + Server Components**:
  - NO convertir secciones completas (`Hero.tsx`, `About.tsx`) en client components solo por animarlas.
  - Usar wrappers cliente específicos en `src/components/animation/` (ej. `FadeIn.tsx`, `SlideUp.tsx`) que reciban `children` de Server Components.

```typescript
// src/components/animation/FadeIn.tsx
'use client'

import { motion } from 'framer-motion'

export default function FadeIn({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
```

### Next.js 16 — Props Asíncronas Obligatorias (`params` y `searchParams`)

En Next.js 16, `params` y `searchParams` en páginas (`page.tsx`) y layouts (`layout.tsx`) son **Promises** y deben consumirse con `await`:

```typescript
// ✅ CORRECTO (Next.js 16)
interface LocaleLayoutProps {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params
  return <div lang={locale}>{children}</div>
}

// ❌ PROHIBIDO (síncrono — falla en Next.js 16)
export default function LocaleLayout({ params }: { params: { locale: string } }) {
  const { locale } = params // Error de tipos y deprecación en runtime
}
```

### exports

```typescript
// ✅ CORRECTO
export default function Hero() {
  return <section>...</section>
}

// ❌ PROHIBIDO
const Hero = () => <section>...</section>
export default Hero

// ❌ PROHIBIDO
export function Hero() { ... } // named export
```

### Tipado Estricto

```typescript
// ✅ CORRECTO
interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  demoUrl: string
  repoUrl: string
  image: string
}

// ❌ PROHIBIDO
const project: any = { ... }
```

### Validación Manual (Sin Zod)

```typescript
// ✅ CORRECTO
function validateContactForm(data: unknown) {
  if (typeof data !== 'object' || data === null) {
    throw new Error('Invalid form data')
  }
  
  const form = data as Record<string, unknown>
  
  if (typeof form.name !== 'string' || form.name.length < 2) {
    throw new Error('Name must be at least 2 characters')
  }
  
  if (typeof form.email !== 'string' || !form.email.includes('@')) {
    throw new Error('Invalid email')
  }
  
  return form as { name: string; email: string; message: string }
}

// ❌ PROHIBIDO
import { z } from 'zod'
const schema = z.object({ ... })
```

### Contacto — mailto: Simple

NO usar formularios complejos. Dejar visible el correo:

```typescript
// src/components/sections/Contact.tsx
export default function Contact() {
  return (
    <section id="contact">
      <h2>¿Trabajamos juntos?</h2>
      <a 
        href="mailto:tuemail@ejemplo.com"
        className="btn-primary"
      >
        tuemail@ejemplo.com
      </a>
    </section>
  )
}
```

## 🧪 Estrategia de Testing (TDD Estricto)

### 1. Testing Unitario (Vitest + RTL)

**TDD OBLIGATORIO: RED → GREEN → REFACTOR**

> **Importante (i18n en Tests)**: Al testear componentes que usan `useTranslations()`, **SIEMPRE** usar `renderWithIntl` desde `tests/unit/helpers/render-with-intl.tsx` en lugar de `render` de RTL plano para inyectar los mensajes y evitar errores de contexto.

```typescript
// ❌ PROHIBIDO: Escribir implementación primero o renderizar sin provider i18n
function Hero() { return <h1>Samuel Meza</h1> }

// ✅ CORRECTO: Test primero con renderWithIntl
import { screen } from '@testing-library/react'
import { renderWithIntl } from '@/tests/unit/helpers/render-with-intl'
import Hero from '@/components/sections/Hero'

describe('Hero', () => {
  it('renders translated name in h1', () => {
    renderWithIntl(<Hero />)
    expect(screen.getByRole('heading', { level: 1 }))
      .toHaveTextContent('Samuel Meza')
  })
})
// ← Test FALLA primero
// ← Luego implementar
// ← Test PASA
// ← Refactorizar
```

**Patrón AAA obligatorio:**

```typescript
describe('calculateAge', () => {
  it('returns correct age from birth year', () => {
    // ARRANGE
    const birthYear = 2000
    const currentYear = 2026
    
    // ACT
    const age = calculateAge(birthYear, currentYear)
    
    // ASSERT
    expect(age).toBe(26)
  })
})
```

### 2. Testing E2E (Bun.WebView)

Helper en `tests/e2e/helpers/webview-runner.ts`:

```typescript
import { expect } from 'bun:test'

export async function createTestView(baseURL: string) {
  const view = new Bun.WebView()
  await view.loadURL(baseURL)
  return view
}

export async function waitForElement(view: Bun.WebView, selector: string) {
  return await view.waitForSelector(selector)
}

export async function clickElement(view: Bun.WebView, selector: string) {
  await view.click(selector)
}
```

Ejemplo de test E2E:

```typescript
// tests/e2e/navigation.spec.ts
import { describe, it, expect } from 'bun:test'
import { createTestView, clickElement } from './helpers/webview-runner'

describe('E2E: Navigation', () => {
  it('navigates from hero to contact page', async () => {
    const view = await createTestView('http://localhost:3000/es')
    
    // Click en "Contactar"
    await clickElement(view, 'a[href="/es/contact"]')
    
    // Verificar navegación
    const contactHeading = await view.waitForSelector('h2')
    const text = await contactHeading.textContent()
    expect(text).toContain('Contacto')
    
    view.close()
  })
})
```

**Flujos E2E obligatorios:**
- Navegación entre secciones
- Cambio de idioma (`es` ↔ `en`)
- Toggle dark/light mode
- Click en CTAs

---

## 🛠️ Flujo Operativo con IA: `using-agent-skills`

El agente de IA **NO codifica a ciegas**. Antes de escribir cualquier línea de código, debe seguir el ciclo formal de desarrollo gobernado por `./.agents/skills/using-agent-skills/SKILL.md`:

### 1. Comportamientos Base Innegociables
1. **Explicitar Supuestos**: Si una tarea tiene ambigüedad o falta detalle, declarar supuestos antes de ejecutar (`ASSUMPTIONS I'M MAKING...`).
2. **Inspección Obligatoria de `node_modules` (Cero Alucinaciones / Cero APIs Deprecadas)**:
   - Antes de escribir cualquier línea de código con dependencias externas (`next`, `next-intl`, `framer-motion`, etc.), el agente **DEBE verificar la documentación local, tipos TypeScript (`.d.ts`) y exports reales en `./node_modules`**.
   - PROHIBIDO asumir sintaxis de versiones previas o inventar métodos que no existan en las definiciones de tipos instaladas.
3. **Detenerse ante la Inconsistencia**: No adivinar entre requisitos opuestos; detenerse y consultar o contrastar con la documentación.
4. **Simplicidad Quirúrgica**: No sobre-diseñar ni alterar archivos ajenos a la tarea asignada.
5. **Verificación con Evidencia**: Ninguna tarea se considera completa sin evidencia verificable (tests en verde, build exitoso sin errores de tipos).

### 2. Secuencia por Tarea o Feature
```text
Requerimiento / Tarea
    │
    ├── 1. Entendimiento & Alcance ──────→ `interview-me` / `idea-refine` (si no está claro)
    ├── 2. Planificación & Desglose ─────→ `planning-and-task-breakdown`
    ├── 3. Verificación Documental ─────→ `source-driven-development` (revisar APIs en node_modules)
    ├── 4. Desarrollo TDD (RED) ─────────→ `test-driven-development` (escribir test que falla primero)
    ├── 5. Implementación (GREEN) ───────→ `frontend-ui-engineering` + `tailwind-css-patterns`
    │                                     (respetar Server Components + Client Wrappers de animación)
    ├── 6. Revisión & Simplificación ───→ `code-review-and-quality` + `code-simplification`
    └── 7. Verificación & Git ──────────→ Tests pasando + `git-workflow-and-versioning`
```

### 3. Matriz de Skills por Especialidad
- **UI & Maquetación Anime**: `frontend-ui-engineering`, `frontend-design`, `tailwind-css-patterns`, `accessibility`
- **Testing**: `test-driven-development`, `bun`
- **Next.js & Performance**: `next-best-practices`, `next-cache-components`, `performance-optimization`
- **Control de Versiones & Docs**: `git-workflow-and-versioning`, `documentation-and-adrs`, `seo`

---

## 🌿 Flujo Git y Commits

### Conventional Commits

```bash
# ✅ CORRECTO
git commit -m "feat(hero): implementar sección Hero con animaciones"
git commit -m "fix(i18n): corregir traducción en navbar"
git commit -m "refactor(about): simplificar lógica de stats"

# ❌ PROHIBIDO
git commit -m "fix: bug"
git commit -m "update"
git commit -m "changes"
```

### Ramas
- `main` — producción (protegida)
- `develop` — integración (protegida)
- `feature/*` — nuevas features
- `fix/*` — correcciones

### Flujo de Trabajo
```bash
# 1. Crear feature branch
git checkout develop
git checkout -b feature/001-hero

# 2. Trabajar con commits narrativos
git commit -m "feat(hero): implementar Hero section"

# 3. Merge a develop (PR)
git checkout develop
git merge feature/001-hero

# 4. Borrar rama
git branch -d feature/001-hero
```

---

## 📋 Reglas Específicas del Proyecto

### Accesibilidad (WCAG AA)
- **SIEMPRE** usar `aria-label` en iconos sin texto
- **SIEMPRE** `alt` descriptivo en imágenes
- **SIEMPRE** focus visible en elementos interactivos
- **SIEMPRE** contraste mínimo 4.5:1

### Performance
- Lighthouse score > 90 en todas las métricas
- Imágenes optimizadas con Next.js Image
- Lazy loading en componentes below the fold
- Core Web Vitals en verde

### SEO
- Metadata por página (`title`, `description`, `OG image`)
- `sitemap.xml` generado automáticamente
- `robots.txt` configurado
- Structured data JSON-LD en About

### i18n (`next-intl 4.x`)
- **NUNCA** hardcodear texto visible
- **Traducciones**: En `src/messages/{locale}.json` (`es.json`, `en.json`)
- **Configuración central**:
  - `src/i18n/routing.ts`: Usa `defineRouting({ locales: ['es', 'en'], defaultLocale: 'es' })` y exporta `{ Link, redirect, usePathname, useRouter }` con `createNavigation(routing)`.
  - `src/i18n/request.ts`: Configura el servidor con `getRequestConfig(async ({ requestLocale }) => ...)` importado de `next-intl/server`.
  - `next.config.ts`: Integrado con `import createNextIntlPlugin from 'next-intl/plugin'; const withNextIntl = createNextIntlPlugin(); export default withNextIntl(nextConfig);`
- **Server vs Client Components para traducciones**:
  - En **Server Components** (async): usar `await getTranslations({ locale, namespace })` o `await getTranslations('namespace')` de `next-intl/server`.
  - En **Client Components**: usar `useTranslations('namespace')` de `next-intl`.

```typescript
// ✅ CORRECTO en Server Component
import { getTranslations } from 'next-intl/server'

export default async function Hero() {
  const t = await getTranslations('hero')
  return <h1>{t('name')}</h1>
}

// ✅ CORRECTO en Client Component ('use client')
'use client'
import { useTranslations } from 'next-intl'

export default function LocaleSwitcher() {
  const t = useTranslations('localeSwitcher')
  return <button>{t('label')}</button>
}

// ❌ PROHIBIDO
export default function Hero() {
  return <h1>Samuel Meza</h1> // Texto hardcodeado prohibido
}
```

### Animaciones
- Máximo 500ms de duración
- Respetar `prefers-reduced-motion`
- **NUNCA** animar en bucle infinito (salvo gradientes sutiles)

---

## 🗺️ Secuencia de Fases de Desarrollo

Antes de implementar features visuales, se debe completar la infraestructura base:

- **Fase 0: Cimientos del Sistema (Infraestructura & Tokens)**:
  1. Configuración de `next-intl` (`src/i18n/routing.ts`, `src/i18n/request.ts`, `next.config.ts`, `src/middleware.ts`).
  2. Setup de tokens Anime en `src/app/globals.css` (`@theme inline`, variables CSS y soporte dark mode).
  3. Mover layout y home a `src/app/[locale]/` con soporte de `params: Promise<{ locale: string }>`.
  4. Creación de diccionarios base iniciales `src/messages/es.json` y `src/messages/en.json`.
- **Fase 1: Feature 001 - Layout Base & Navbar** (`Navbar`, `Footer`, `ThemeToggle`, `LocaleSwitcher`).
- **Fase 2: Feature 002 - Hero Section** (Avatar, Títulos, CTA mailto).
- **Fase 3: Feature 003 - About & Stats**.
- **Fase 4: Feature 004 - Skills**.
- **Fase 5: Feature 005 - Projects**.
- **Fase 6: Feature 006 - Contact & Testing E2E final**.

---

## ✅ Checklist de Implementación

Antes de mergear cualquier feature:
- [ ] Tests unitarios escritos y pasando (TDD)
- [ ] Tests E2E si es un flujo crítico
- [ ] Traducciones `es`/`en` completas
- [ ] Responsive validado (mobile, tablet, desktop)
- [ ] Dark/light mode funcional
- [ ] Accesibilidad verificada (`aria-labels`, focus, contraste)
- [ ] Lighthouse score > 90
- [ ] Commit con mensaje convencional

---

## 🚀 Deploy en Vercel

**Configuración:**
- **Subdominio**: `samumeza-portfolio.vercel.app`
- **Build command**: `bun run build`
- **Install command**: `bun install`
- **Framework preset**: `Next.js`
- **Variables de entorno**: Ninguna requerida (proyecto estático + mailto)

---

## 🥚 Easter Eggs (Sutil Anime)

- **Favicon**: Estrella de 4 puntas (Dragon Ball)
- **Console log en dev**:
  ```typescript
  if (process.env.NODE_ENV === 'development') {
    console.log('⚡ Powered by anime spirit 🐉')
  }
  ```
- **Hover effects**: Pequeño brillo dorado en botones (referencia SSJ)

---

**ÚLTIMA ACTUALIZACIÓN**: 2026-09-15  
**PRÓXIMA REVISIÓN**: Al completar cada feature mayor


