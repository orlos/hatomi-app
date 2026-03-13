# Arquitectura Técnica - Hatomi
## Plataforma Ganadera Mobile-First

**Versión:** 1.0  
**Fecha:** Marzo 11, 2026  
**Stack:** Next.js + AWS Amplify Gen 2 + DynamoDB + Cognito

---

## Resumen Ejecutivo

Hatomi usa una arquitectura **serverless moderna** con Next.js en el frontend y AWS Amplify Gen 2 como backend-as-a-service, permitiendo desarrollo rápido con escalabilidad automática y costos optimizados para un MVP.

### Principios Arquitectónicos

1. **Serverless-first:** Sin servidores que mantener, escala automática
2. **Single-table design:** DynamoDB optimizado para bajo costo y alta performance
3. **API-first:** Backend desacoplado listo para soportar web y futuras apps móviles
4. **Type-safe:** TypeScript end-to-end con validaciones compartidas
5. **Git-based deployment:** CI/CD automático con GitHub
6. **Mobile-optimized:** Edge caching agresivo, bundles pequeños, lazy loading

---

## 1. Arquitectura Frontend

### Stack Frontend

```
Next.js 14+ (App Router)
├── Framework: React 18+ con Server Components
├── Lenguaje: TypeScript (strict mode)
├── Styling: TailwindCSS + shadcn/ui
├── Estado Global: Zustand
├── Data Fetching: React Query (TanStack Query)
├── Forms: React Hook Form + Zod
├── Auth Client: AWS Amplify Auth
└── Data Client: AWS Amplify Data (GraphQL)
```

### Estructura del Proyecto

```
hatomi-app/
├── amplify/                    # Amplify Gen 2 backend config
│   ├── auth/
│   │   └── resource.ts        # Cognito setup
│   ├── data/
│   │   └── resource.ts        # GraphQL schema + DynamoDB
│   ├── storage/
│   │   └── resource.ts        # S3 buckets
│   ├── functions/             # Lambda functions
│   │   ├── post-confirmation/ # Cognito triggers
│   │   ├── calculate-metrics/
│   │   └── generate-report/
│   └── backend.ts             # Main backend definition
│
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── (auth)/           # Auth routes (login, register)
│   │   ├── (dashboard)/      # Protected routes
│   │   │   ├── layout.tsx    # Shared layout + nav
│   │   │   ├── page.tsx      # Dashboard home
│   │   │   ├── animals/
│   │   │   ├── events/
│   │   │   ├── farms/
│   │   │   └── reports/
│   │   ├── api/              # API routes (if needed)
│   │   └── layout.tsx        # Root layout
│   │
│   ├── components/
│   │   ├── ui/               # shadcn/ui components
│   │   ├── forms/            # Reusable form components
│   │   ├── layouts/          # Layout components
│   │   └── features/         # Feature-specific components
│   │
│   ├── lib/
│   │   ├── amplify/          # Amplify client setup
│   │   │   ├── client.ts     # Amplify configure
│   │   │   └── server.ts     # Server-side Amplify
│   │   ├── auth.ts           # Auth utilities
│   │   ├── queries.ts        # GraphQL queries
│   │   └── utils.ts          # Shared utilities
│   │
│   ├── hooks/                # Custom React hooks
│   │   ├── use-animals.ts
│   │   ├── use-auth.ts
│   │   └── use-events.ts
│   │
│   ├── stores/               # Zustand stores
│   │   ├── auth-store.ts
│   │   └── ui-store.ts
│   │
│   ├── types/                # TypeScript types
│   │   ├── api.ts           # API types (auto-generated)
│   │   ├── models.ts        # Domain models
│   │   └── index.ts
│   │
│   └── validations/          # Zod schemas
│       ├── animal.ts
│       ├── event.ts
│       └── farm.ts
│
├── public/                   # Static assets
├── amplify_outputs.json     # Auto-generated Amplify config
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

### Patrón de Componentes

**Server Components por Defecto**
- Usar Server Components para layouts, páginas que cargan datos
- Beneficio: Menos JavaScript al cliente, mejor SEO, data fetching directo

**Client Components Estratégicos**
- Solo cuando se necesita interactividad (formularios, estado, hooks)
- Marcar con `"use client"` al inicio del archivo

```tsx
// app/(dashboard)/animals/page.tsx (Server Component)
import { AnimalsList } from '@/components/features/animals-list'
import { getAnimals } from '@/lib/queries'

export default async function AnimalsPage() {
  const animals = await getAnimals() // Server-side fetch
  
  return (
    <div>
      <h1>Animales</h1>
      <AnimalsList initialData={animals} /> {/* Client Component */}
    </div>
  )
}
```

### Data Fetching Strategy

**React Query para Client-Side**
```tsx
// hooks/use-animals.ts
"use client"
import { useQuery } from '@tanstack/react-query'
import { client } from '@/lib/amplify/client'

export function useAnimals(companyId: string) {
  return useQuery({
    queryKey: ['animals', companyId],
    queryFn: async () => {
      const { data } = await client.models.Animal.list({
        filter: { companyId: { eq: companyId } }
      })
      return data
    },
    staleTime: 30000, // 30s
    cacheTime: 300000  // 5min
  })
}
```

**Direct Fetch para Server Components**
```tsx
// Server Component - direct database access
import { generateServerClientUsingCookies } from '@aws-amplify/adapter-nextjs/data'
import { cookies } from 'next/headers'

const client = generateServerClientUsingCookies({ cookies })

const { data: animals } = await client.models.Animal.list()
```

### Routing Strategy

**App Router con Route Groups**

```
app/
├── (auth)/              # Public routes - no layout compartido pesado
│   ├── login/
│   └── register/
│
├── (dashboard)/         # Protected routes - layout con sidebar
│   ├── layout.tsx       # Auth guard + sidebar
│   ├── page.tsx         # Dashboard home
│   ├── animals/
│   │   ├── page.tsx
│   │   ├── [id]/
│   │   │   └── page.tsx
│   │   └── new/
│   │       └── page.tsx
│   ├── events/
│   └── farms/
│
└── api/                 # API routes (mínimo, usar Amplify Data)
    └── webhooks/
```

### Mobile-First Performance

**1. Code Splitting Agresivo**
```tsx
// Lazy load componentes pesados
const ReportGenerator = dynamic(
  () => import('@/components/reports/generator'),
  { loading: () => <Skeleton /> }
)
```

**2. Image Optimization**
```tsx
import Image from 'next/image'

<Image
  src={animal.photoUrl}
  alt={animal.identifier}
  width={400}
  height={300}
  placeholder="blur"
  loading="lazy"
/>
```

**3. Font Optimization**
```tsx
// app/layout.tsx
import { Inter } from 'next/font/google'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
})
```

**4. Bundle Size Monitoring**
```json
// next.config.js
module.exports = {
  experimental: {
    optimizePackageImports: ['@aws-amplify/ui-react', 'recharts']
  }
}
```

---

## 2. Arquitectura Backend

### AWS Amplify Gen 2 Overview

Amplify Gen 2 usa **IaC (Infrastructure as Code)** con TypeScript, permitiendo definir el backend completo en código versionado.

```typescript
// amplify/backend.ts
import { defineBackend } from '@aws-amplify/backend'
import { auth } from './auth/resource'
import { data } from './data/resource'
import { storage } from './storage/resource'

export const backend = defineBackend({
  auth,
  data,
  storage
})
```

### GraphQL API (Amplify Data)

Amplify Data genera automáticamente:
- GraphQL schema
- DynamoDB tables
- Resolvers (AppSync)
- TypeScript types
- CRUD operations

**Definición del Schema**

```typescript
// amplify/data/resource.ts
import { type ClientSchema, a, defineData } from '@aws-amplify/backend'

const schema = a.schema({
  // ============= COMPANY =============
  Company: a
    .model({
      name: a.string().required(),
      slug: a.string().required(),
      logoUrl: a.string(),
      plan: a.enum(['free', 'basic', 'premium']),
      isActive: a.boolean().default(true),
      
      // Relations
      farms: a.hasMany('Farm', 'companyId'),
      users: a.hasMany('CompanyUser', 'companyId'),
    })
    .authorization(allow => [
      allow.owner(),
      allow.groupsDefinedIn('groups')
    ]),

  // ============= FARM =============
  Farm: a
    .model({
      companyId: a.id().required(),
      name: a.string().required(),
      location: a.string(),
      area: a.float(), // hectares
      
      // Relations
      company: a.belongsTo('Company', 'companyId'),
      pastures: a.hasMany('Pasture', 'farmId'),
      animals: a.hasMany('Animal', 'farmId'),
    })
    .authorization(allow => [
      allow.ownerDefinedIn('companyId'),
      allow.groupsDefinedIn('groups')
    ]),

  // ============= PASTURE (Vaquera) =============
  Pasture: a
    .model({
      farmId: a.id().required(),
      name: a.string().required(),
      capacity: a.integer(),
      currentAnimals: a.integer().default(0),
      
      // Relations
      farm: a.belongsTo('Farm', 'farmId'),
      animals: a.hasMany('Animal', 'pastureId'),
    })
    .authorization(allow => [
      allow.ownerDefinedIn('farmId'),
      allow.groupsDefinedIn('groups')
    ]),

  // ============= HERD (Rebaño) =============
  Herd: a
    .model({
      companyId: a.id().required(),
      name: a.string().required(),
      type: a.enum(['breeding', 'dairy', 'beef', 'mixed']),
      
      // Relations
      animals: a.hasMany('Animal', 'herdId'),
    })
    .authorization(allow => [
      allow.ownerDefinedIn('companyId'),
      allow.groupsDefinedIn('groups')
    ]),

  // ============= ANIMAL =============
  Animal: a
    .model({
      companyId: a.id().required(),
      farmId: a.id().required(),
      pastureId: a.id(),
      herdId: a.id(),
      
      // Identification
      identifier: a.string().required(), // Arete, collar, etc
      name: a.string(),
      species: a.enum(['bovine', 'buffalo', 'goat', 'equine', 'other']).default('bovine'),
      breed: a.string(),
      
      // Basic Info
      sex: a.enum(['male', 'female']).required(),
      birthDate: a.date().required(),
      birthWeight: a.float(),
      
      // Genealogy
      motherId: a.id(),
      fatherId: a.id(),
      
      // Current Status
      status: a.enum(['active', 'sold', 'dead', 'culled', 'slaughtered']).default('active'),
      currentWeight: a.float(),
      photoUrl: a.string(),
      
      // Metadata
      notes: a.string(),
      
      // Relations
      farm: a.belongsTo('Farm', 'farmId'),
      pasture: a.belongsTo('Pasture', 'pastureId'),
      herd: a.belongsTo('Herd', 'herdId'),
      mother: a.belongsTo('Animal', 'motherId'),
      father: a.belongsTo('Animal', 'fatherId'),
      events: a.hasMany('Event', 'animalId'),
      movements: a.hasMany('Movement', 'animalId'),
    })
    .authorization(allow => [
      allow.ownerDefinedIn('companyId'),
      allow.groupsDefinedIn('groups')
    ]),

  // ============= EVENT =============
  Event: a
    .model({
      companyId: a.id().required(),
      animalId: a.id().required(),
      
      // Event Type & Category
      type: a.enum([
        // Sanitary
        'vaccination', 'deworming', 'treatment', 'mineral',
        // Reproductive
        'service', 'pregnancy_check', 'birth', 'drying',
        // Productive
        'milk_production', 'weighing',
        // Other
        'movement', 'sale', 'death', 'other'
      ]).required(),
      
      date: a.datetime().required(),
      
      // Event Details (JSON for flexibility)
      details: a.json(), // { product, dose, veterinarian, etc }
      notes: a.string(),
      
      // User who registered
      registeredBy: a.string().required(), // User ID
      
      // Relations
      animal: a.belongsTo('Animal', 'animalId'),
    })
    .authorization(allow => [
      allow.ownerDefinedIn('companyId'),
      allow.groupsDefinedIn('groups')
    ]),

  // ============= MOVEMENT =============
  Movement: a
    .model({
      companyId: a.id().required(),
      animalId: a.id().required(),
      
      fromFarmId: a.id(),
      toFarmId: a.id(),
      fromPastureId: a.id(),
      toPastureId: a.id(),
      
      date: a.datetime().required(),
      reason: a.string(),
      registeredBy: a.string().required(),
      
      // Relations
      animal: a.belongsTo('Animal', 'animalId'),
    })
    .authorization(allow => [
      allow.ownerDefinedIn('companyId'),
      allow.groupsDefinedIn('groups')
    ]),

  // ============= COMPANY USER (Join Table) =============
  CompanyUser: a
    .model({
      companyId: a.id().required(),
      userId: a.string().required(), // Cognito User ID
      role: a.enum(['owner', 'admin', 'supervisor', 'operator', 'readonly']).required(),
      email: a.email().required(),
      name: a.string(),
      isActive: a.boolean().default(true),
      
      // Relations
      company: a.belongsTo('Company', 'companyId'),
    })
    .authorization(allow => [
      allow.ownerDefinedIn('companyId'),
      allow.groupsDefinedIn('groups')
    ])
})

export type Schema = ClientSchema<typeof schema>

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
  },
})
```

### Por Qué GraphQL + AppSync (No REST APIs Directas)

**Ventajas para Hatomi:**

1. **Generación automática de types:** TypeScript end-to-end sin escribir tipos manualmente
2. **Subscriptions en tiempo real:** Notificaciones push de eventos nuevos sin polling
3. **Batching automático:** Múltiples queries en un solo request
4. **Autenticación integrada:** Cognito User Pools out-of-the-box
5. **Multi-tenancy nativo:** Authorization con `allow.ownerDefinedIn('companyId')`
6. **Offline-ready:** Amplify DataStore (Fase 2) usa AppSync para sincronización

---

## 3. Autenticación (AWS Cognito)

### Configuración de Cognito User Pool

```typescript
// amplify/auth/resource.ts
import { defineAuth } from '@aws-amplify/backend'

export const auth = defineAuth({
  loginWith: {
    email: {
      verificationEmailStyle: 'CODE',
      verificationEmailSubject: 'Verifica tu email - Hatomi',
      userInvitation: {
        emailSubject: 'Te invitaron a Hatomi',
        emailBody: (user) => 
          `Hola, te invitaron a unirte a Hatomi. 
          Tu usuario temporal es: ${user.username}
          Contraseña temporal: {####}`
      }
    }
  },
  
  userAttributes: {
    email: {
      required: true,
      mutable: true
    },
    name: {
      required: true,
      mutable: true
    },
    'custom:companyId': { // Custom attribute para multi-tenancy
      dataType: 'String',
      mutable: true
    },
    'custom:role': {
      dataType: 'String',
      mutable: true
    }
  },
  
  accountRecovery: 'EMAIL_ONLY',
  
  // Triggers para lógica post-signup
  triggers: {
    postConfirmation: './functions/post-confirmation/handler.ts'
  }
})
```

### Flujo de Autenticación

**1. Sign Up (Registro de Nueva Empresa)**

```
Usuario completa form en /register
    ↓
Cognito crea user con status UNCONFIRMED
    ↓
Email con código de verificación
    ↓
Usuario confirma código
    ↓
Trigger: postConfirmation Lambda
    ├─ Crea registro Company en DynamoDB
    ├─ Crea registro CompanyUser (role: owner)
    ├─ Agrega user a Cognito Group "company-{companyId}-owner"
    └─ Actualiza custom:companyId attribute
    ↓
Usuario redirigido a onboarding
```

**2. Sign In (Login)**

```typescript
// components/auth/login-form.tsx
"use client"
import { signIn } from 'aws-amplify/auth'

async function handleLogin(email: string, password: string) {
  try {
    const { isSignedIn, nextStep } = await signIn({ 
      username: email, 
      password 
    })
    
    if (isSignedIn) {
      // Fetch user attributes y metadata
      const user = await fetchAuthSession()
      router.push('/dashboard')
    }
  } catch (error) {
    // Handle errors
  }
}
```

**3. Token Flow**

```
Sign In success
    ↓
Cognito retorna:
    ├─ idToken (claims: email, name, custom:companyId, custom:role)
    ├─ accessToken (usado por AppSync)
    └─ refreshToken (auto-refresh cada 1hr)
    ↓
Amplify client guarda tokens en:
    ├─ Web: localStorage (encrypted)
    └─ Mobile: Secure Enclave/Keychain
    ↓
Cada request GraphQL incluye accessToken en header
    ↓
AppSync valida token y aplica authorization rules
```

---

## 4. Autorización (Multi-Level)

### Niveles de Autorización

Hatomi usa **3 capas de autorización**:

1. **Cognito User Groups** (scope: empresa + role)
2. **Amplify Data Authorization Rules** (schema-level)
3. **Application Logic** (custom validations en Lambda)

### 1. Cognito Groups (Runtime)

Cada usuario pertenece a grupos dinámicos:

```
Format: company-{companyId}-{role}

Examples:
- company-123abc-owner
- company-123abc-admin
- company-456def-supervisor
```

**Creación de Groups en Post-Confirmation:**

```typescript
// amplify/functions/post-confirmation/handler.ts
import { CognitoIdentityProviderClient, AdminAddUserToGroupCommand } from '@aws-sdk/client-cognito-identity-provider'

export const handler = async (event: any) => {
  const { userName, request } = event
  const companyId = request.userAttributes['custom:companyId']
  const role = request.userAttributes['custom:role'] || 'owner'
  
  const client = new CognitoIdentityProviderClient()
  
  const groupName = `company-${companyId}-${role}`
  
  // Agregar user al group
  await client.send(new AdminAddUserToGroupCommand({
    UserPoolId: event.userPoolId,
    Username: userName,
    GroupName: groupName
  }))
  
  return event
}
```

### 2. Schema-Level Authorization

```typescript
// Authorization patterns en schema
Animal: a
  .model({
    companyId: a.id().required(),
    // ... fields
  })
  .authorization(allow => [
    // Usuarios del mismo company
    allow.ownerDefinedIn('companyId'),
    
    // O usuarios en grupos específicos del company
    allow.groupsDefinedIn('groups').to(['read', 'create', 'update'])
  ])
```

**Reglas por Rol:**

```typescript
// Farm model con reglas granulares
Farm: a
  .model({ /* fields */ })
  .authorization(allow => [
    // Owner y Admin: full access
    allow.groups(['owner', 'admin']),
    
    // Supervisor: peut read et update
    allow.groups(['supervisor']).to(['read', 'update']),
    
    // Operator: solo read
    allow.groups(['operator']).to(['read']),
  ])
```

### 3. Custom Authorization en Lambda

Para lógica compleja (ej: "usuarios solo pueden ver animales de sus fincas asignadas"):

```typescript
// amplify/functions/get-animals-by-user/handler.ts
export const handler = async (event: any) => {
  const { userId, companyId, role } = event.identity
  
  // Logic custom
  if (role === 'supervisor') {
    // Fetch solo fincas asignadas a este supervisor
    const assignedFarms = await getAssignedFarms(userId)
    return filterAnimalsByFarms(assignedFarms)
  }
  
  // Owner/Admin ven todo
  return getAllAnimals(companyId)
}
```

### Matriz de Permisos (MVP)

| Recurso | Owner | Admin | Supervisor | Operator | ReadOnly |
|---------|-------|-------|------------|----------|----------|
| Company Settings | ✅ Update | ❌ | ❌ | ❌ | 🔍 Read |
| Users | ✅ Manage | ✅ Invite | ❌ | ❌ | 🔍 Read |
| Farms | ✅ Full | ✅ Full | 🔍 Read | 🔍 Read | 🔍 Read |
| Animals | ✅ Full | ✅ Full | ✅ Full | ✅ Create/Update | 🔍 Read |
| Events | ✅ Full | ✅ Full | ✅ Full | ✅ Create | 🔍 Read |
| Reports | ✅ Full | ✅ Full | 🔍 Read | ❌ | 🔍 Read |

---

## 5. Multi-Tenancy (Multi-Empresa)

### Estrategia: Pool-Based Multi-Tenancy

Todas las empresas comparten:
- Mismo User Pool de Cognito
- Mismo DynamoDB table (single-table design)
- Misma AppSync API

**Aislamiento mediante:**
- `companyId` en cada registro
- Cognito Groups por empresa
- Authorization rules a nivel de schema

### Flujo de Multi-Tenancy

**Signup de Nueva Empresa:**

```
1. User se registra con email → Cognito user creado
2. Post-confirmation trigger:
   ├─ Genera companyId único (nanoid)
   ├─ Crea registro Company
   ├─ Asigna custom:companyId al user
   ├─ Crea group "company-{id}-owner"
   └─ Agrega user al group
3. User accede solo a datos de su company
```

**Invitación de Usuario a Empresa Existente:**

```
1. Owner/Admin invita user con email + role
2. Lambda crea Cognito user con:
   ├─ custom:companyId → empresa del invitador
   ├─ custom:role → role asignado
   └─ Estado: FORCE_CHANGE_PASSWORD
3. Email con link de invitación
4. User completa registro y cambio password
5. Post-confirmation: agregado al group apropiado
```

### Queries Multi-Tenant

**Automático con Authorization:**

```typescript
// Frontend query
const { data: animals } = await client.models.Animal.list()

// AppSync resolver auto-filtra por companyId del user:
// WHERE companyId = {user.companyId}
```

**Manual para queries complejas:**

```typescript
const { data: animals } = await client.models.Animal.list({
  filter: {
    companyId: { eq: user.companyId },
    status: { eq: 'active' },
    birthDate: { gt: '2024-01-01' }
  }
})
```

### Prevención de Cross-Tenant Access

**En Schema:**
```typescript
.authorization(allow => [
  allow.ownerDefinedIn('companyId') // ← Previene acceso cross-tenant
])
```

**En Frontend (defense in depth):**
```typescript
// lib/auth.ts
export function useCurrentCompany() {
  const { user } = useAuth()
  return user?.['custom:companyId']
}

// Siempre validar companyId en queries
const companyId = useCurrentCompany()
if (!companyId) throw new Error('No company access')
```

---

## 6. Estrategia de Datos (DynamoDB)

### Por Qué Single-Table Design

**Ventajas:**
- ✅ Queries más rápidas (un solo table lookup)
- ✅ Transacciones atómicas entre entidades relacionadas
- ✅ Menor costo (menos RCU/WCU)
- ✅ Escalabilidad ilimitada

**Desventajas:**
- ❌ Más complejo de diseñar inicialmente
- ❌ Requiere definir access patterns por adelantado

### Modelo de Datos Simplificado (Amplify maneja esto)

Con **Amplify Data**, el single-table design es **automático**. No necesitamos diseñarlo manualmente, pero entender la estructura ayuda:

**DynamoDB Table Structure (auto-generado):**

```
Table: AmplifyDataTable
├── PK (Partition Key): String
├── SK (Sort Key): String
├── GSI1PK (Global Secondary Index 1)
├── GSI1SK
├── GSI2PK (Global Secondary Index 2)
└── GSI2SK
```

**Ejemplo de registros:**

| PK | SK | Type | companyId | name | identifier |
|----|----|----|-----------|------|------------|
| COMPANY#123 | METADATA | Company | 123 | Hacienda El Roble | - |
| COMPANY#123 | FARM#f1 | Farm | 123 | Finca Norte | - |
| COMPANY#123 | ANIMAL#a1 | Animal | 123 | - | ARG-001 |
| COMPANY#123 | ANIMAL#a2 | Animal | 123 | - | ARG-002 |
| ANIMAL#a1 | EVENT#e1 | Event | 123 | - | - |
| ANIMAL#a1 | EVENT#e2 | Event | 123 | - | - |

### Access Patterns Principales (MVP)

| Access Pattern | Index | Query |
|----------------|-------|-------|
| Get all animals por company | PK | `PK = COMPANY#123 AND begins_with(SK, 'ANIMAL#')` |
| Get animal por ID | PK+SK | `PK = ANIMAL#a1 AND SK = METADATA` |
| Get events de un animal | PK | `PK = ANIMAL#a1 AND begins_with(SK, 'EVENT#')` |
| Get farms por company | PK | `PK = COMPANY#123 AND begins_with(SK, 'FARM#')` |
| Search animal por identifier | GSI1 | `GSI1PK = IDENTIFIER#ARG-001` |
| Get animals por pasture | GSI2 | `GSI2PK = PASTURE#p1` |

### Paginación y Límites

```typescript
// Con Amplify Data, paginación built-in
const { data: animals, nextToken } = await client.models.Animal.list({
  filter: { companyId: { eq: '123' } },
  limit: 50
})

// Load more
if (nextToken) {
  const { data: moreAnimals } = await client.models.Animal.list({
    filter: { companyId: { eq: '123' } },
    limit: 50,
    nextToken
  })
}
```

### Optimización de Costos

**Free Tier:**
- 25 GB storage
- 25 RCU (reads)
- 25 WCU (writes)

**Estimación para MVP:**
- 10 empresas x 200 animales = 2,000 animales
- 100 eventos/día = ~50 KB/día
- Storage: <100 MB (muy dentro del free tier)

**Estrategias de reducción:**
1. **Caché agresivo:** React Query con `staleTime: 30s`
2. **Batch operations:** Escribir múltiples eventos en una transacción
3. **Lazy loading:** No cargar toda la lista de animales, paginar por 50
4. **ProjectionExpression:** Solo fetch campos necesarios

```typescript
// Fetch solo campos necesarios (reduce RCU)
const { data } = await client.models.Animal.list({
  selectionSet: ['id', 'identifier', 'name', 'status']
})
```

---

## 7. Cuándo Usar Lambda Functions

### Casos de Uso para Lambda en Hatomi

**✅ SÍ usar Lambda cuando:**

1. **Lógica compleja que no cabe en resolvers GraphQL**
   - Cálculos de métricas agregadas (ej: días abiertos promedio de toda la finca)
   - Algoritmos complejos (ej: programación automática de vacunaciones)

2. **Operaciones asíncronas/background jobs**
   - Generación de reportes PDF (puede tomar >5 segundos)
   - Envío de notificaciones push a grupos de usuarios
   - Procesamiento batch (ej: calcular pesos estimados de todos los animales)

3. **Integraciones con servicios externos**
   - Envío de emails con SES
   - Notificaciones SMS con SNS
   - Webhooks a sistemas de terceros

4. **Triggers de Cognito**
   - Post-confirmation: setup inicial de empresa
   - Pre-sign-up: validaciones custom

5. **Scheduled tasks (EventBridge)**
   - Alertas diarias de tareas pendientes
   - Cálculo nocturno de métricas

**❌ NO usar Lambda para:**

1. **CRUD simple** → Usar Amplify Data (AppSync resolvers)
2. **Queries básicas** → AppSync ya tiene transformers optimizados
3. **Validaciones simples** → Hacerlo en frontend con Zod

### Ejemplos de Lambda Functions

**1. Generación de Reportes**

```typescript
// amplify/functions/generate-report/handler.ts
import { DynamoDBClient } from '@aws-sdk/client-dynamodb'
import { DynamoDBDocumentClient, QueryCommand } from '@aws-sdk/lib-dynamodb'
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3'
import PDFDocument from 'pdfkit'

export const handler = async (event: any) => {
  const { companyId, reportType, filters } = JSON.parse(event.body)
  
  // 1. Query data from DynamoDB
  const animals = await queryAnimals(companyId, filters)
  
  // 2. Generate PDF
  const pdfBuffer = await generatePDF(animals, reportType)
  
  // 3. Upload to S3
  const key = `reports/${companyId}/${Date.now()}.pdf`
  await s3.send(new PutObjectCommand({
    Bucket: process.env.REPORTS_BUCKET,
    Key: key,
    Body: pdfBuffer,
    ContentType: 'application/pdf'
  }))
  
  // 4. Return presigned URL
  const url = await getSignedUrl(key, 3600) // 1hr expiry
  
  return {
    statusCode: 200,
    body: JSON.stringify({ url })
  }
}
```

**2. Cálculo de Métricas Dashboard**

```typescript
// amplify/functions/calculate-metrics/handler.ts
export const handler = async (event: any) => {
  const { companyId } = event.arguments
  
  // Queries paralelas
  const [
    totalAnimals,
    activeAnimals,
    eventsThisMonth,
    avgDaysOpen
  ] = await Promise.all([
    queryTotalAnimals(companyId),
    queryActiveAnimals(companyId),
    queryEventsThisMonth(companyId),
    calculateAvgDaysOpen(companyId)
  ])
  
  return {
    totalAnimals,
    activeAnimals,
    eventsThisMonth,
    avgDaysOpen,
    timestamp: new Date().toISOString()
  }
}
```

**3. Scheduled Alerts (EventBridge)**

```typescript
// amplify/functions/daily-alerts/handler.ts
// Triggered daily at 6 AM

export const handler = async () => {
  // 1. Find animals with pending vaccinations
  const pendingVaccinations = await queryPendingVaccinations()
  
  // 2. Find cows with >90 days open
  const highDaysOpen = await queryCowsHighDaysOpen()
  
  // 3. Group by company and admin users
  const alertsByCompany = groupAlertsByCompany([
    ...pendingVaccinations,
    ...highDaysOpen
  ])
  
  // 4. Send notifications
  await Promise.all(
    alertsByCompany.map(({ companyId, admins, alerts }) =>
      sendNotifications(admins, alerts)
    )
  )
  
  return { processed: alertsByCompany.length }
}
```

### Lambda Configuration Best Practices

```typescript
// amplify/functions/generate-report/resource.ts
import { defineFunction } from '@aws-amplify/backend'

export const generateReport = defineFunction({
  name: 'generate-report',
  entry: './handler.ts',
  runtime: 'nodejs20.x',
  timeout: 60, // 1 min (reportes pueden ser pesados)
  memoryMB: 1024, // 1GB para procesamiento PDF
  environment: {
    REPORTS_BUCKET: process.env.REPORTS_BUCKET_NAME
  }
})
```

**Cost Optimization:**
- Usar arquitectura ARM (Graviton2) → 20% más barato
- Ajustar memory según uso real
- Evitar cold starts con provisioned concurrency solo en producción

---

## 8. Almacenamiento de Archivos (S3)

### Configuración de S3 con Amplify Storage

```typescript
// amplify/storage/resource.ts
import { defineStorage } from '@aws-amplify/backend'

export const storage = defineStorage({
  name: 'hatomiStorage',
  access: (allow) => [
    {
      // Photos de animales
      pathPrefix: 'animals/*',
      access: allow.authenticated.to(['read', 'write', 'delete'])
      // Auto-scope por companyId
    },
    {
      // Reportes generados
      pathPrefix: 'reports/*',
      access: allow.authenticated.to(['read'])
    },
    {
      // Company logos
      pathPrefix: 'companies/*',
      access: allow.authenticated.to(['read', 'write'])
    }
  ]
})
```

### Estructura de Buckets

```
s3://hatomi-storage-prod/
├── animals/
│   ├── {companyId}/
│   │   ├── {animalId}/
│   │   │   ├── profile.jpg
│   │   │   ├── 2024-03-01-weighing.jpg
│   │   │   └── 2024-03-15-treatment.jpg
│
├── reports/
│   ├── {companyId}/
│   │   ├── sanitary-2024-03.pdf
│   │   └── reproductive-2024-Q1.pdf
│
└── companies/
    ├── {companyId}/
    │   └── logo.png
```

### Upload de Fotos (Frontend)

```typescript
// components/animals/photo-upload.tsx
"use client"
import { uploadData } from 'aws-amplify/storage'

async function handlePhotoUpload(file: File, animalId: string, companyId: string) {
  try {
    // Validaciones
    if (file.size > 5 * 1024 * 1024) throw new Error('Máximo 5MB')
    if (!file.type.startsWith('image/')) throw new Error('Solo imágenes')
    
    // Comprimir imagen (opcional, usar sharp o browser-image-compression)
    const compressed = await compressImage(file, { maxWidth: 1200, quality: 0.8 })
    
    // Upload a S3
    const key = `animals/${companyId}/${animalId}/${Date.now()}.jpg`
    
    const result = await uploadData({
      key,
      data: compressed,
      options: {
        contentType: 'image/jpeg',
        progressCallback: (progress) => {
          console.log(`Uploaded: ${progress.loaded}/${progress.total}`)
        }
      }
    }).result
    
    // Guardar URL en DynamoDB
    await client.models.Animal.update({
      id: animalId,
      photoUrl: key
    })
    
    return result.key
  } catch (error) {
    console.error('Upload failed:', error)
  }
}
```

### Lectura de Fotos (Server Component)

```typescript
// app/(dashboard)/animals/[id]/page.tsx
import { getUrl } from 'aws-amplify/storage/server'
import { cookies } from 'next/headers'

export default async function AnimalPage({ params }: { params: { id: string } }) {
  const animal = await getAnimal(params.id)
  
  // Generate presigned URL for photo
  let photoUrl = null
  if (animal.photoUrl) {
    const result = await getUrl({
      key: animal.photoUrl,
      options: {
        expiresIn: 3600 // 1 hour
      }
    })
    photoUrl = result.url.toString()
  }
  
  return (
    <div>
      {photoUrl && <img src={photoUrl} alt={animal.identifier} />}
    </div>
  )
}
```

### Optimizaciones

**1. CDN con CloudFront**
- Amplify auto-crea CloudFront distribution
- Fotos cacheadas en edge locations
- Latencia reducida globalmente

**2. Image Optimization Lambda@Edge**
```typescript
// Auto-resize images on-the-fly
// Request: /animals/123/photo.jpg?w=400&h=300
// Lambda resizes y cachea
```

**3. Lazy Loading**
```tsx
<Image
  src={photoUrl}
  alt={animal.identifier}
  width={400}
  height={300}
  loading="lazy" // ← No carga hasta scroll
  placeholder="blur"
/>
```

**4. Lifecycle Policies**
```typescript
// Auto-delete old reports after 90 days
{
  "Rules": [{
    "Id": "DeleteOldReports",
    "Prefix": "reports/",
    "Status": "Enabled",
    "Expiration": { "Days": 90 }
  }]
}
```

---

## 9. Estrategia de Despliegue

### CI/CD con GitHub + Amplify Hosting

**Flow Completo:**

```
Developer push a GitHub
    ↓
GitHub webhook → Amplify
    ↓
Amplify Build:
    ├─ 1. Install dependencies (npm ci)
    ├─ 2. Deploy backend (amplify/backend.ts)
    │     ├─ Cognito User Pool
    │     ├─ AppSync API
    │     ├─ DynamoDB tables
    │     ├─ Lambda functions
    │     └─ S3 buckets
    ├─ 3. Generate amplify_outputs.json
    ├─ 4. Build frontend (next build)
    │     ├─ Static pages pre-rendered
    │     └─ Server Components compiled
    └─ 5. Deploy to hosting
    ↓
Live en: https://main.d1234abcd.amplifyapp.com
```

### Amplify Build Spec

```yaml
# amplify.yml
version: 1
backend:
  phases:
    build:
      commands:
        - npm ci
        - npx ampx generate outputs --branch $AWS_BRANCH --app-id $AWS_APP_ID

frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
      - .next/cache/**/*
```

### Branching Strategy

**Branches → Environments:**

| Branch | Environment | URL | Auto-Deploy |
|--------|-------------|-----|-------------|
| `main` | Production | `hatomi.app` | ✅ |
| `develop` | Staging | `dev.hatomi.app` | ✅ |
| `feature/*` | Preview | `feature-xyz.d123.amplifyapp.com` | ✅ |

**Preview Deployments:**
- Cada PR genera un preview environment temporal
- Ideal para testing antes de merge
- Auto-deleted después de merge

### Environment Variables

```typescript
// .env.local (local dev)
NEXT_PUBLIC_API_ENDPOINT=http://localhost:3000/api
NEXT_PUBLIC_ENV=development

// Amplify Console (production)
NEXT_PUBLIC_API_ENDPOINT=https://api.hatomi.app
NEXT_PUBLIC_ENV=production
SENTRY_DSN=https://...
```

**Secrets Management:**
- Use AWS Secrets Manager para API keys externas
- No hardcodear nunca credenciales

### Custom Domain

```typescript
// Configuración en Amplify Console
Domain: hatomi.app
├─ Production: hatomi.app → main branch
├─ Staging: dev.hatomi.app → develop branch
└─ SSL: Auto-provisioned (AWS Certificate Manager)
```

### Rollback Strategy

**Opción 1: Git Revert**
```bash
git revert HEAD
git push origin main
# Amplify auto-deploys versión anterior
```

**Opción 2: Amplify Console**
- Ver historial de deployments
- Click "Redeploy" en versión anterior
- Rollback en <2 minutos

### Monitoring Post-Deploy

```typescript
// Healthcheck automático
export async function GET() {
  const dbHealthy = await checkDynamoDB()
  const authHealthy = await checkCognito()
  
  if (!dbHealthy || !authHealthy) {
    return Response.json({ status: 'unhealthy' }, { status: 503 })
  }
  
  return Response.json({ status: 'healthy' })
}
```

---

## 10. Soporte Futuro para App Móvil

### Arquitectura API-First

El backend actual (Amplify Gen 2) **ya está listo** para soportar apps móviles nativas sin cambios:

**Shared Backend:**
```
                    ┌─────────────────┐
                    │  AWS Amplify    │
                    │  Backend Gen 2  │
                    └────────┬────────┘
                             │
            ┌────────────────┼────────────────┐
            │                │                │
            ↓                ↓                ↓
    ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
    │   Next.js    │  │  iOS Swift   │  │Android Kotlin│
    │     Web      │  │     App      │  │     App      │
    └──────────────┘  └──────────────┘  └──────────────┘
```

### Amplify Libraries por Platform

**Web (actual):**
```typescript
npm install aws-amplify @aws-amplify/adapter-nextjs
```

**iOS (futuro):**
```swift
// Amplify Swift
import Amplify
import AWSCognitoAuthPlugin
import AWSAPIPlugin

Amplify.configure(with: .amplifyOutputs)
```

**Android (futuro):**
```kotlin
// Amplify Android
implementation("com.amplifyframework:aws-auth-cognito:2.14.0")
implementation("com.amplifyframework:aws-api:2.14.0")

Amplify.configure(applicationContext)
```

### API Compartida

**GraphQL Schema** es el mismo para todas las plataformas:

```graphql
# Mismo query en Web, iOS, Android
query GetAnimal($id: ID!) {
  getAnimal(id: $id) {
    id
    identifier
    name
    sex
    birthDate
    status
    photoUrl
    events {
      items {
        type
        date
        details
      }
    }
  }
}
```

### Autenticación Cross-Platform

**Web:**
```typescript
import { signIn } from 'aws-amplify/auth'
await signIn({ username, password })
```

**iOS:**
```swift
import Amplify

try await Amplify.Auth.signIn(username: username, password: password)
```

**Android:**
```kotlin
Amplify.Auth.signIn(username, password)
```

**Tokens compartidos:**
- Mismo Cognito User Pool
- Misma autorización AppSync
- Cross-device sync automático

### Offline Support (DataStore)

Para **Fase 3**, cuando tengamos apps nativas:

```typescript
// Habilitar DataStore (sync automático)
import { DataStore } from 'aws-amplify/datastore'

// En mobile, data persiste localmente incluso offline
const animals = await DataStore.query(Animal, a => 
  a.companyId.eq(companyId)
)

// Cuando hay conexión, auto-sync con DynamoDB
DataStore.start()
```

### Push Notifications (Futuro)

**Con Amazon Pinpoint:**

```typescript
// Backend: send push
import { PinpointClient, SendMessagesCommand } from '@aws-sdk/client-pinpoint'

await pinpoint.send(new SendMessagesCommand({
  ApplicationId: appId,
  MessageRequest: {
    Addresses: {
      [deviceToken]: { ChannelType: 'APNS' } // iOS
    },
    MessageConfiguration: {
      APNSMessage: {
        Title: 'Alerta: Vacunación pendiente',
        Body: '10 animales requieren vacuna antiaftosa hoy'
      }
    }
  }
}))
```

### BFF Pattern (Optional)

Si apps móviles necesitan queries específicos optimizados:

```
Mobile Apps
    ↓
AWS AppSync (GraphQL)
    ↓
Lambda Resolver (BFF)
    ├─ Aggregate data from multiple sources
    ├─ Transform data specifically for mobile
    └─ Reduce payload size
    ↓
DynamoDB
```

---

## Diagrama de Arquitectura Completa

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND LAYER                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ┌─────────────────┐          ┌─────────────────┐            │
│   │   Next.js Web   │          │  Future: iOS/   │            │
│   │   (App Router)  │          │  Android Apps   │            │
│   │                 │          │                 │            │
│   │  - React 18+    │          │  - Swift/Kotlin │            │
│   │  - TypeScript   │          │  - Amplify Libs │            │
│   │  - TailwindCSS  │          │                 │            │
│   └────────┬────────┘          └────────┬────────┘            │
│            │                            │                      │
│            └────────────┬───────────────┘                      │
│                         │                                      │
└─────────────────────────┼──────────────────────────────────────┘
                          │
                          │ HTTPS (Authentication required)
                          │
┌─────────────────────────┼──────────────────────────────────────┐
│                         ↓                                       │
│                  AWS AMPLIFY GEN 2                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ┌──────────────────────────────────────────────────────┐    │
│   │              AWS COGNITO USER POOL                   │    │
│   │  - Authentication (email/password)                   │    │
│   │  - User Groups (company-{id}-{role})                │    │
│   │  - Custom Attributes (companyId, role)              │    │
│   │  - Triggers (post-confirmation)                      │    │
│   └────────────────────────┬─────────────────────────────┘    │
│                            │                                   │
│                            │ JWT Tokens                        │
│                            │                                   │
│   ┌────────────────────────┼──────────────────────────────┐   │
│   │               AWS APPSYNC (GraphQL API)              │   │
│   │                                                       │   │
│   │  - Auto-generated from schema                        │   │
│   │  - Authorization with Cognito User Pools            │   │
│   │  - Subscriptions (real-time)                        │   │
│   │  - Batching & Caching                               │   │
│   │                                                       │   │
│   │  Resolvers:                                          │   │
│   │  ├─ Direct (DynamoDB queries)                       │   │
│   │  └─ Lambda (complex logic)                          │   │
│   └────────┬──────────────────────────┬──────────────────┘   │
│            │                          │                       │
│            │                          │                       │
│   ┌────────▼────────────┐    ┌────────▼─────────────┐        │
│   │   AWS DYNAMODB      │    │   AWS LAMBDA         │        │
│   │                     │    │                      │        │
│   │  - Single Table     │    │  Functions:          │        │
│   │  - GSIs for queries │    │  - post-confirmation │        │
│   │  - Auto-scaling     │    │  - generate-report   │        │
│   │  - Point-in-time    │    │  - calculate-metrics │        │
│   │    recovery         │    │  - daily-alerts      │        │
│   └─────────────────────┘    └──────────────────────┘        │
│                                                                │
│   ┌──────────────────────────────────────────────────────┐   │
│   │                    AWS S3                            │   │
│   │  - Animal photos                                     │   │
│   │  - Company logos                                     │   │
│   │  - Generated reports (PDF)                           │   │
│   │  - Lifecycle policies                                │   │
│   └──────────────────────────────────────────────────────┘   │
│                                                                │
└─────────────────────────────────────────────────────────────────┘
                          │
                          │ CI/CD Pipeline
                          │
┌─────────────────────────┼──────────────────────────────────────┐
│                         ↓                                       │
│                      GITHUB                                     │
├─────────────────────────────────────────────────────────────────┤
│  - Source code versioning                                       │
│  - Branch strategy (main, develop, feature/*)                  │
│  - Webhook to Amplify on push                                  │
│                                                                 │
│         Triggers auto-deploy to:                               │
│         ├─ main → Production (hatomi.app)                      │
│         ├─ develop → Staging (dev.hatomi.app)                  │
│         └─ feature/* → Preview environments                    │
└─────────────────────────────────────────────────────────────────┘
```

---

## Flujos de Datos Principales

### Flujo 1: Usuario Registra Nuevo Animal

```
1. User abre form en Next.js (/animals/new)
2. User completa form + captura foto
3. Client validation con Zod schema
4. Photo upload a S3 vía Amplify Storage
   └─ S3 retorna key: "animals/{companyId}/{animalId}/{timestamp}.jpg"
5. GraphQL mutation: createAnimal
   ├─ Headers: Authorization: Bearer {accessToken}
   └─ Body: { companyId, farmId, identifier, sex, birthDate, photoUrl }
6. AppSync valida JWT token con Cognito
7. AppSync aplica authorization rule (check companyId ownership)
8. AppSync escribe a DynamoDB
9. DynamoDB retorna record creado
10. AppSync retorna data al cliente
11. React Query invalida caché y refetch lista
12. UI actualizada con nuevo animal
```

### Flujo 2: Dashboard Carga Métricas

```
1. User abre /dashboard
2. Server Component ejecuta query en server-side
3. Query: getCompanyMetrics(companyId)
   ├─ Option A: AppSync direct resolver (queries simples)
   └─ Option B: Lambda function (cálculos complejos)
4. Lambda (si aplica):
   ├─ Query DynamoDB para múltiples datasets
   ├─ Calculate metrics (avg, sum, count)
   └─ Return aggregated data
5. Server Component renderiza con data
6. HTML pre-renderizado enviado al cliente
7. Client hydration (interactivity)
8. React Query poll para updates cada 30s
```

### Flujo 3: Real-time Event Notification

```
1. Supervisor registra evento (vacunación) desde celular
2. GraphQL mutation: createEvent
3. AppSync escribe a DynamoDB
4. AppSync dispara subscription a todos los clientes conectados
   └─ Filter: { companyId, animalId }
5. Admin que está viendo perfil del animal recibe update en real-time
6. UI muestra toast: "Nuevo evento registrado"
7. Event list auto-actualizada sin reload
```

---

## Seguridad

### Checklist de Seguridad MVP

- [x] **Authentication:** Cognito User Pools con email verification
- [x] **Authorization:** Schema-level rules + Cognito Groups
- [x] **Data Encryption:**
  - At Rest: DynamoDB encryption habilitado por defecto
  - In Transit: HTTPS obligatorio (AppSync + S3)
- [x] **Multi-tenancy Isolation:** companyId en cada query + authorization
- [x] **Secrets Management:** AWS Secrets Manager (no env vars en código)
- [x] **Rate Limiting:** AppSync tiene throttling por defecto (1000 req/s)
- [x] **CORS:** Configurado solo para dominios permitidos
- [x] **Input Validation:** Zod schemas en frontend + AppSync validators
- [x] **Audit Trail:** CloudWatch logs de todas las operaciones

### Futuras Mejoras (Fase 2+)

- [ ] **MFA:** Multi-factor authentication para roles críticos
- [ ] **IP Whitelisting:** Restricción de acceso por IP para empresas enterprise
- [ ] **WAF:** AWS WAF para protección DDoS avanzada
- [ ] **Penetration Testing:** Auditoría de seguridad externa
- [ ] **Compliance:** GDPR compliance (para expansión internacional)

---

## Monitoreo y Observabilidad

### CloudWatch Dashboards

**Métricas clave a monitorear:**

```typescript
// Backend metrics
- AppSync: Request count, Latency, Errors (4xx, 5xx)
- DynamoDB: Read/Write capacity usage, Throttles
- Lambda: Invocations, Duration, Errors, Cold starts
- Cognito: Sign-ups, Sign-ins, Failed authentications
- S3: GET/PUT requests, 4xx/5xx errors

// Frontend metrics (CloudWatch RUM)
- Page load time
- Time to Interactive
- JavaScript errors
- User sessions by device
```

### Alertas Críticas

```yaml
Alerts:
  - Name: "High API Error Rate"
    Threshold: "Error rate > 1% for 5 minutes"
    Action: "SNS notification to oncall"
  
  - Name: "DynamoDB Throttling"
    Threshold: "ThrottledRequests > 10"
    Action: "Auto-scale + alert"
  
  - Name: "Lambda Function Errors"
    Threshold: "Error count > 5 in 5 minutes"
    Action: "SNS notification"
```

### Logging Strategy

```typescript
// Structured logging en Lambda
import { Logger } from '@aws-lambda-powertools/logger'

const logger = new Logger({ serviceName: 'hatomi-api' })

logger.info('Animal created', {
  companyId,
  animalId,
  userId,
  timestamp: new Date().toISOString()
})
```

---

## Costos Estimados (MVP - 10 Empresas)

### Infraestructura AWS

| Servicio | Uso Estimado | Costo Mensual |
|----------|--------------|---------------|
| **Cognito** | 100 usuarios | Free (< 50k MAU) |
| **AppSync** | 1M requests/mes | $4 |
| **DynamoDB** | 100 MB storage, 1M reads, 500k writes | Free tier |
| **Lambda** | 1M invocations, 128MB, 1s avg | Free tier |
| **S3** | 5 GB storage, 10k GET, 5k PUT | $0.15 |
| **CloudFront** | 10 GB transfer | Free tier |
| **Amplify Hosting** | Build: 100 min/mes | Free tier |
| **CloudWatch** | Logs + metrics básico | $2 |
| **Total** | | **~$6-8/mes** |

### Escalabilidad (100 Empresas)

| Servicio | Costo Mensual |
|----------|---------------|
| Cognito | Free (< 1k MAU) |
| AppSync | $40 (10M requests) |
| DynamoDB | $25 (1GB storage, on-demand) |
| Lambda | $10 (10M invocations) |
| S3 | $5 (50 GB storage) |
| CloudFront | $15 (100 GB transfer) |
| Amplify Hosting | $10 (build minutes) |
| CloudWatch | $10 |
| **Total** | **~$115/mes** |

**Conclusión:** Stack serverless permite **empezar gratis** y escalar linealmente con usuarios.

---

## Próximos Pasos (Implementación)

### Semana 1: Setup Proyecto

```bash
# 1. Create Next.js project
npx create-next-app@latest hatomi-app --typescript --tailwind --app

# 2. Install Amplify
npm install aws-amplify @aws-amplify/adapter-nextjs

# 3. Initialize Amplify Gen 2
npx ampx sandbox

# 4. Configure Cognito
# amplify/auth/resource.ts

# 5. Define data schema
# amplify/data/resource.ts

# 6. Run local sandbox
npx ampx sandbox
```

### Semana 2-3: Core Features

- [ ] Autenticación (sign up, sign in, sign out)
- [ ] Multi-tenancy setup (company creation, user groups)
- [ ] CRUD Companies
- [ ] CRUD Farms
- [ ] CRUD Animals (bovinos únicamente)

### Semana 4: Events & Dashboard

- [ ] CRUD Events (vacunación, parto básico)
- [ ] Animal profile con historial
- [ ] Dashboard básico con métricas

### Semana 5: Polish & Testing

- [ ] Mobile UI refinement
- [ ] E2E tests (Playwright)
- [ ] Performance optimization
- [ ] Deploy a producción

---

## Resumen de Decisiones Técnicas

| Decisión | Razón |
|----------|-------|
| **Next.js App Router** | Server Components, mejor performance, SEO |
| **TypeScript strict** | Type safety end-to-end, menos bugs |
| **Amplify Gen 2** | Backend-as-a-Service, deploy rápido, IaC con TypeScript |
| **Single-table DynamoDB** | Mejor performance, menor costo, escalabilidad |
| **GraphQL (AppSync)** | Type generation, real-time subs, authorization nativa |
| **Cognito User Pools** | Auth managed, multi-tenancy con groups, integración perfecta |
| **S3 para imágenes** | Costo bajo, CDN (CloudFront), presigned URLs seguros |
| **Lambda solo cuando necesario** | Evitar complejidad innecesaria, usar AppSync direct resolvers |
| **GitHub + Amplify Hosting** | CI/CD automático, preview deploys, rollbacks fáciles |
| **Mobile-shared backend** | Mismo backend para web y futuras apps móviles |

---

**Próximo documento recomendado:** 
- `DATA_MODEL.md` - Diseño detallado del schema y access patterns
- `UI_DESIGN_SYSTEM.md` - Componentes, colores, tipografía mobile-first

¿Quieres que profundice en alguna sección específica?
