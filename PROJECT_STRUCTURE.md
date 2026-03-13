# Estructura del Proyecto - Hatomi
## Next.js 14+ con TypeScript y AWS Amplify Gen 2

**Versión:** 1.0  
**Fecha:** Marzo 11, 2026  
**Stack:** Next.js App Router + TypeScript + Amplify Gen 2 + TailwindCSS

---

## Resumen Ejecutivo

Esta estructura sigue un **enfoque modular por features** (feature-based architecture) en lugar de separar por tipo de archivo (components/, hooks/, utils/). Esto facilita la escalabilidad, el testing y permite que los equipos trabajen en features independientes sin conflictos.

### Principios de Diseño

✅ **Feature-first:** Código organizado por dominio de negocio (animals, events, farms)  
✅ **Colocation:** Componentes, hooks y utils cerca de donde se usan  
✅ **Shared cuando es realmente compartido:** Solo en `/src/shared/` si 3+ features lo usan  
✅ **Server Components por defecto:** Client Components solo cuando sea necesario  
✅ **Type-safe:** TypeScript strict mode, tipos generados desde Amplify schema  

---

## 1. Árbol de Carpetas Completo

```
hatomi-app/
├── .github/
│   └── workflows/
│       ├── ci.yml                    # Tests + linting en PRs
│       └── deploy-preview.yml        # Deploy automático a Amplify
│
├── amplify/
│   ├── auth/
│   │   └── resource.ts               # Cognito config (email + groups)
│   ├── data/
│   │   ├── resource.ts               # GraphQL schema (DynamoDB)
│   │   └── resolvers/                # Custom resolvers (queries avanzadas)
│   │       ├── get-animal-history.ts
│   │       ├── get-farm-stats.ts
│   │       └── calculate-production.ts
│   ├── functions/
│   │   ├── aggregate-production/     # Lambda: agregación nocturna
│   │   │   ├── handler.ts
│   │   │   └── resource.ts
│   │   ├── generate-report/          # Lambda: generar reportes PDF
│   │   │   ├── handler.ts
│   │   │   └── resource.ts
│   │   └── send-alerts/              # Lambda: enviar notificaciones
│   │       ├── handler.ts
│   │       └── resource.ts
│   ├── storage/
│   │   └── resource.ts               # S3 buckets (photos, documents)
│   ├── backend.ts                     # Amplify backend definition
│   └── package.json                   # Backend dependencies
│
├── public/
│   ├── favicon.ico
│   ├── logo.svg
│   └── images/
│       ├── placeholder-animal.png
│       └── empty-states/              # Ilustraciones para estados vacíos
│
├── src/
│   ├── app/                           # Next.js App Router
│   │   ├── (auth)/                    # Route group: páginas públicas
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── register/
│   │   │   │   └── page.tsx
│   │   │   ├── forgot-password/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx             # Layout sin navigation
│   │   │
│   │   ├── (dashboard)/               # Route group: app principal
│   │   │   ├── dashboard/
│   │   │   │   ├── page.tsx           # Dashboard home
│   │   │   │   └── loading.tsx        # Skeleton loading
│   │   │   │
│   │   │   ├── animals/
│   │   │   │   ├── page.tsx           # Lista de animales
│   │   │   │   ├── [id]/
│   │   │   │   │   ├── page.tsx       # Ficha animal
│   │   │   │   │   ├── events/
│   │   │   │   │   │   └── page.tsx   # Historial eventos
│   │   │   │   │   ├── production/
│   │   │   │   │   │   └── page.tsx   # Producción de leche
│   │   │   │   │   └── genealogy/
│   │   │   │   │       └── page.tsx   # Árbol genealógico
│   │   │   │   ├── new/
│   │   │   │   │   └── page.tsx       # Crear animal
│   │   │   │   └── loading.tsx
│   │   │   │
│   │   │   ├── events/
│   │   │   │   ├── page.tsx           # Lista eventos
│   │   │   │   ├── new/
│   │   │   │   │   ├── vaccination/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── weighing/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── service/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   └── page.tsx       # Selector de tipo
│   │   │   │   └── bulk/              # Registro masivo
│   │   │   │       └── page.tsx
│   │   │   │
│   │   │   ├── farms/
│   │   │   │   ├── page.tsx           # Lista fincas
│   │   │   │   ├── [id]/
│   │   │   │   │   ├── page.tsx       # Detalle finca
│   │   │   │   │   ├── pastures/
│   │   │   │   │   │   └── page.tsx   # Vaqueras
│   │   │   │   │   └── animals/
│   │   │   │   │       └── page.tsx   # Animales de la finca
│   │   │   │   └── new/
│   │   │   │       └── page.tsx
│   │   │   │
│   │   │   ├── inventory/
│   │   │   │   ├── page.tsx           # Lista inventario
│   │   │   │   ├── [id]/
│   │   │   │   │   ├── page.tsx       # Detalle item
│   │   │   │   │   └── transactions/
│   │   │   │   │       └── page.tsx   # Historial
│   │   │   │   └── new/
│   │   │   │       └── page.tsx
│   │   │   │
│   │   │   ├── tasks/
│   │   │   │   ├── page.tsx           # Lista tareas
│   │   │   │   ├── [id]/
│   │   │   │   │   └── page.tsx       # Detalle tarea
│   │   │   │   └── new/
│   │   │   │       └── page.tsx
│   │   │   │
│   │   │   ├── alerts/
│   │   │   │   ├── page.tsx           # Lista alertas
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx       # Detalle alerta
│   │   │   │
│   │   │   ├── reports/
│   │   │   │   ├── page.tsx           # Selector de reportes
│   │   │   │   ├── vaccinations/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── production/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── inventory/
│   │   │   │       └── page.tsx
│   │   │   │
│   │   │   ├── settings/
│   │   │   │   ├── page.tsx           # Settings home
│   │   │   │   ├── profile/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── company/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── users/
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   └── [id]/
│   │   │   │   │       └── page.tsx
│   │   │   │   └── billing/
│   │   │   │       └── page.tsx
│   │   │   │
│   │   │   ├── layout.tsx             # Layout con nav + sidebar
│   │   │   └── error.tsx              # Error boundary
│   │   │
│   │   ├── api/                       # API Routes (minimal)
│   │   │   ├── webhooks/
│   │   │   │   └── stripe/
│   │   │   │       └── route.ts
│   │   │   └── export/                # Export a Excel/PDF
│   │   │       └── route.ts
│   │   │
│   │   ├── layout.tsx                 # Root layout (providers)
│   │   ├── page.tsx                   # Redirect a /dashboard
│   │   ├── error.tsx                  # Global error
│   │   ├── not-found.tsx              # 404
│   │   └── global-error.tsx           # Error catastrófico
│   │
│   ├── features/                      # Feature modules (domain logic)
│   │   ├── animals/
│   │   │   ├── components/
│   │   │   │   ├── animal-list.tsx
│   │   │   │   ├── animal-card.tsx
│   │   │   │   ├── animal-detail.tsx
│   │   │   │   ├── animal-form.tsx
│   │   │   │   ├── animal-filters.tsx
│   │   │   │   ├── animal-stats.tsx
│   │   │   │   └── animal-timeline.tsx
│   │   │   ├── hooks/
│   │   │   │   ├── use-animals.ts      # Query animals
│   │   │   │   ├── use-animal.ts       # Query single animal
│   │   │   │   ├── use-create-animal.ts
│   │   │   │   ├── use-update-animal.ts
│   │   │   │   └── use-animal-stats.ts
│   │   │   ├── services/
│   │   │   │   ├── animal.service.ts   # Business logic
│   │   │   │   └── animal-calculator.ts # Cálculos (días abiertos, etc)
│   │   │   ├── types/
│   │   │   │   ├── animal.types.ts
│   │   │   │   └── animal-filters.types.ts
│   │   │   ├── utils/
│   │   │   │   ├── animal-validators.ts
│   │   │   │   └── animal-formatters.ts
│   │   │   └── index.ts                # Public API
│   │   │
│   │   ├── events/
│   │   │   ├── components/
│   │   │   │   ├── event-list.tsx
│   │   │   │   ├── event-card.tsx
│   │   │   │   ├── event-timeline.tsx
│   │   │   │   ├── vaccination-form.tsx
│   │   │   │   ├── weighing-form.tsx
│   │   │   │   ├── service-form.tsx
│   │   │   │   ├── calving-form.tsx
│   │   │   │   └── bulk-event-form.tsx
│   │   │   ├── hooks/
│   │   │   │   ├── use-events.ts
│   │   │   │   ├── use-create-event.ts
│   │   │   │   └── use-event-types.ts
│   │   │   ├── services/
│   │   │   │   ├── event.service.ts
│   │   │   │   └── event-validator.ts
│   │   │   ├── types/
│   │   │   │   ├── event.types.ts
│   │   │   │   └── event-form.types.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── farms/
│   │   │   ├── components/
│   │   │   │   ├── farm-list.tsx
│   │   │   │   ├── farm-card.tsx
│   │   │   │   ├── farm-form.tsx
│   │   │   │   ├── pasture-list.tsx
│   │   │   │   └── pasture-form.tsx
│   │   │   ├── hooks/
│   │   │   │   ├── use-farms.ts
│   │   │   │   ├── use-farm.ts
│   │   │   │   └── use-pastures.ts
│   │   │   ├── services/
│   │   │   │   └── farm.service.ts
│   │   │   ├── types/
│   │   │   │   └── farm.types.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── production/
│   │   │   ├── components/
│   │   │   │   ├── production-chart.tsx
│   │   │   │   ├── lactation-curve.tsx
│   │   │   │   ├── milk-entry-form.tsx
│   │   │   │   └── production-summary.tsx
│   │   │   ├── hooks/
│   │   │   │   ├── use-production.ts
│   │   │   │   └── use-lactation-curve.ts
│   │   │   ├── services/
│   │   │   │   ├── production.service.ts
│   │   │   │   └── production-calculator.ts
│   │   │   ├── types/
│   │   │   │   └── production.types.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── inventory/
│   │   │   ├── components/
│   │   │   │   ├── inventory-list.tsx
│   │   │   │   ├── inventory-card.tsx
│   │   │   │   ├── inventory-form.tsx
│   │   │   │   ├── transaction-list.tsx
│   │   │   │   └── low-stock-alert.tsx
│   │   │   ├── hooks/
│   │   │   │   ├── use-inventory.ts
│   │   │   │   ├── use-inventory-item.ts
│   │   │   │   └── use-transactions.ts
│   │   │   ├── services/
│   │   │   │   └── inventory.service.ts
│   │   │   ├── types/
│   │   │   │   └── inventory.types.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── tasks/
│   │   │   ├── components/
│   │   │   │   ├── task-list.tsx
│   │   │   │   ├── task-card.tsx
│   │   │   │   ├── task-form.tsx
│   │   │   │   └── task-calendar.tsx
│   │   │   ├── hooks/
│   │   │   │   ├── use-tasks.ts
│   │   │   │   └── use-create-task.ts
│   │   │   ├── services/
│   │   │   │   └── task.service.ts
│   │   │   ├── types/
│   │   │   │   └── task.types.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── alerts/
│   │   │   ├── components/
│   │   │   │   ├── alert-list.tsx
│   │   │   │   ├── alert-card.tsx
│   │   │   │   └── alert-badge.tsx
│   │   │   ├── hooks/
│   │   │   │   ├── use-alerts.ts
│   │   │   │   └── use-dismiss-alert.ts
│   │   │   ├── services/
│   │   │   │   └── alert.service.ts
│   │   │   ├── types/
│   │   │   │   └── alert.types.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── reports/
│   │   │   ├── components/
│   │   │   │   ├── report-builder.tsx
│   │   │   │   ├── report-filters.tsx
│   │   │   │   ├── report-preview.tsx
│   │   │   │   └── export-button.tsx
│   │   │   ├── hooks/
│   │   │   │   ├── use-generate-report.ts
│   │   │   │   └── use-export-report.ts
│   │   │   ├── services/
│   │   │   │   └── report.service.ts
│   │   │   ├── types/
│   │   │   │   └── report.types.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   │   ├── login-form.tsx
│   │   │   │   ├── register-form.tsx
│   │   │   │   └── forgot-password-form.tsx
│   │   │   ├── hooks/
│   │   │   │   ├── use-auth.ts
│   │   │   │   ├── use-login.ts
│   │   │   │   ├── use-logout.ts
│   │   │   │   └── use-current-user.ts
│   │   │   ├── services/
│   │   │   │   └── auth.service.ts
│   │   │   ├── types/
│   │   │   │   └── auth.types.ts
│   │   │   └── index.ts
│   │   │
│   │   └── dashboard/
│   │       ├── components/
│   │       │   ├── dashboard-overview.tsx
│   │       │   ├── stats-card.tsx
│   │       │   ├── quick-actions.tsx
│   │       │   ├── recent-events.tsx
│   │       │   └── alerts-widget.tsx
│   │       ├── hooks/
│   │       │   └── use-dashboard-stats.ts
│   │       ├── services/
│   │       │   └── dashboard.service.ts
│   │       ├── types/
│   │       │   └── dashboard.types.ts
│   │       └── index.ts
│   │
│   ├── shared/                        # Código compartido (3+ features)
│   │   ├── components/                # UI components reutilizables
│   │   │   ├── ui/                    # shadcn/ui components
│   │   │   │   ├── button.tsx
│   │   │   │   ├── input.tsx
│   │   │   │   ├── card.tsx
│   │   │   │   ├── badge.tsx
│   │   │   │   ├── dialog.tsx
│   │   │   │   ├── dropdown-menu.tsx
│   │   │   │   ├── select.tsx
│   │   │   │   ├── table.tsx
│   │   │   │   ├── tabs.tsx
│   │   │   │   ├── skeleton.tsx
│   │   │   │   └── toast.tsx
│   │   │   ├── forms/
│   │   │   │   ├── form-field.tsx
│   │   │   │   ├── form-label.tsx
│   │   │   │   ├── form-error.tsx
│   │   │   │   ├── date-picker.tsx
│   │   │   │   ├── file-upload.tsx
│   │   │   │   └── search-input.tsx
│   │   │   ├── layout/
│   │   │   │   ├── navigation.tsx
│   │   │   │   ├── sidebar.tsx
│   │   │   │   ├── header.tsx
│   │   │   │   ├── bottom-nav.tsx     # Mobile navigation
│   │   │   │   └── page-header.tsx
│   │   │   ├── data-display/
│   │   │   │   ├── data-table.tsx     # Generic table con sorting/filtering
│   │   │   │   ├── empty-state.tsx
│   │   │   │   ├── error-state.tsx
│   │   │   │   ├── loading-state.tsx
│   │   │   │   └── pagination.tsx
│   │   │   └── feedback/
│   │   │       ├── confirmation-dialog.tsx
│   │   │       ├── success-toast.tsx
│   │   │       └── error-banner.tsx
│   │   │
│   │   ├── hooks/                     # Hooks genéricos
│   │   │   ├── use-debounce.ts
│   │   │   ├── use-local-storage.ts
│   │   │   ├── use-media-query.ts
│   │   │   ├── use-pagination.ts
│   │   │   ├── use-sorting.ts
│   │   │   ├── use-filters.ts
│   │   │   └── use-optimistic-update.ts
│   │   │
│   │   ├── utils/                     # Utilidades generales
│   │   │   ├── date.utils.ts          # Formateo de fechas
│   │   │   ├── number.utils.ts        # Formateo de números
│   │   │   ├── string.utils.ts        # Manipulación de strings
│   │   │   ├── validation.utils.ts    # Validadores comunes
│   │   │   ├── cn.ts                  # classnames utility
│   │   │   └── error-handler.ts       # Manejo de errores
│   │   │
│   │   ├── constants/
│   │   │   ├── routes.ts              # Rutas de la app
│   │   │   ├── roles.ts               # Roles de usuario
│   │   │   ├── permissions.ts         # Permisos
│   │   │   └── config.ts              # Configuración general
│   │   │
│   │   └── types/                     # Tipos globales
│   │       ├── common.types.ts        # Tipos comunes
│   │       ├── api.types.ts           # Respuestas API
│   │       └── amplify.types.ts       # Tipos de Amplify
│   │
│   ├── lib/                           # Configuración de librerías
│   │   ├── amplify/
│   │   │   ├── client.ts              # Amplify client (frontend)
│   │   │   ├── server.ts              # Amplify server runner
│   │   │   └── auth-utils.ts          # Helpers de auth
│   │   ├── query-client.ts            # React Query config
│   │   ├── axios.ts                   # Axios instance (si se usa)
│   │   └── error-tracking.ts          # Sentry/Datadog setup
│   │
│   ├── providers/                     # React Context Providers
│   │   ├── amplify-provider.tsx
│   │   ├── query-provider.tsx
│   │   ├── theme-provider.tsx
│   │   └── toast-provider.tsx
│   │
│   ├── middleware.ts                  # Next.js middleware (auth)
│   └── amplify_outputs.json           # Generated by Amplify (gitignored)
│
├── tests/
│   ├── e2e/                           # Playwright tests
│   │   ├── auth.spec.ts
│   │   ├── animals.spec.ts
│   │   └── events.spec.ts
│   ├── integration/                   # Feature integration tests
│   │   └── animals.test.ts
│   └── utils/                         # Test utilities
│       ├── mock-data.ts
│       └── test-helpers.ts
│
├── .env.local                         # Variables locales (gitignored)
├── .env.example                       # Ejemplo de variables
├── .eslintrc.json                     # ESLint config
├── .prettierrc                        # Prettier config
├── .gitignore
├── next.config.js                     # Next.js config
├── package.json
├── tsconfig.json                      # TypeScript config
├── tailwind.config.ts                 # TailwindCSS config
├── components.json                    # shadcn/ui config
├── playwright.config.ts               # E2E testing config
└── README.md
```

---

## 2. Organización por Módulos

### Arquitectura Feature-Based

Cada feature en `/src/features/` sigue la estructura:

```
features/<feature-name>/
├── components/       # Componentes específicos del feature
├── hooks/           # Hooks específicos del feature
├── services/        # Lógica de negocio
├── types/           # Tipos TypeScript del feature
├── utils/           # Utilidades específicas
└── index.ts         # Public API (barrel export)
```

### Barrel Exports (index.ts)

**Ejemplo: `/src/features/animals/index.ts`**

```typescript
// Components
export { AnimalList } from './components/animal-list'
export { AnimalCard } from './components/animal-card'
export { AnimalForm } from './components/animal-form'

// Hooks
export { useAnimals } from './hooks/use-animals'
export { useAnimal } from './hooks/use-animal'
export { useCreateAnimal } from './hooks/use-create-animal'

// Services
export { animalService } from './services/animal.service'

// Types
export type * from './types/animal.types'
```

**Uso desde otros módulos:**

```typescript
// ✅ BIEN: Import desde el barrel export
import { AnimalList, useAnimals, type Animal } from '@/features/animals'

// ❌ MAL: Import directo de archivos internos
import { AnimalList } from '@/features/animals/components/animal-list'
```

### Dependencias entre Features

**Regla:** Los features **no deben importar directamente** de otros features.

**✅ Solución 1: Usar `shared/`**

```typescript
// Si un componente se usa en 3+ features, moverlo a shared/
import { DataTable } from '@/shared/components/data-display/data-table'
```

**✅ Solución 2: Composición en Page Level**

```typescript
// app/(dashboard)/dashboard/page.tsx
import { AnimalStats } from '@/features/animals'
import { EventsList } from '@/features/events'
import { AlertsWidget } from '@/features/alerts'

export default function DashboardPage() {
  return (
    <div>
      <AnimalStats />
      <EventsList limit={5} />
      <AlertsWidget />
    </div>
  )
}
```

---

## 3. Ubicación de Componentes UI

### Jerarquía de Componentes

```
src/
├── features/<feature>/components/  # Componentes específicos del dominio
├── shared/components/ui/           # Primitivos de shadcn/ui
├── shared/components/forms/        # Form components genéricos
├── shared/components/layout/       # Layout components (nav, header)
├── shared/components/data-display/ # Tablas, empty states, etc.
└── shared/components/feedback/     # Toasts, dialogs, confirmaciones
```

### Decisión: ¿Dónde va un componente?

**1. ¿Es un primitivo de UI (botón, input, card)?**
→ `/shared/components/ui/`

**2. ¿Lo usa solo 1 feature?**
→ `/features/<feature>/components/`

**3. ¿Lo usan 2 features?**
→ Déjalo en el feature original

**4. ¿Lo usan 3+ features?**
→ Muévelo a `/shared/components/<category>/`

### Ejemplo: Animal Card

```typescript
// /src/features/animals/components/animal-card.tsx

'use client'

import { Card } from '@/shared/components/ui/card'
import { Badge } from '@/shared/components/ui/badge'
import { type Animal } from '../types/animal.types'
import { formatDate } from '@/shared/utils/date.utils'

interface AnimalCardProps {
  animal: Animal
  onClick?: (animal: Animal) => void
}

export function AnimalCard({ animal, onClick }: AnimalCardProps) {
  return (
    <Card onClick={() => onClick?.(animal)}>
      <div className="flex items-center gap-4">
        <img 
          src={animal.photos[0] || '/images/placeholder-animal.png'} 
          alt={animal.name}
          className="w-16 h-16 rounded-lg object-cover"
        />
        <div className="flex-1">
          <h3 className="font-semibold">{animal.identifier}</h3>
          <p className="text-sm text-muted-foreground">{animal.name}</p>
        </div>
        <Badge variant={animal.status === 'active' ? 'success' : 'secondary'}>
          {animal.status}
        </Badge>
      </div>
    </Card>
  )
}
```

---

## 4. Ubicación de Lógica de Negocio

### Services Layer

Los **services** contienen lógica de negocio pura (sin React, sin estado).

**Ejemplo: `/src/features/animals/services/animal.service.ts`**

```typescript
import { generateClient } from 'aws-amplify/data'
import type { Schema } from '@/amplify/data/resource'
import { type Animal, type CreateAnimalInput } from '../types/animal.types'

const client = generateClient<Schema>()

export const animalService = {
  /**
   * Lista animales con filtros
   */
  async list(filters?: {
    companyId: string
    farmId?: string
    status?: string
    search?: string
  }): Promise<Animal[]> {
    const { data, errors } = await client.models.Animal.list({
      filter: {
        companyId: { eq: filters?.companyId },
        ...(filters?.farmId && { currentFarmId: { eq: filters.farmId } }),
        ...(filters?.status && { status: { eq: filters.status } }),
        ...(filters?.search && { 
          or: [
            { identifier: { contains: filters.search } },
            { name: { contains: filters.search } }
          ]
        })
      },
      limit: 50
    })

    if (errors) throw new Error(errors[0].message)
    return data as Animal[]
  },

  /**
   * Obtiene un animal por ID
   */
  async getById(id: string): Promise<Animal | null> {
    const { data, errors } = await client.models.Animal.get({ id })
    
    if (errors) throw new Error(errors[0].message)
    return data as Animal
  },

  /**
   * Crea un nuevo animal
   */
  async create(input: CreateAnimalInput): Promise<Animal> {
    // Validaciones de negocio
    if (input.birthDate > new Date().toISOString()) {
      throw new Error('La fecha de nacimiento no puede ser futura')
    }

    const { data, errors } = await client.models.Animal.create(input)
    
    if (errors) throw new Error(errors[0].message)
    return data as Animal
  },

  /**
   * Actualiza un animal
   */
  async update(id: string, updates: Partial<Animal>): Promise<Animal> {
    const { data, errors } = await client.models.Animal.update({
      id,
      ...updates
    })
    
    if (errors) throw new Error(errors[0].message)
    return data as Animal
  },

  /**
   * Elimina un animal (soft delete)
   */
  async delete(id: string): Promise<void> {
    await this.update(id, { 
      status: 'culled',
      deletedAt: new Date().toISOString()
    })
  }
}
```

### Calculators / Business Logic

**Ejemplo: `/src/features/animals/services/animal-calculator.ts`**

```typescript
import { type Animal } from '../types/animal.types'
import { differenceInDays, parseISO } from 'date-fns'

export const animalCalculator = {
  /**
   * Calcula la edad en días
   */
  calculateAge(animal: Animal): number {
    return differenceInDays(new Date(), parseISO(animal.birthDate))
  },

  /**
   * Calcula los días abiertos (solo hembras)
   */
  calculateDaysOpen(animal: Animal, lastServiceDate?: string): number | null {
    if (animal.sex !== 'female') return null
    if (!lastServiceDate) return null
    
    return differenceInDays(new Date(), parseISO(lastServiceDate))
  },

  /**
   * Calcula si el animal está en tiempo de retiro
   */
  isWithinWithdrawalPeriod(
    withdrawalEndDate: string | null
  ): boolean {
    if (!withdrawalEndDate) return false
    return parseISO(withdrawalEndDate) > new Date()
  },

  /**
   * Calcula el estado reproductivo
   */
  getReproductiveStatus(animal: Animal): 'open' | 'bred' | 'pregnant' | 'dry' {
    if (animal.isPregnant) return 'pregnant'
    if (animal.isDry) return 'dry'
    if (animal.lastServiceDate) return 'bred'
    return 'open'
  }
}
```

---

## 5. Ubicación de Tipos

### Tipos por Feature

Cada feature define sus propios tipos en `/features/<feature>/types/`

**Ejemplo: `/src/features/animals/types/animal.types.ts`**

```typescript
// Base types generados desde Amplify
import type { Schema } from '@/amplify/data/resource'

// Re-export del tipo generado
export type Animal = Schema['Animal']['type']
export type CreateAnimalInput = Schema['Animal']['createType']
export type UpdateAnimalInput = Schema['Animal']['updateType']

// Tipos extendidos para UI
export interface AnimalWithStats extends Animal {
  totalEvents: number
  lastEventDate?: string
  daysOpen?: number
  currentAge: number
}

// Tipos para formularios
export interface AnimalFormData {
  identifier: string
  name?: string
  species: 'bovine' | 'buffalo' | 'goat' | 'equine' | 'other'
  breed?: string
  sex: 'male' | 'female'
  birthDate: string
  currentFarmId: string
  currentPastureId?: string
  photos?: File[]
}

// Tipos para filtros
export interface AnimalFilters {
  search?: string
  farmId?: string
  pastureId?: string
  herdId?: string
  status?: 'active' | 'sold' | 'dead' | 'culled'
  species?: Animal['species']
  sex?: 'male' | 'female'
  minAge?: number
  maxAge?: number
}

// Enums
export const ANIMAL_STATUS = {
  ACTIVE: 'active',
  SOLD: 'sold',
  DEAD: 'dead',
  CULLED: 'culled',
  SLAUGHTERED: 'slaughtered'
} as const

export const ANIMAL_SPECIES = {
  BOVINE: 'bovine',
  BUFFALO: 'buffalo',
  GOAT: 'goat',
  EQUINE: 'equine',
  OTHER: 'other'
} as const
```

### Tipos Globales

**Ubicación:** `/src/shared/types/`

**Ejemplo: `/src/shared/types/common.types.ts`**

```typescript
// Response wrappers
export interface ApiResponse<T> {
  data: T
  error?: string
  meta?: {
    total: number
    page: number
    pageSize: number
  }
}

// Pagination
export interface PaginationParams {
  page: number
  pageSize: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

// Filters
export interface DateRangeFilter {
  startDate?: string
  endDate?: string
}

// User context
export interface CurrentUser {
  id: string
  email: string
  name: string
  companyId: string
  role: 'owner' | 'admin' | 'supervisor' | 'operator'
  permissions: string[]
}

// Generic entity
export interface BaseEntity {
  id: string
  createdAt: string
  updatedAt: string
  companyId: string
}
```

---

## 6. Estrategia de Hooks

### Tipos de Hooks

**1. Data Fetching Hooks** (con React Query)
**2. Mutation Hooks** (create, update, delete)
**3. State Management Hooks** (Zustand)
**4. Utility Hooks** (debounce, media query, etc.)

### Data Fetching Hooks

**Ejemplo: `/src/features/animals/hooks/use-animals.ts`**

```typescript
'use client'

import { useQuery } from '@tanstack/react-query'
import { animalService } from '../services/animal.service'
import { useCurrentCompany } from '@/features/auth'
import { type AnimalFilters } from '../types/animal.types'

export function useAnimals(filters?: AnimalFilters) {
  const { companyId } = useCurrentCompany()

  return useQuery({
    queryKey: ['animals', companyId, filters],
    queryFn: () => animalService.list({ 
      companyId, 
      ...filters 
    }),
    staleTime: 30_000, // 30 segundos
    enabled: !!companyId
  })
}
```

**Uso en componentes:**

```typescript
'use client'

import { useAnimals } from '@/features/animals'

export function AnimalList() {
  const { data: animals, isLoading, error } = useAnimals({
    status: 'active'
  })

  if (isLoading) return <LoadingState />
  if (error) return <ErrorState error={error} />
  if (!animals?.length) return <EmptyState />

  return (
    <div>
      {animals.map(animal => (
        <AnimalCard key={animal.id} animal={animal} />
      ))}
    </div>
  )
}
```

### Mutation Hooks

**Ejemplo: `/src/features/animals/hooks/use-create-animal.ts`**

```typescript
'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { animalService } from '../services/animal.service'
import { useCurrentCompany } from '@/features/auth'
import { toast } from 'sonner'
import { type CreateAnimalInput } from '../types/animal.types'

export function useCreateAnimal() {
  const { companyId } = useCurrentCompany()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateAnimalInput) => 
      animalService.create({ ...input, companyId }),
    
    onSuccess: (newAnimal) => {
      // Invalidar cache
      queryClient.invalidateQueries({ queryKey: ['animals'] })
      
      // Optimistic update (opcional)
      queryClient.setQueryData(
        ['animals', companyId],
        (old: any[]) => [...(old || []), newAnimal]
      )
      
      toast.success('Animal creado exitosamente')
    },
    
    onError: (error) => {
      toast.error(`Error: ${error.message}`)
    }
  })
}
```

**Uso:**

```typescript
'use client'

import { useCreateAnimal } from '@/features/animals'

export function CreateAnimalForm() {
  const createAnimal = useCreateAnimal()

  const handleSubmit = async (data: FormData) => {
    await createAnimal.mutateAsync({
      identifier: data.identifier,
      name: data.name,
      species: 'bovine',
      sex: data.sex,
      birthDate: data.birthDate,
      currentFarmId: data.farmId
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* form fields */}
      <Button 
        type="submit" 
        disabled={createAnimal.isPending}
      >
        {createAnimal.isPending ? 'Creando...' : 'Crear Animal'}
      </Button>
    </form>
  )
}
```

### State Management Hooks (Zustand)

**Para estado global NO relacionado a server data.**

**Ejemplo: `/src/features/animals/hooks/use-animal-filters.ts`**

```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { type AnimalFilters } from '../types/animal.types'

interface AnimalFiltersStore {
  filters: AnimalFilters
  setFilters: (filters: Partial<AnimalFilters>) => void
  clearFilters: () => void
}

export const useAnimalFilters = create<AnimalFiltersStore>()(
  persist(
    (set) => ({
      filters: {},
      
      setFilters: (newFilters) =>
        set((state) => ({
          filters: { ...state.filters, ...newFilters }
        })),
      
      clearFilters: () =>
        set({ filters: {} })
    }),
    {
      name: 'animal-filters' // LocalStorage key
    }
  )
)
```

### Utility Hooks

**Ejemplo: `/src/shared/hooks/use-debounce.ts`**

```typescript
import { useEffect, useState } from 'react'

export function useDebounce<T>(value: T, delay: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(handler)
  }, [value, delay])

  return debouncedValue
}
```

**Uso:**

```typescript
'use client'

import { useState } from 'react'
import { useDebounce } from '@/shared/hooks/use-debounce'
import { useAnimals } from '@/features/animals'

export function AnimalSearch() {
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 300)
  
  const { data: animals } = useAnimals({ 
    search: debouncedSearch 
  })

  return (
    <input 
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Buscar animales..."
    />
  )
}
```

---

## 7. Estrategia de Servicios de Datos

### Arquitectura de Datos

```
Component (UI)
    ↓
Hook (React Query)
    ↓
Service (Business Logic)
    ↓
Amplify Client (GraphQL)
    ↓
AppSync (API)
    ↓
DynamoDB
```

### Configuración de React Query

**Archivo: `/src/lib/query-client.ts`**

```typescript
import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000, // 30 segundos
      gcTime: 5 * 60_000, // 5 minutos (antes era cacheTime)
      retry: 1,
      refetchOnWindowFocus: false,
      refetchOnReconnect: true
    },
    mutations: {
      retry: 0
    }
  }
})
```

### Query Keys Convención

**Patrón:** `[entity, companyId, ...filters]`

```typescript
// Query key examples
queryKey: ['animals']                                  // Todos los animales
queryKey: ['animals', companyId]                       // Animales de la empresa
queryKey: ['animals', companyId, { status: 'active' }] // Con filtros
queryKey: ['animal', animalId]                         // Animal específico
queryKey: ['animal', animalId, 'events']               // Eventos del animal
```

### Cache Invalidation Strategy

```typescript
// Después de crear animal
queryClient.invalidateQueries({ queryKey: ['animals'] })

// Después de actualizar animal
queryClient.invalidateQueries({ queryKey: ['animal', animalId] })
queryClient.invalidateQueries({ queryKey: ['animals'] })

// Después de crear evento
queryClient.invalidateQueries({ queryKey: ['animal', animalId, 'events'] })
queryClient.invalidateQueries({ queryKey: ['events'] })
```

### Prefetching

**En Server Components (Next.js):**

```typescript
// app/(dashboard)/animals/page.tsx

import { 
  HydrationBoundary,
  QueryClient,
  dehydrate
} from '@tanstack/react-query'
import { animalService } from '@/features/animals'
import { AnimalListClient } from './animal-list-client'

export default async function AnimalsPage() {
  const queryClient = new QueryClient()

  // Prefetch en el servidor
  await queryClient.prefetchQuery({
    queryKey: ['animals'],
    queryFn: () => animalService.list({ companyId: 'c123' })
  })

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <AnimalListClient />
    </HydrationBoundary>
  )
}
```

---

## 8. Organización del Backend Amplify

### Estructura de Amplify Gen 2

```
amplify/
├── auth/
│   └── resource.ts          # Configuración de Cognito
├── data/
│   ├── resource.ts          # GraphQL schema
│   └── resolvers/           # Custom resolvers (Lambda)
├── functions/               # Lambda functions standalone
├── storage/
│   └── resource.ts          # S3 buckets
└── backend.ts               # Definición del backend
```

### Auth Resource

**Archivo: `/amplify/auth/resource.ts`**

```typescript
import { defineAuth } from '@aws-amplify/backend'

export const auth = defineAuth({
  loginWith: {
    email: true
  },
  userAttributes: {
    name: {
      mutable: true,
      required: true
    },
    'custom:companyId': {
      mutable: false,
      dataType: 'String'
    },
    'custom:role': {
      mutable: true,
      dataType: 'String'
    }
  },
  groups: ['owners', 'admins', 'supervisors', 'operators']
})
```

### Data Resource (Schema)

**Archivo: `/amplify/data/resource.ts`**

```typescript
import { a, defineData, type ClientSchema } from '@aws-amplify/backend'

const schema = a.schema({
  // ============================================
  // Animal Model
  // ============================================
  Animal: a
    .model({
      // Identificación
      identifier: a.string().required(),
      name: a.string(),
      species: a.enum(['bovine', 'buffalo', 'goat', 'equine', 'other']),
      breed: a.string(),
      sex: a.enum(['male', 'female']).required(),
      
      // Fechas
      birthDate: a.date().required(),
      arrivalDate: a.date(),
      
      // Estado
      status: a.enum(['active', 'sold', 'dead', 'culled', 'slaughtered']),
      
      // Ubicación
      currentFarmId: a.id().required(),
      currentFarm: a.belongsTo('Farm', 'currentFarmId'),
      currentPastureId: a.id(),
      currentPasture: a.belongsTo('Pasture', 'currentPastureId'),
      currentHerdId: a.id(),
      currentHerd: a.belongsTo('Herd', 'currentHerdId'),
      
      // Reproductivo
      isPregnant: a.boolean(),
      pregnancyDate: a.date(),
      expectedCalvingDate: a.date(),
      lastServiceDate: a.date(),
      daysOpen: a.integer(),
      
      // Producción
      isDry: a.boolean(),
      currentWeight: a.float(),
      currentBodyCondition: a.float(),
      
      // Media
      photos: a.string().array(),
      
      // Relaciones
      events: a.hasMany('Event', 'animalId'),
      
      // Multi-tenancy
      companyId: a.id().required(),
      company: a.belongsTo('Company', 'companyId')
    })
    .authorization(allow => [
      allow.ownerDefinedIn('companyId'),
      allow.authenticated().to(['read'])
    ])
    .secondaryIndexes(index => [
      index('companyId').sortKeys(['status', 'identifier']).queryField('listAnimalsByCompany'),
      index('currentFarmId').sortKeys(['status']).queryField('listAnimalsByFarm'),
      index('identifier').queryField('getAnimalByIdentifier')
    ]),

  // ============================================
  // Farm Model
  // ============================================
  Farm: a
    .model({
      name: a.string().required(),
      code: a.string(),
      address: a.string(),
      location: a.customType({
        latitude: a.float(),
        longitude: a.float()
      }),
      totalArea: a.float(),
      
      // Relaciones
      pastures: a.hasMany('Pasture', 'farmId'),
      animals: a.hasMany('Animal', 'currentFarmId'),
      
      // Multi-tenancy
      companyId: a.id().required(),
      company: a.belongsTo('Company', 'companyId')
    })
    .authorization(allow => [
      allow.ownerDefinedIn('companyId')
    ]),

  // ============================================
  // Event Model
  // ============================================
  Event: a
    .model({
      eventType: a.enum([
        'sanitary',
        'reproductive',
        'production',
        'movement',
        'disposal',
        'weighing'
      ]).required(),
      subType: a.string().required(),
      date: a.datetime().required(),
      
      // Relaciones
      animalId: a.id().required(),
      animal: a.belongsTo('Animal', 'animalId'),
      farmId: a.id().required(),
      
      // Data específica del evento (JSON)
      details: a.json(),
      
      // Metadata
      registeredById: a.id().required(),
      notes: a.string(),
      
      // Multi-tenancy
      companyId: a.id().required(),
      company: a.belongsTo('Company', 'companyId')
    })
    .authorization(allow => [
      allow.ownerDefinedIn('companyId')
    ])
    .secondaryIndexes(index => [
      index('animalId').sortKeys(['date']).queryField('listEventsByAnimal'),
      index('companyId').sortKeys(['eventType', 'date']).queryField('listEventsByCompany'),
      index('farmId').sortKeys(['date']).queryField('listEventsByFarm')
    ]),

  // ============================================
  // Company Model
  // ============================================
  Company: a
    .model({
      name: a.string().required(),
      slug: a.string().required(),
      logoUrl: a.url(),
      email: a.email(),
      phone: a.phone(),
      plan: a.enum(['free', 'standard', 'premium']),
      isActive: a.boolean(),
      
      // Relaciones
      farms: a.hasMany('Farm', 'companyId'),
      animals: a.hasMany('Animal', 'companyId'),
      users: a.hasMany('CompanyUser', 'companyId')
    })
    .authorization(allow => [
      allow.owner(),
      allow.authenticated().to(['read'])
    ]),

  // ============================================
  // CompanyUser (many-to-many)
  // ============================================
  CompanyUser: a
    .model({
      userId: a.id().required(),
      companyId: a.id().required(),
      company: a.belongsTo('Company', 'companyId'),
      role: a.enum(['owner', 'admin', 'supervisor', 'operator']).required(),
      isActive: a.boolean()
    })
    .authorization(allow => [
      allow.ownerDefinedIn('companyId')
    ]),

  // Continuar con otros modelos...
})

export type Schema = ClientSchema<typeof schema>

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'userPool'
  }
})
```

### Custom Resolvers

**Archivo: `/amplify/data/resolvers/get-animal-history.ts`**

```typescript
import { DynamoDBClient } from '@aws-sdk/client-dynamodb'
import { DynamoDBDocumentClient, QueryCommand } from '@aws-sdk/lib-dynamodb'

const dynamodb = DynamoDBDocumentClient.from(new DynamoDBClient({}))

export async function handler(event: any) {
  const { animalId } = event.arguments
  const { companyId } = event.identity.claims['custom:companyId']

  // Query historial completo del animal
  const response = await dynamodb.send(new QueryCommand({
    TableName: process.env.TABLE_NAME,
    KeyConditionExpression: 'PK = :pk AND begins_with(SK, :sk)',
    ExpressionAttributeValues: {
      ':pk': `ANIMAL#${animalId}`,
      ':sk': 'EVENT#'
    },
    ScanIndexForward: false,
    Limit: 100
  }))

  // Validar que el animal pertenece a la empresa
  if (response.Items?.[0]?.companyId !== companyId) {
    throw new Error('Unauthorized')
  }

  return {
    animalId,
    events: response.Items,
    totalEvents: response.Count
  }
}
```

### Lambda Functions Standalone

**Archivo: `/amplify/functions/aggregate-production/resource.ts`**

```typescript
import { defineFunction } from '@aws-amplify/backend'

export const aggregateProduction = defineFunction({
  name: 'aggregate-production',
  entry: './handler.ts',
  timeoutSeconds: 300,
  memoryMB: 512,
  schedule: 'cron(0 2 * * ? *)', // Daily at 2 AM UTC
  environment: {
    TABLE_NAME: 'HatomiData'
  }
})
```

**Archivo: `/amplify/functions/aggregate-production/handler.ts`**

```typescript
import { DynamoDBClient } from '@aws-sdk/client-dynamodb'
import { DynamoDBDocumentClient, ScanCommand, PutCommand } from '@aws-sdk/lib-dynamodb'

const dynamodb = DynamoDBDocumentClient.from(new DynamoDBClient({}))

export async function handler() {
  console.log('Starting production aggregation...')

  // 1. Obtener todos los eventos de producción del último día
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const dateKey = yesterday.toISOString().split('T')[0]

  // 2. Agrupar por companyId y farmId
  const aggregates = new Map<string, number>()

  // Scan con filter (en producción usar GSI)
  const response = await dynamodb.send(new ScanCommand({
    TableName: process.env.TABLE_NAME,
    FilterExpression: 'begins_with(SK, :sk)',
    ExpressionAttributeValues: {
      ':sk': `EVENT#production#${dateKey}`
    }
  }))

  for (const item of response.Items || []) {
    const key = `${item.companyId}#${item.farmId}`
    const currentTotal = aggregates.get(key) || 0
    aggregates.set(key, currentTotal + item.data.milkVolume)
  }

  // 3. Guardar agregados
  for (const [key, total] of aggregates) {
    const [companyId, farmId] = key.split('#')
    
    await dynamodb.send(new PutCommand({
      TableName: process.env.TABLE_NAME,
      Item: {
        PK: 'AGGREGATE#production',
        SK: `COMPANY#${companyId}#FARM#${farmId}#DATE#${dateKey}`,
        entityType: 'Aggregate',
        companyId,
        farmId,
        date: dateKey,
        totalMilk: total,
        createdAt: new Date().toISOString(),
        ttl: Math.floor(Date.now() / 1000) + (90 * 24 * 60 * 60) // 90 días
      }
    }))
  }

  console.log(`Aggregated production for ${aggregates.size} farms`)
  return { success: true, count: aggregates.size }
}
```

### Backend Definition

**Archivo: `/amplify/backend.ts`**

```typescript
import { defineBackend } from '@aws-amplify/backend'
import { auth } from './auth/resource'
import { data } from './data/resource'
import { storage } from './storage/resource'
import { aggregateProduction } from './functions/aggregate-production/resource'

export const backend = defineBackend({
  auth,
  data,
  storage,
  aggregateProduction
})
```

---

## 9. Convenciones de Nombres

### Archivos y Carpetas

```
kebab-case:     animal-list.tsx, use-animals.ts, animal.service.ts
PascalCase:     AnimalList (componentes), Animal (tipos)
camelCase:      animalService, useAnimals (exports)
```

### Componentes

```typescript
// ✅ BIEN
export function AnimalCard() { ... }          // Named export, PascalCase
export default function AnimalsPage() { ... } // Default export para pages

// ❌ MAL
export const animalCard = () => { ... }       // camelCase
export default () => { ... }                  // Anonymous
```

### Hooks

```typescript
// ✅ BIEN
export function useAnimals() { ... }          // Siempre empezar con 'use'
export function useCreateAnimal() { ... }     // Verbos: use + Verb + Noun

// ❌ MAL
export function getAnimals() { ... }          // No es un hook
export function animalsHook() { ... }         // 'Hook' al final
```

### Services

```typescript
// ✅ BIEN
export const animalService = { ... }          // camelCase con 'Service'
export const animalCalculator = { ... }       // camelCase con sufijo descriptivo

// ❌ MAL
export const AnimalService = { ... }          // PascalCase solo para clases
export const animals = { ... }                // Ambiguo
```

### Tipos e Interfaces

```typescript
// ✅ BIEN
export interface Animal { ... }              // PascalCase para interfaces
export type CreateAnimalInput = { ... }      // PascalCase para types
export enum AnimalStatus { ... }             // PascalCase para enums

// Props interfaces
export interface AnimalCardProps { ... }     // Component + 'Props'

// ❌ MAL
export interface IAnimal { ... }             // No usar prefijo 'I'
export type animal = { ... }                 // camelCase
```

### Constantes

```typescript
// ✅ BIEN
export const API_ENDPOINT = '...'            // UPPER_SNAKE_CASE
export const MAX_UPLOAD_SIZE = 5_000_000     // Números con separador

export const ANIMAL_STATUS = {               // Object con valores
  ACTIVE: 'active',
  SOLD: 'sold'
} as const

// ❌ MAL
export const apiEndpoint = '...'             // camelCase para constantes
export const AnimalStatus = { ... }          // Sin 'as const'
```

### Variables y Funciones

```typescript
// ✅ BIEN
const animalList = animals.filter(...)       // camelCase
const isActive = status === 'active'         // Boolean prefixes: is, has, can
const hasEvents = events.length > 0

function calculateAge(birthDate: string) { ... }  // Verbos

// ❌ MAL
const AnimalList = ...                       // PascalCase reservado para tipos/componentes
const active = ...                           // No es claro que es boolean
function age(birthDate: string) { ... }      // Sustantivo, debería ser verbo
```

### Eventos y Callbacks

```typescript
// ✅ BIEN
onClick={handleClick}                        // handle + EventName
onSubmit={handleSubmit}
onChange={handleChange}

function handleClick() { ... }
function handleSubmit() { ... }

// ❌ MAL
onClick={click}                              // Sin contexto
onClick={clickHandler}                       // 'Handler' al final
```

---

## 10. Recomendaciones de Escalabilidad

### 1. Code Splitting y Lazy Loading

```typescript
// En App Router, automático por carpetas
// Pero para componentes pesados:

import dynamic from 'next/dynamic'

const AnimalGenealogyTree = dynamic(
  () => import('@/features/animals/components/animal-genealogy-tree'),
  {
    loading: () => <Skeleton className="h-96" />,
    ssr: false // Si depende de browser APIs
  }
)
```

### 2. Pagination desde el Inicio

```typescript
// ✅ BIEN: Pagination built-in
export function useAnimals(page: number = 1, pageSize: number = 50) {
  return useQuery({
    queryKey: ['animals', page, pageSize],
    queryFn: () => animalService.list({ page, pageSize })
  })
}

// ❌ MAL: Cargar todos los animales
export function useAnimals() {
  return useQuery({
    queryKey: ['animals'],
    queryFn: () => animalService.listAll() // 10,000 animales en RAM
  })
}
```

### 3. Optimistic Updates

```typescript
export function useUpdateAnimal() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: animalService.update,
    
    onMutate: async (updates) => {
      // Cancelar queries en progreso
      await queryClient.cancelQueries({ queryKey: ['animals'] })
      
      // Snapshot del estado anterior
      const previousAnimals = queryClient.getQueryData(['animals'])
      
      // Actualización optimista
      queryClient.setQueryData(['animals'], (old: Animal[]) =>
        old.map(a => a.id === updates.id ? { ...a, ...updates } : a)
      )
      
      return { previousAnimals }
    },
    
    onError: (err, updates, context) => {
      // Rollback en caso de error
      queryClient.setQueryData(['animals'], context.previousAnimals)
    },
    
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['animals'] })
    }
  })
}
```

### 4. Virtual Scrolling para Listas Largas

```typescript
import { useVirtualizer } from '@tanstack/react-virtual'

export function AnimalListVirtualized({ animals }: { animals: Animal[] }) {
  const parentRef = useRef<HTMLDivElement>(null)

  const virtualizer = useVirtualizer({
    count: animals.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 80, // Altura estimada de cada item
    overscan: 5
  })

  return (
    <div ref={parentRef} className="h-screen overflow-auto">
      <div
        style={{
          height: `${virtualizer.getTotalSize()}px`,
          position: 'relative'
        }}
      >
        {virtualizer.getVirtualItems().map(virtualRow => (
          <div
            key={virtualRow.key}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: `${virtualRow.size}px`,
              transform: `translateY(${virtualRow.start}px)`
            }}
          >
            <AnimalCard animal={animals[virtualRow.index]} />
          </div>
        ))}
      </div>
    </div>
  )
}
```

### 5. Server Components por Defecto

```typescript
// ✅ BIEN: Server Component (default)
// app/(dashboard)/animals/page.tsx
export default async function AnimalsPage() {
  // Fetch directo en el servidor
  const animals = await animalService.list({ companyId: 'c123' })

  return (
    <div>
      <AnimalListClient animals={animals} />
    </div>
  )
}

// Client Component solo para interactividad
// animal-list-client.tsx
'use client'

export function AnimalListClient({ animals }: { animals: Animal[] }) {
  const [selected, setSelected] = useState<Animal | null>(null)
  
  return (
    <div>
      {animals.map(animal => (
        <AnimalCard 
          key={animal.id}
          animal={animal}
          onClick={setSelected}
        />
      ))}
    </div>
  )
}
```

### 6. Barrel Exports Selectivos

```typescript
// ❌ MAL: Barrel export que importa todo
// features/animals/index.ts
export * from './components'  // Importa TODOS los componentes

// ✅ BIEN: Barrel export selectivo
export { AnimalList } from './components/animal-list'
export { AnimalCard } from './components/animal-card'
export { AnimalForm } from './components/animal-form'
// Solo exporta lo que realmente se usa externamente
```

### 7. Infinite Queries para Scroll Infinito

```typescript
export function useInfiniteAnimals(filters?: AnimalFilters) {
  return useInfiniteQuery({
    queryKey: ['animals', 'infinite', filters],
    queryFn: ({ pageParam = 0 }) => 
      animalService.list({ ...filters, page: pageParam }),
    getNextPageParam: (lastPage, pages) => 
      lastPage.hasMore ? pages.length : undefined,
    initialPageParam: 0
  })
}

// Uso
const { data, fetchNextPage, hasNextPage } = useInfiniteAnimals()

const animals = data?.pages.flatMap(page => page.items) ?? []
```

### 8. Feature Flags

```typescript
// shared/constants/features.ts
export const FEATURES = {
  MILK_PRODUCTION: process.env.NEXT_PUBLIC_FEATURE_MILK === 'true',
  AI_PREDICTIONS: process.env.NEXT_PUBLIC_FEATURE_AI === 'true',
  GENEALOGY: process.env.NEXT_PUBLIC_FEATURE_GENEALOGY === 'true'
} as const

// Uso
if (FEATURES.MILK_PRODUCTION) {
  // Mostrar módulo de producción
}
```

### 9. Monitoring y Error Tracking

```typescript
// lib/error-tracking.ts
import * as Sentry from '@sentry/nextjs'

export function initErrorTracking() {
  if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
    Sentry.init({
      dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
      environment: process.env.NODE_ENV,
      tracesSampleRate: 0.1
    })
  }
}

// Uso en services
try {
  const animals = await animalService.list()
  return animals
} catch (error) {
  Sentry.captureException(error, {
    tags: { service: 'animal', method: 'list' }
  })
  throw error
}
```

### 10. Bundle Analysis

```bash
# package.json
{
  "scripts": {
    "analyze": "ANALYZE=true next build"
  }
}
```

```javascript
// next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true'
})

module.exports = withBundleAnalyzer({
  // ... next config
})
```

---

## Comandos Útiles

```bash
# Instalación inicial
npm create next-app@latest hatomi-app -- --typescript --tailwind --app --src-dir
cd hatomi-app
npm install aws-amplify @aws-amplify/backend
npm install @tanstack/react-query zustand sonner
npm install -D @aws-amplify/backend-cli

# Amplify setup
npx ampx sandbox

# shadcn/ui components
npx shadcn-ui@latest init
npx shadcn-ui@latest add button card input badge dialog

# Development
npm run dev

# Build
npm run build

# Testing
npm run test
npm run test:e2e

# Linting
npm run lint
npm run lint:fix
```

---

## Checklist de Implementación

- [ ] Crear estructura de carpetas
- [ ] Setup Next.js con TypeScript
- [ ] Configurar Amplify Gen 2 (auth, data, storage)
- [ ] Instalar shadcn/ui y configurar tema
- [ ] Crear types compartidos desde schema
- [ ] Implementar auth feature (login, register)
- [ ] Crear layouts (dashboard, auth)
- [ ] Implementar animals feature (list, detail, create)
- [ ] Implementar events feature (registro de eventos)
- [ ] Configurar React Query con prefetching
- [ ] Implementar dashboard con métricas
- [ ] Setup CI/CD con GitHub Actions
- [ ] Configurar monitoring (Sentry)
- [ ] Testing (unit + e2e)
- [ ] Deploy a Amplify Hosting

---

¿Quieres que ahora:
1. **Genere el proyecto completo con todos los archivos base**?
2. **Implemente un feature completo** (ej: Animals con CRUD)?
3. **Cree el schema de Amplify Data completo**?
4. **Configure el Design System** (Tailwind + shadcn/ui)?
5. Algo más específico?