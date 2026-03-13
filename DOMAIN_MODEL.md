# Modelo de Dominio - Hatomi
## Plataforma Ganadera Premium

**Versión:** 1.0  
**Fecha:** Marzo 11, 2026  
**Base de datos:** DynamoDB (single-table design)

---

## Resumen Ejecutivo

El modelo de dominio de Hatomi está diseñado para máxima **trazabilidad** de animales con arquitectura **event-sourced** donde cada cambio de estado se registra como un evento inmutable.

### Principios del Modelo

1. **Trazabilidad Total**: Cada cambio en el animal genera un evento con timestamp y usuario
2. **Inmutabilidad de Eventos**: Los eventos nunca se eliminan, solo se marca el estado actual
3. **Separación Estado/Historia**: Entidades de estado actual vs. entidades de eventos
4. **Multi-Tenancy**: Cada registro tiene `companyId` para aislamiento
5. **Optimización DynamoDB**: Diseñado para queries eficientes con GSIs

---

## 1. Lista de Entidades Principales

### Entidades de Configuración (15 entidades)
```
CONFIGURACIÓN:
├── Company              # Empresa agropecuaria
├── CompanyUser          # Relación usuario-empresa (join table)
├── Farm                 # Finca
├── Pasture              # Vaquera/potrero
├── Herd                 # Rebaño/grupo de animales
├── Brand                # Hierro/marca de ganado
├── ProductCatalog       # Catálogo de productos (vacunas, medicamentos)
├── BreedCatalog         # Catálogo de razas
└── UserProfile          # Perfil extendido del usuario

ANIMALES:
├── Animal               # Registro del animal (estado actual)
├── AnimalGenealogy      # Relaciones genealógicas

EVENTOS (Historial inmutable):
├── SanitaryEvent        # Eventos sanitarios
├── ReproductiveEvent    # Eventos reproductivos
├── ProductionEvent      # Eventos de producción
├── MovementEvent        # Movimientos entre vaqueras/fincas
├── DisposalEvent        # Bajas (venta, muerte, matadero)
├── WeighingEvent        # Pesajes

OPERACIONES:
├── Task                 # Tarea operativa
├── Alert                # Alerta del sistema
├── InventoryItem        # Item del inventario
├── InventoryTransaction # Transacción de inventario

REPORTES:
└── GeneratedReport      # Reporte generado y almacenado
```

**Total: 21 entidades principales**

---

## 2. Campos Detallados por Entidad

### 📂 ENTIDAD: Company (Empresa Agropecuaria)

**Propósito:** Representa una empresa/organización que gestiona fincas  
**Tipo:** Estado actual  
**Scope:** Raíz del multi-tenancy

```typescript
interface Company {
  // Identifiers
  id: string                    // UUID v4
  slug: string                  // URL-friendly: "hacienda-el-roble" (unique)
  
  // Basic Info
  name: string                  // "Hacienda El Roble"
  legalName?: string            // "El Roble S.A.S"
  taxId?: string                // NIT o RUC
  
  // Contact
  email?: string
  phone?: string
  address?: string
  city?: string
  state?: string
  country: string               // ISO 3166-1 alpha-2: "CO", "VE", "AR"
  
  // Branding
  logoUrl?: string              // S3 key
  primaryColor?: string         // Hex: "#10b981"
  
  // Subscription
  plan: 'free' | 'basic' | 'premium' | 'enterprise'
  planStartDate?: string        // ISO 8601
  planEndDate?: string
  maxFarms?: number             // null = unlimited
  maxAnimals?: number
  
  // Status
  isActive: boolean             // false = suspended account
  suspensionReason?: string
  
  // Metadata
  createdAt: string             // ISO 8601
  updatedAt: string
  createdBy: string             // User ID
}
```

**Índices:**
- PK: `COMPANY#{id}`
- SK: `METADATA`
- GSI1: `slug` → permite búsqueda por slug

---

### 👤 ENTIDAD: CompanyUser (Usuario de Empresa)

**Propósito:** Relación many-to-many entre User (Cognito) y Company  
**Tipo:** Join table  
**Nota:** El user puede pertenecer a múltiples empresas con roles diferentes

```typescript
interface CompanyUser {
  // Identifiers
  id: string                    // UUID v4
  companyId: string             // FK to Company
  userId: string                // Cognito User Sub (UUID)
  
  // User Info (denormalizado para queries rápidas)
  email: string
  name: string
  avatarUrl?: string
  
  // Role & Permissions
  role: 'owner' | 'admin' | 'supervisor' | 'operator' | 'readonly'
  permissions?: string[]        // Custom permissions: ["manage_users", "delete_animals"]
  
  // Scope Restrictions (opcional)
  assignedFarmIds?: string[]    // Si vacío/null, tiene acceso a todas las fincas
  assignedPastureIds?: string[] // Supervisores pueden estar limitados a vaqueras específicas
  
  // Status
  isActive: boolean             // false = user deshabilitado en esta empresa
  invitationStatus: 'pending' | 'accepted' | 'expired'
  invitationToken?: string
  invitedBy?: string            // User ID del invitador
  invitedAt?: string
  acceptedAt?: string
  
  // Metadata
  createdAt: string
  updatedAt: string
}
```

**Índices:**
- PK: `COMPANY#{companyId}`
- SK: `USER#{userId}`
- GSI1: `userId` → permite buscar todas las empresas de un usuario
- GSI2: `email` → búsqueda por email

**Roles explicados:**

| Role | Descripción | Acceso |
|------|-------------|--------|
| `owner` | Dueño de la empresa, creador | Full access, gestión de plan y billing |
| `admin` | Administrador de finca, gerente | Full access operativo, no puede cambiar plan |
| `supervisor` | Mayordomo, supervisor de campo | CRUD animales y eventos, asignado a fincas específicas |
| `operator` | Trabajador operativo | Solo registro de eventos, lectura limitada |
| `readonly` | Inversionista, stakeholder | Solo lectura de dashboards y reportes |

---

### 🏞️ ENTIDAD: Farm (Finca)

**Propósito:** Propiedad o instalación donde se crían animales  
**Tipo:** Estado actual

```typescript
interface Farm {
  // Identifiers
  id: string                    // UUID v4
  companyId: string             // FK to Company
  
  // Basic Info
  name: string                  // "Finca Norte"
  code?: string                 // Código interno: "FN-001"
  
  // Location
  address?: string
  city?: string
  state?: string
  country: string
  latitude?: number
  longitude?: number
  
  // Physical Attributes
  totalArea?: number            // hectáreas
  usableArea?: number           // hectáreas (área utilizable para ganado)
  altitude?: number             // metros sobre el nivel del mar
  
  // Infrastructure
  hasElectricity?: boolean
  hasWater?: boolean
  hasMilkingParlor?: boolean
  hasCorral?: boolean
  notes?: string
  
  // Manager
  managerId?: string            // User ID del administrador asignado
  
  // Status
  isActive: boolean
  
  // Metadata
  createdAt: string
  updatedAt: string
  createdBy: string
}
```

**Índices:**
- PK: `COMPANY#{companyId}`
- SK: `FARM#{id}`
- GSI1: `code` → búsqueda por código interno

**Relaciones:**
- Farm → Company (many-to-one)
- Farm → Pastures (one-to-many)
- Farm → Animals (one-to-many)

---

### 🌾 ENTIDAD: Pasture (Vaquera/Potrero)

**Propósito:** Subdivisión dentro de una finca donde se ubican animales  
**Tipo:** Estado actual

```typescript
interface Pasture {
  // Identifiers
  id: string                    // UUID v4
  companyId: string             // FK to Company
  farmId: string                // FK to Farm
  
  // Basic Info
  name: string                  // "Vaquera Norte", "Potrero 3"
  code?: string                 // "VN-01"
  
  // Classification
  type?: 'paddock' | 'pasture' | 'corral' | 'barn' | 'feedlot' | 'other'
  
  // Physical Attributes
  area?: number                 // hectáreas
  capacity: number              // Número máximo de animales recomendado
  currentOccupancy: number      // Número actual de animales (calculado)
  
  // Grazing Management
  grassType?: string            // "Brachiaria", "Estrella africana"
  lastRotationDate?: string     // Última rotación de ganado
  restDays?: number             // Días de descanso recomendados
  
  // Infrastructure
  hasWaterTrough?: boolean
  hasShadedArea?: boolean
  fenceCondition?: 'good' | 'fair' | 'poor'
  
  // Status
  isActive: boolean
  isUnderMaintenance?: boolean
  
  // Metadata
  notes?: string
  createdAt: string
  updatedAt: string
  createdBy: string
}
```

**Índices:**
- PK: `FARM#{farmId}`
- SK: `PASTURE#{id}`
- GSI1: `companyId` + `isActive` → listar todas las vaqueras activas de la empresa

---

### 🐂 ENTIDAD: Herd (Rebaño)

**Propósito:** Grupo lógico de animales con características comunes  
**Tipo:** Catálogo/Configuración

```typescript
interface Herd {
  // Identifiers
  id: string                    // UUID v4
  companyId: string             // FK to Company
  
  // Basic Info
  name: string                  // "Rebaño de Cría", "Vacas Lecheras A"
  code?: string                 // "RL-01"
  
  // Classification
  category: 'breeding' | 'dairy' | 'beef' | 'fattening' | 'mixed' | 'replacement' | 'other'
  
  subcategory?: string          // "Novillas de reemplazo", "Toros reproductores"
  
  // Genetic Program
  breedingObjective?: string    // "Mejorar producción lechera", "Ganancia de peso"
  targetBreed?: string          // "Holstein", "Brahman"
  
  // Metadata
  description?: string
  animalCount: number           // Número actual de animales (calculado)
  
  // Status
  isActive: boolean
  
  // Metadata
  createdAt: string
  updatedAt: string
  createdBy: string
}
```

**Índices:**
- PK: `COMPANY#{companyId}`
- SK: `HERD#{id}`

**Nota:** Un animal puede pertenecer a un solo rebaño a la vez, pero puede cambiar de rebaño (se registra como MovementEvent).

---

### 🔥 ENTIDAD: Brand (Hierro/Marca)

**Propósito:** Hierro o marca que identifica propiedad del ganado  
**Tipo:** Catálogo

```typescript
interface Brand {
  // Identifiers
  id: string                    // UUID v4
  companyId: string             // FK to Company
  
  // Basic Info
  name: string                  // "Hierro Principal"
  code: string                  // "ER-2024" (código del hierro)
  
  // Visual
  imageUrl?: string             // S3 key con foto del hierro
  description?: string          // Descripción visual: "Letra E con raya horizontal"
  
  // Legal
  registrationNumber?: string   // Número de registro oficial
  registrationDate?: string
  registrationAuthority?: string // "ICA Colombia"
  
  // Location on Animal
  brandingLocation?: 'left_hip' | 'right_hip' | 'left_shoulder' | 'right_shoulder' | 'other'
  
  // Usage
  isDefault: boolean            // Hierro por defecto para animales nuevos
  isActive: boolean
  
  // Metadata
  createdAt: string
  updatedAt: string
  createdBy: string
}
```

**Índices:**
- PK: `COMPANY#{companyId}`
- SK: `BRAND#{id}`
- GSI1: `code` → búsqueda por código

---

### 🐄 ENTIDAD: Animal (Animal Individual)

**Propósito:** Registro del animal con estado actual  
**Tipo:** Estado actual + agregado de eventos

```typescript
interface Animal {
  // ============= IDENTIFIERS =============
  id: string                    // UUID v4 (ID interno del sistema)
  companyId: string             // FK to Company
  
  // Visual Identifiers
  identifier: string            // Identificador PRINCIPAL visible (arete, tatuaje, chip)
  secondaryIdentifier?: string  // Identificador secundario (collar electrónico)
  electronicId?: string         // ID de chip RFID
  name?: string                 // Nombre opcional: "Margarita", "Toro Negro"
  
  // ============= CLASSIFICATION =============
  species: 'bovine' | 'buffalo' | 'goat' | 'sheep' | 'equine' | 'other'
  breed?: string                // "Holstein", "Brahman", "Gyr Lechero"
  breedComposition?: {          // Para animales cruzados
    [breed: string]: number     // { "Holstein": 75, "Jersey": 25 }
  }
  
  sex: 'male' | 'female'
  purpose?: 'breeding' | 'dairy' | 'beef' | 'work' | 'sport' | 'other'
  
  // ============= BIRTH INFO =============
  birthDate: string             // ISO 8601 date (REQUIRED)
  birthType?: 'natural' | 'assisted' | 'caesarean' | 'embryo_transfer'
  birthWeight?: number          // kg
  birthFarmId?: string          // Finca donde nació
  
  // Genealogy
  motherId?: string             // FK to Animal (madre)
  fatherId?: string             // FK to Animal (padre)
  isTwin?: boolean
  
  // ============= CURRENT LOCATION =============
  currentFarmId: string         // FK to Farm (REQUIRED)
  currentPastureId?: string     // FK to Pasture
  currentHerdId?: string        // FK to Herd
  
  // ============= CURRENT STATUS =============
  status: 'active' | 'sold' | 'dead' | 'culled' | 'slaughtered' | 'lost' | 'donated'
  statusDate: string            // Fecha del último cambio de status
  statusReason?: string         // Motivo: "Baja producción", "Enfermedad crónica"
  
  // Reproductive Status (solo hembras)
  reproductiveStatus?: 'open' | 'pregnant' | 'dry' | 'in_service' | 'not_breeding'
  isPregnant?: boolean
  expectedCalvingDate?: string  // Fecha estimada de parto
  daysOpen?: number             // Días abiertos (calculado desde último parto)
  
  // Productive Status (solo vacas lecheras)
  isInMilk?: boolean            // Está produciendo leche
  lactationNumber?: number      // Número de lactancia actual
  daysInMilk?: number           // Días en leche actual
  
  // ============= PHYSICAL ATTRIBUTES =============
  currentWeight?: number        // kg (último pesaje registrado)
  lastWeighingDate?: string
  
  color?: string                // "Negro", "Blanco con manchas negras"
  markings?: string             // Señas particulares: "Mancha blanca en frente"
  
  // Media
  photos: string[]              // Array de S3 keys
  primaryPhotoUrl?: string      // Foto principal (S3 key)
  
  // ============= HEALTH STATUS =============
  healthStatus?: 'healthy' | 'sick' | 'under_treatment' | 'quarantine' | 'recovering'
  lastVaccinationDate?: string
  lastDewormingDate?: string
  
  // ============= BRAND =============
  brandId?: string              // FK to Brand
  brandedDate?: string
  
  // ============= METRICS (Calculated from Events) =============
  // Estos campos se calculan/actualizan basándose en eventos
  totalEvents: number           // Total de eventos registrados
  lastEventDate?: string
  
  // Métricas reproductivas
  totalCalves?: number          // Total de crías (solo hembras)
  lastCalvingDate?: string
  calvingInterval?: number      // Intervalo entre partos en días (promedio)
  
  // Métricas productivas
  currentDailyMilk?: number     // Producción de leche actual (promedio 7 días)
  lifetimeProduction?: number   // Producción total en litros
  peakProduction?: number       // Pico de producción en lactancia actual
  
  // Métricas sanitarias
  totalTreatments?: number
  activeTreatmentsCount: number // Tratamientos activos (antibióticos con tiempo de retiro)
  withdrawalEndDate?: string    // Fecha fin de tiempo de retiro de leche
  
  // ============= VALUATION =============
  acquisitionValue?: number     // Valor de compra (si fue comprado)
  acquisitionDate?: string
  acquisitionOrigin?: string    // "Comprado a Juan Pérez", "Nacido en finca"
  
  currentValue?: number         // Valor estimado actual
  insuranceValue?: number       // Valor asegurado
  insurancePolicyNumber?: string
  
  // ============= NOTES & FLAGS =============
  notes?: string                // Observaciones generales
  tags?: string[]               // Tags custom: ["premio", "problemas_parto", "alto_valor"]
  isStarred?: boolean           // Marcado como favorito/importante
  
  // Flags
  hasSpecialNeeds?: boolean     // Necesita atención especial
  isAggressive?: boolean
  requiresIsolation?: boolean
  
  // ============= METADATA =============
  createdAt: string
  updatedAt: string
  createdBy: string             // User ID
  lastUpdatedBy?: string
}
```

**Índices DynamoDB:**
- PK: `COMPANY#{companyId}`
- SK: `ANIMAL#{id}`
- GSI1PK: `IDENTIFIER#{identifier}`, GSI1SK: `COMPANY#{companyId}` → búsqueda por identificador
- GSI2PK: `FARM#{currentFarmId}`, GSI2SK: `STATUS#{status}` → animales por finca
- GSI3PK: `PASTURE#{currentPastureId}` → animales por vaquera
- GSI4PK: `HERD#{currentHerdId}` → animales por rebaño
- GSI5PK: `MOTHER#{motherId}` → crías de una madre

**Relaciones:**
- Animal → Company (many-to-one)
- Animal → Farm (many-to-one)
- Animal → Pasture (many-to-one)
- Animal → Herd (many-to-one)
- Animal → Brand (many-to-one)
- Animal → Animal (mother/father) (many-to-one)
- Animal → Events (one-to-many)

**Trazabilidad:**
Cada cambio importante en el animal genera un evento correspondiente. El estado actual en Animal es un **snapshot** calculado desde los eventos.

---

### 🧬 ENTIDAD: AnimalGenealogy (Genealogía)

**Propósito:** Relaciones genealógicas complejas (abuelos, bisabuelos, etc.)  
**Tipo:** Vista calculada

```typescript
interface AnimalGenealogy {
  // Identifiers
  animalId: string              // FK to Animal
  companyId: string
  
  // Parents
  motherId?: string
  fatherId?: string
  
  // Grandparents
  maternalGrandmotherId?: string
  maternalGrandfatherId?: string
  paternalGrandmotherId?: string
  paternalGrandfatherId?: string
  
  // Great-Grandparents (si se necesita para programas genéticos avanzados)
  // ...
  
  // Siblings (mismo madre o padre)
  fullSiblingIds: string[]      // Misma madre Y padre
  maternalSiblingIds: string[]  // Misma madre
  paternalSiblingIds: string[]  // Mismo padre
  
  // Offspring
  offspring: Array<{
    id: string
    birthDate: string
    sex: string
    otherParentId?: string
  }>
  
  // Genetic Metrics
  inbreedingCoefficient?: number // Coeficiente de consanguinidad (0-1)
  
  // Metadata
  calculatedAt: string
  updatedAt: string
}
```

**Nota:** Esta entidad se puede calcular on-demand o mantener cacheada.

---

### 💉 ENTIDAD: SanitaryEvent (Evento Sanitario)

**Propósito:** Registro de vacunaciones, desparasitaciones, tratamientos  
**Tipo:** Evento inmutable (historial)

```typescript
interface SanitaryEvent {
  // Identifiers
  id: string                    // UUID v4
  companyId: string
  animalId: string              // FK to Animal
  
  // Event Type
  type: 'vaccination' | 'deworming' | 'treatment' | 'mineral' | 'vitamin' | 'other'
  subType?: string              // "Antiparasitario externo", "Antibiótico"
  
  // When
  date: string                  // ISO 8601 datetime (REQUIRED)
  scheduledDate?: string        // Si fue programado con anticipación
  
  // What
  productName: string           // "Ivermectina", "Triple Viral Bovina"
  productBrand?: string         // "Bayer", "Zoetis"
  productBatchNumber?: string   // Lote del producto
  
  // How
  dose?: number                 // Cantidad aplicada
  doseUnit?: 'ml' | 'cc' | 'mg' | 'g' | 'units' | 'tablets'
  route?: 'subcutaneous' | 'intramuscular' | 'intravenous' | 'oral' | 'topical' | 'other'
  applicationSite?: string      // "Cuello", "Pierna trasera izquierda"
  
  // Why
  reason: string                // "Prevención", "Tratamiento de mastitis"
  diagnosis?: string            // Si es tratamiento: diagnóstico
  symptoms?: string             // Síntomas observados
  
  // Who
  administeredBy: string        // User ID del aplicador
  veterinarianId?: string       // User ID del veterinario (si aplica)
  veterinarianName?: string     // Nombre externo si no está en el sistema
  veterinarianLicense?: string  // Número de licencia profesional
  
  // Follow-up
  requiresFollowUp: boolean
  nextDoseDate?: string         // Fecha de próxima dosis (para vacunas con refuerzo)
  withdrawalPeriod?: number     // Tiempo de retiro en días (para leche/carne)
  withdrawalEndDate?: string    // Fecha fin del tiempo de retiro
  
  // Cost
  cost?: number
  currency?: string             // ISO 4217: "USD", "COP", "ARS"
  
  // Inventory
  inventoryItemId?: string      // FK to InventoryItem (si se usa del inventario)
  
  // Location
  farmId: string
  pastureId?: string
  
  // Evidence
  photoUrls?: string[]          // S3 keys de fotos (ej: lesión antes/después)
  
  // Notes
  notes?: string
  adverseReaction?: string      // Si hubo reacción adversa
  
  // Metadata
  createdAt: string
  createdBy: string             // User ID del registrador
}
```

**Índices:**
- PK: `ANIMAL#{animalId}`
- SK: `SANITARY#{date}#{id}`
- GSI1PK: `COMPANY#{companyId}`, GSI1SK: `DATE#{date}` → eventos por empresa
- GSI2PK: `PRODUCT#{productName}` → búsqueda por producto usado
- GSI3PK: `WITHDRAWAL#{withdrawalEndDate}` → animales con tiempo de retiro

**Casos de uso de queries:**
- Historial sanitario de un animal
- Todos los eventos sanitarios en un rango de fechas
- Animales tratados con un producto específico
- Animales con tiempo de retiro activo

---

### 🐂 ENTIDAD: ReproductiveEvent (Evento Reproductivo)

**Propósito:** Servicios, preñez, partos, secado  
**Tipo:** Evento inmutable (historial)

```typescript
interface ReproductiveEvent {
  // Identifiers
  id: string                    // UUID v4
  companyId: string
  animalId: string              // FK to Animal (hembra)
  
  // Event Type
  type: 'service' | 'pregnancy_check' | 'calving' | 'abortion' | 'drying' | 'heat_detection' | 'other'
  
  // When
  date: string                  // ISO 8601 datetime (REQUIRED)
  
  // ============= TYPE: SERVICE =============
  serviceType?: 'natural' | 'artificial_insemination' | 'embryo_transfer'
  
  // Natural Service
  bullId?: string               // FK to Animal (toro)
  
  // Artificial Insemination
  semenStrawCode?: string       // Código de la pajilla
  semenBreed?: string           // Raza del semen
  semenBullName?: string        // Nombre del toro (si es conocido)
  semenBullRegistration?: string // Registro genealógico
  
  // Embryo Transfer
  embryoCode?: string
  embryoDonorId?: string        // FK to Animal (vaca donante)
  
  // Personnel
  inseminatorId?: string        // User ID del inseminador
  inseminatorName?: string
  
  // ============= TYPE: PREGNANCY_CHECK =============
  pregnancyStatus?: 'confirmed' | 'not_pregnant' | 'doubtful'
  gestationDays?: number        // Días de gestación estimados
  expectedCalvingDate?: string  // Fecha estimada de parto
  checkMethod?: 'palpation' | 'ultrasound' | 'blood_test'
  
  // ============= TYPE: CALVING (Parto) =============
  calvingDifficulty?: 'easy' | 'normal' | 'difficult' | 'caesarean'
  assistanceRequired?: boolean
  assistedBy?: string           // User ID
  
  // Calf Info
  calfId?: string               // FK to Animal (cría creada automáticamente)
  calfSex?: 'male' | 'female'
  calfBirthWeight?: number      // kg
  calfVitality?: 'vigorous' | 'weak' | 'stillborn'
  calfStatus?: 'alive' | 'dead'
  
  // Multiple Birth
  numberOfCalves?: number       // 1, 2 (gemelos), 3 (trillizos - raro)
  additionalCalfIds?: string[]  // Si hay gemelos
  
  // Mother Condition
  placentaExpulsion?: 'normal' | 'retained' | 'partial'
  postpartumCondition?: 'good' | 'fair' | 'poor' | 'complications'
  complications?: string        // "Retención de placenta", "Distocia"
  
  // ============= TYPE: ABORTION =============
  abortionCause?: string        // "Infección", "Trauma", "Desconocida"
  gestationDaysAtAbortion?: number
  fetusRecovered?: boolean
  
  // ============= TYPE: DRYING (Secado) =============
  dryingMethod?: 'abrupt' | 'gradual'
  lastMilkingDate?: string
  expectedCalvingDateAtDrying?: string // Fecha esperada de parto al secar
  
  // ============= TYPE: HEAT_DETECTION =============
  heatIntensity?: 'mild' | 'moderate' | 'strong'
  detectionMethod?: 'visual' | 'heat_detector' | 'mount_indicator'
  
  // ============= COMMON FIELDS =============
  // Location
  farmId: string
  pastureId?: string
  
  // Cost
  cost?: number
  currency?: string
  
  // Inventory
  inventoryItemId?: string      // FK to InventoryItem (semen, embrión)
  
  // Evidence
  photoUrls?: string[]
  ultrasoundImageUrl?: string
  
  // Notes
  notes?: string
  
  // Metadata
  createdAt: string
  createdBy: string
}
```

**Índices:**
- PK: `ANIMAL#{animalId}`
- SK: `REPRODUCTIVE#{date}#{id}`
- GSI1PK: `COMPANY#{companyId}`, GSI1SK: `TYPE#{type}#DATE#{date}`
- GSI2PK: `BULL#{bullId}` → servicios hechos por un toro
- GSI3PK: `EXPECTED_CALVING#{expectedCalvingDate}` → partos próximos

**Cálculos derivados:**
- **Días abiertos**: Se calcula desde el último parto hasta el próximo servicio confirmado preñado
- **Intervalo entre partos**: Diferencia en días entre dos partos consecutivos
- **Tasa de preñez**: % de servicios que resultan en preñez confirmada

---

### 🥛 ENTIDAD: ProductionEvent (Evento de Producción)

**Propósito:** Registro de producción de leche, pesajes, etc.  
**Tipo:** Evento inmutable (historial)

```typescript
interface ProductionEvent {
  // Identifiers
  id: string                    // UUID v4
  companyId: string
  animalId: string              // FK to Animal (puede ser individual o grupal)
  
  // Event Type
  type: 'milk_production' | 'weighing' | 'body_condition_score' | 'other'
  
  // When
  date: string                  // ISO 8601 datetime (REQUIRED)
  
  // ============= TYPE: MILK_PRODUCTION =============
  milkingSession?: 'AM' | 'PM' | 'full_day'  // Ordeño mañana, tarde o total del día
  
  milkVolume: number            // Litros
  milkUnit?: 'liters' | 'gallons'
  
  milkQuality?: {
    fatPercentage?: number      // % grasa
    proteinPercentage?: number  // % proteína
    somaticCellCount?: number   // Células somáticas (indicador mastitis)
    bacterialCount?: number
  }
  
  // Si el registro es por grupo (no individual)
  isGroupRegistration?: boolean
  herdId?: string               // FK to Herd
  numberOfCows?: number         // Cuántas vacas ordeñadas
  
  // ============= TYPE: WEIGHING =============
  weight?: number               // kg
  weightUnit?: 'kg' | 'lb'
  
  weightCondition?: 'fasted' | 'not_fasted'
  weighingMethod?: 'scale' | 'tape_measure' | 'visual_estimate'
  
  // ============= TYPE: BODY_CONDITION_SCORE =============
  bodyConditionScore?: number   // Escala 1-5 o 1-9 según sistema
  scoringSystem?: 'scale_1_5' | 'scale_1_9'
  
  // ============= COMMON FIELDS =============
  // Location
  farmId: string
  pastureId?: string
  
  // Personnel
  recordedBy: string            // User ID
  
  // Equipment
  equipmentUsed?: string        // "Báscula digital modelo X"
  equipmentCalibrationDate?: string
  
  // Notes
  notes?: string
  
  // Metadata
  createdAt: string
  createdBy: string
}
```

**Índices:**
- PK: `ANIMAL#{animalId}`
- SK: `PRODUCTION#{date}#{id}`
- GSI1PK: `COMPANY#{companyId}`, GSI1SK: `TYPE#{type}#DATE#{date}`
- GSI2PK: `HERD#{herdId}#DATE#{date}` → producción por rebaño

**Métricas calculadas:**
- **Producción diaria promedio**: Promedio últimos 7 o 30 días
- **Lactancia total**: Suma de toda la producción desde el parto
- **Pico de lactancia**: Máxima producción diaria en la lactancia actual
- **Curva de lactancia**: Gráfico de producción vs. días en leche

---

### 🚚 ENTIDAD: MovementEvent (Evento de Movimiento)

**Propósito:** Movimiento de animales entre ubicaciones  
**Tipo:** Evento inmutable (historial)

```typescript
interface MovementEvent {
  // Identifiers
  id: string                    // UUID v4
  companyId: string
  
  // Animals (puede ser individual o grupal)
  animalIds: string[]           // Lista de animales movidos
  
  // When
  date: string                  // ISO 8601 datetime (REQUIRED)
  
  // From
  fromFarmId?: string
  fromPastureId?: string
  fromHerdId?: string
  
  // To
  toFarmId?: string
  toFastureId?: string
  toHerdId?: string
  
  // Movement Type
  movementType: 'within_farm' | 'between_farms' | 'rotation' | 'sale' | 'purchase' | 'loan' | 'transfer' | 'other'
  
  // Reason
  reason?: string               // "Rotación de pastoreo", "Destete", "Venta"
  
  // Transport (si aplica para between_farms)
  transportMethod?: 'truck' | 'trailer' | 'walk' | 'other'
  driverName?: string
  vehiclePlate?: string
  distanceKm?: number
  transportCost?: number
  
  // Condition
  animalConditionOnArrival?: 'good' | 'fair' | 'poor' | 'injured'
  casualties?: number           // Animales muertos/heridos durante transporte
  
  // Personnel
  authorizedBy?: string         // User ID de quien autorizó
  supervisedBy?: string         // User ID de quien supervisó
  
  // Documentation
  guideNumber?: string          // Número de guía de movilización
  documentUrls?: string[]       // S3 keys de documentos (guías, permisos)
  
  // Notes
  notes?: string
  
  // Metadata
  createdAt: string
  createdBy: string
}
```

**Índices:**
- PK: `COMPANY#{companyId}`
- SK: `MOVEMENT#{date}#{id}`
- GSI1PK: `ANIMAL#{animalId}` → historial de movimientos de un animal
- GSI2PK: `FARM#{fromFarmId}`, GSI2SK: `DATE#{date}` → salidas de una finca
- GSI3PK: `FARM#{toFarmId}`, GSI3SK: `DATE#{date}` → entradas a una finca

---

### 📉 ENTIDAD: DisposalEvent (Evento de Baja)

**Propósito:** Venta, muerte, matadero, descarte  
**Tipo:** Evento inmutable (historial)

```typescript
interface DisposalEvent {
  // Identifiers
  id: string                    // UUID v4
  companyId: string
  animalId: string              // FK to Animal
  
  // Event Type
  type: 'sale' | 'death' | 'slaughter' | 'culling' | 'donation' | 'loss' | 'other'
  
  // When
  date: string                  // ISO 8601 datetime (REQUIRED)
  
  // ============= TYPE: SALE =============
  buyer?: {
    name: string
    taxId?: string              // NIT, RUC
    phone?: string
    email?: string
    address?: string
  }
  
  salePrice?: number
  currency?: string
  paymentMethod?: 'cash' | 'transfer' | 'check' | 'credit'
  paymentStatus?: 'paid' | 'pending' | 'partial'
  
  saleWeight?: number           // kg (peso al momento de venta)
  pricePerKg?: number
  
  // ============= TYPE: DEATH =============
  deathCause?: 'disease' | 'accident' | 'predator' | 'unknown' | 'other'
  deathCauseDetail?: string     // Descripción detallada
  
  wasSickBefore?: boolean
  veterinaryDiagnosis?: string
  necropsyPerformed?: boolean
  necropsyResults?: string
  
  carcassDisposal?: 'buried' | 'burned' | 'removed' | 'other'
  
  // ============= TYPE: SLAUGHTER =============
  slaughterhouseName?: string
  slaughterhouseLocation?: string
  
  liveWeight?: number           // Peso vivo
  carcassWeight?: number        // Peso en canal
  dressPercentage?: number      // Rendimiento en canal
  
  meatQualityGrade?: string     // Clasificación de la carne
  
  // ============= TYPE: CULLING =============
  cullingReason?: string        // "Baja producción", "Problemas reproductivos", "Edad avanzada"
  replacementAnimalId?: string  // FK to Animal (animal de reemplazo)
  
  // ============= COMMON FIELDS =============
  // Financial Impact
  estimatedValue?: number       // Valor del animal al momento de la baja
  financialLoss?: number        // Pérdida financiera (si aplica)
  insuranceClaim?: boolean
  insuranceClaimAmount?: number
  
  // Location
  farmId: string
  pastureId?: string
  
  // Documentation
  invoiceNumber?: string
  guideNumber?: string          // Guía de movilización
  documentUrls?: string[]
  
  // Evidence
  photoUrls?: string[]
  
  // Notes
  notes?: string
  lessonsLearned?: string       // Lecciones aprendidas (para muertes)
  
  // Metadata
  createdAt: string
  createdBy: string
}
```

**Índices:**
- PK: `ANIMAL#{animalId}`
- SK: `DISPOSAL#{date}#{id}`
- GSI1PK: `COMPANY#{companyId}`, GSI1SK: `TYPE#{type}#DATE#{date}`
- GSI2PK: `DEATH_CAUSE#{deathCause}` → análisis de causas de muerte

**Efecto en Animal:**
Cuando se crea un DisposalEvent, el Animal.status se actualiza automáticamente a 'sold', 'dead', etc.

---

### ⚖️ ENTIDAD: WeighingEvent (Evento de Pesaje)

**Propósito:** Registro específico de pesajes (puede estar incluido en ProductionEvent)  
**Tipo:** Evento inmutable (historial)

```typescript
interface WeighingEvent {
  // Identifiers
  id: string                    // UUID v4
  companyId: string
  animalId: string              // FK to Animal
  
  // When
  date: string                  // ISO 8601 datetime (REQUIRED)
  
  // Weight
  weight: number                // kg
  weightUnit: 'kg' | 'lb'
  
  // Context
  ageInDays?: number            // Edad del animal al momento del pesaje
  weighingPurpose?: 'routine' | 'pre_sale' | 'growth_monitoring' | 'medication_dosage' | 'other'
  
  // Conditions
  animalCondition?: 'fasted' | 'not_fasted'
  weighingMethod?: 'digital_scale' | 'mechanical_scale' | 'tape_measure' | 'visual_estimate'
  
  // Calculated Metrics
  dailyWeightGain?: number      // Ganancia diaria desde último pesaje (kg/día)
  totalWeightGain?: number      // Ganancia total desde nacimiento
  
  // Location
  farmId: string
  pastureId?: string
  
  // Personnel
  weighedBy: string             // User ID
  
  // Equipment
  scaleId?: string              // Identificador de la báscula usada
  scaleCalibrationDate?: string
  
  // Notes
  notes?: string
  
  // Metadata
  createdAt: string
  createdBy: string
}
```

**Índices:**
- PK: `ANIMAL#{animalId}`
- SK: `WEIGHING#{date}#{id}`
- GSI1PK: `COMPANY#{companyId}#DATE#{date}`

---

### 📦 ENTIDAD: InventoryItem (Item de Inventario)

**Propósito:** Medicamentos, vacunas, suplementos, equipos  
**Tipo:** Estado actual

```typescript
interface InventoryItem {
  // Identifiers
  id: string                    // UUID v4
  companyId: string
  farmId?: string               // null = inventario general de empresa
  
  // Basic Info
  name: string                  // "Ivermectina 1%"
  category: 'vaccine' | 'medication' | 'dewormer' | 'supplement' | 'mineral' | 'feed' | 'equipment' | 'other'
  subcategory?: string          // "Antibiótico", "Antiparasitario"
  
  brand?: string                // "Bayer", "Zoetis"
  manufacturer?: string
  
  // Identification
  sku?: string                  // SKU interno
  barcode?: string              // Código de barras
  registrationNumber?: string   // Registro ICA, FDA, etc.
  
  // Stock
  currentStock: number          // Cantidad actual
  unit: string                  // "ml", "kg", "dosis", "unidades"
  minStock: number              // Stock mínimo (para alertas)
  maxStock?: number
  reorderPoint?: number         // Punto de reorden
  
  // Storage
  storageLocation?: string      // "Refrigerador 1", "Bodega principal"
  storageTemperature?: string   // "2-8°C"
  requiresRefrigeration?: boolean
  
  // Expiration
  expirationDate?: string       // ISO 8601 date
  batchNumber?: string          // Número de lote
  
  // Usage
  dosageInstructions?: string
  withdrawalPeriod?: number     // Días de retiro
  targetSpecies?: string[]      // ["bovine", "buffalo"]
  
  // Cost
  unitCost?: number             // Costo por unidad
  totalValue?: number           // Valor total del inventario (currentStock * unitCost)
  currency?: string
  
  // Supplier
  supplierId?: string
  supplierName?: string
  supplierContact?: string
  lastPurchaseDate?: string
  lastPurchasePrice?: number
  
  // Status
  isActive: boolean
  isControlled?: boolean        // Requiere control especial (ej: antibióticos)
  
  // Media
  photoUrl?: string
  productSheetUrl?: string      // S3 key de ficha técnica
  
  // Notes
  notes?: string
  
  // Metadata
  createdAt: string
  updatedAt: string
  createdBy: string
}
```

**Índices:**
- PK: `COMPANY#{companyId}`
- SK: `INVENTORY#{id}`
- GSI1PK: `FARM#{farmId}` → inventario por finca
- GSI2PK: `CATEGORY#{category}` → items por categoría
- GSI3PK: `EXPIRATION#{expirationDate}` → items próximos a vencer
- GSI4PK: `LOW_STOCK#{companyId}` donde `currentStock <= minStock`

---

### 📦 ENTIDAD: InventoryTransaction (Transacción de Inventario)

**Propósito:** Movimientos de inventario (entradas, salidas, ajustes)  
**Tipo:** Evento inmutable (historial)

```typescript
interface InventoryTransaction {
  // Identifiers
  id: string                    // UUID v4
  companyId: string
  inventoryItemId: string       // FK to InventoryItem
  
  // Transaction Type
  type: 'purchase' | 'usage' | 'adjustment' | 'transfer' | 'disposal' | 'loss' | 'return'
  
  // When
  date: string                  // ISO 8601 datetime (REQUIRED)
  
  // Qty
  quantity: number              // Puede ser positivo (entrada) o negativo (salida)
  unit: string
  
  // Before/After
  stockBefore: number
  stockAfter: number
  
  // ============= TYPE: PURCHASE =============
  purchaseOrderNumber?: string
  supplierId?: string
  supplierName?: string
  unitCost?: number
  totalCost?: number
  invoiceNumber?: string
  invoiceUrl?: string           // S3 key
  
  // ============= TYPE: USAGE =============
  usedFor?: 'sanitary_event' | 'reproductive_event' | 'feeding' | 'other'
  relatedEventId?: string       // FK to SanitaryEvent, etc.
  animalId?: string             // FK to Animal
  
  // ============= TYPE: TRANSFER =============
  fromFarmId?: string
  toFarmId?: string
  
  // ============= TYPE: DISPOSAL/LOSS =============
  disposalReason?: string       // "Expiró", "Dañado", "Contaminado"
  
  // ============= COMMON FIELDS =============
  // Location
  farmId?: string
  
  // Personnel
  authorizedBy?: string         // User ID
  executedBy: string            // User ID
  
  // Notes
  notes?: string
  
  // Metadata
  createdAt: string
  createdBy: string
}
```

**Índices:**
- PK: `INVENTORY#{inventoryItemId}`
- SK: `TRANSACTION#{date}#{id}`
- GSI1PK: `COMPANY#{companyId}`, GSI1SK: `DATE#{date}`
- GSI2PK: `TYPE#{type}#DATE#{date}`

---

### ✅ ENTIDAD: Task (Tarea Operativa)

**Propósito:** Tareas asignadas a usuarios  
**Tipo:** Estado actual

```typescript
interface Task {
  // Identifiers
  id: string                    // UUID v4
  companyId: string
  
  // Basic Info
  title: string                 // "Vacunar lote de terneros"
  description?: string
  
  // Classification
  category: 'sanitary' | 'reproductive' | 'feeding' | 'maintenance' | 'administrative' | 'other'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  
  // Dates
  dueDate: string               // ISO 8601 date
  scheduledStartTime?: string   // ISO 8601 datetime
  scheduledEndTime?: string
  
  // Status
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'overdue'
  completedDate?: string
  
  // Assignment
  assignedTo: string[]          // User IDs (puede ser múltiples)
  assignedBy: string            // User ID
  
  // Scope
  farmId?: string
  pastureId?: string
  herdId?: string
  animalIds?: string[]          // Animales específicos involucrados
  
  // Recurrence
  isRecurring?: boolean
  recurrencePattern?: {
    frequency: 'daily' | 'weekly' | 'monthly' | 'yearly'
    interval: number            // Cada X días/semanas/meses
    endDate?: string
  }
  parentTaskId?: string         // Si es parte de una tarea recurrente
  
  // Checklist (sub-tareas)
  checklist?: Array<{
    id: string
    text: string
    completed: boolean
    completedAt?: string
    completedBy?: string
  }>
  
  // Resources
  requiredInventoryItems?: Array<{
    inventoryItemId: string
    quantity: number
  }>
  
  // Completion
  completionNotes?: string
  completionPhotoUrls?: string[]
  
  // Linked Events
  generatedEventIds?: string[]  // Events creados al completar la tarea
  
  // Notifications
  notifyOnDueDate?: boolean
  notifyBeforeDays?: number     // Notificar X días antes
  
  // Notes
  notes?: string
  
  // Metadata
  createdAt: string
  updatedAt: string
  createdBy: string
}
```

**Índices:**
- PK: `COMPANY#{companyId}`
- SK: `TASK#{id}`
- GSI1PK: `ASSIGNED#{userId}`, GSI1SK: `STATUS#{status}#DUE#{dueDate}` → tareas por usuario
- GSI2PK: `STATUS#{status}`, GSI2SK: `DUE#{dueDate}` → tareas pendientes ordenadas
- GSI3PK: `FARM#{farmId}#STATUS#{status}`

---

### 🔔 ENTIDAD: Alert (Alerta)

**Propósito:** Alertas generadas automáticamente por el sistema  
**Tipo:** Estado actual

```typescript
interface Alert {
  // Identifiers
  id: string                    // UUID v4
  companyId: string
  
  // Alert Type
  type: 'sanitary' | 'reproductive' | 'production' | 'inventory' | 'financial' | 'operational' | 'other'
  
  severity: 'info' | 'warning' | 'critical' | 'urgent'
  
  // Content
  title: string                 // "Vacunación pendiente"
  message: string               // "10 animales requieren vacuna antiaftosa"
  
  // Context
  category: string              // "pending_vaccination", "high_days_open", "low_stock"
  
  // Related Entities
  relatedEntityType?: 'animal' | 'farm' | 'task' | 'inventory_item' | 'event'
  relatedEntityId?: string
  relatedEntityIds?: string[]   // Si afecta múltiples entidades
  
  // Action
  actionRequired?: string       // "Vacunar animales", "Reabastecer inventario"
  actionUrl?: string            // Deep link dentro de la app
  canBeAutoDismissed?: boolean  // Se cierra automáticamente al resolver
  
  // Status
  status: 'active' | 'acknowledged' | 'resolved' | 'dismissed'
  acknowledgedAt?: string
  acknowledgedBy?: string       // User ID
  resolvedAt?: string
  resolvedBy?: string
  dismissedAt?: string
  dismissedBy?: string
  
  // Recipients
  targetUserIds?: string[]      // Usuarios específicos que deben ver la alerta
  targetRoles?: string[]        // O todos los usuarios con ciertos roles
  
  // Dates
  triggeredAt: string           // ISO 8601 datetime
  expiresAt?: string            // Alerta expira si no se atiende
  
  // Recurrence (si es una alerta recurrente)
  isRecurring?: boolean
  nextTriggerDate?: string
  
  // Notes
  notes?: string
  
  // Metadata
  createdAt: string
  updatedAt: string
}
```

**Índices:**
- PK: `COMPANY#{companyId}`
- SK: `ALERT#{triggeredAt}#{id}`
- GSI1PK: `STATUS#{status}`, GSI1SK: `SEVERITY#{severity}#DATE#{triggeredAt}`
- GSI2PK: `USER#{userId}#STATUS#{status}` → alertas por usuario
- GSI3PK: `TYPE#{type}#STATUS#{status}`

**Tipos de alertas comunes:**

| Tipo | Categoría | Condición |
|------|-----------|-----------|
| Sanitaria | `pending_vaccination` | Animales con vacuna próxima (<7 días) |
| Sanitaria | `pending_deworming` | Desparasitación atrasada |
| Sanitaria | `withdrawal_period` | Animales con tiempo de retiro activo |
| Reproductiva | `high_days_open` | Vacas con >90 días abiertos |
| Reproductiva | `calving_due` | Partos estimados en próximos 7 días |
| Productiva | `low_production` | Producción de leche bajo umbral |
| Inventario | `low_stock` | Stock bajo punto de reorden |
| Inventario | `expiring_soon` | Productos vencen en <30 días |

---

### 📊 ENTIDAD: GeneratedReport (Reporte Generado)

**Propósito:** Reportes generados y almacenados para acceso posterior  
**Tipo:** Estado actual

```typescript
interface GeneratedReport {
  // Identifiers
  id: string                    // UUID v4
  companyId: string
  
  // Report Type
  type: 'sanitary' | 'reproductive' | 'production' | 'financial' | 'inventory' | 'custom'
  subType?: string              // "vaccination_record", "milk_production_summary"
  
  // Basic Info
  title: string                 // "Reporte Sanitario - Marzo 2026"
  description?: string
  
  // Parameters
  filters: {
    startDate?: string
    endDate?: string
    farmIds?: string[]
    herdIds?: string[]
    animalIds?: string[]
    eventTypes?: string[]
    // ... otros filtros
  }
  
  // Generated File
  fileUrl: string               // S3 key del PDF/Excel generado
  fileFormat: 'pdf' | 'excel' | 'csv' | 'json'
  fileSize?: number             // bytes
  
  // Status
  status: 'generating' | 'completed' | 'failed' | 'expired'
  errorMessage?: string
  
  // Access
  expiresAt?: string            // Fecha de expiración del reporte (ej: 90 días)
  downloadCount: number         // Número de veces descargado
  lastDownloadedAt?: string
  
  // Sharing
  isPublic?: boolean            // Puede ser compartido fuera de la empresa
  sharedWith?: string[]         // User IDs o emails
  shareToken?: string           // Token único para compartir públicamente
  
  // Dates
  generatedAt: string
  
  // Metadata
  createdAt: string
  createdBy: string             // User ID que solicitó el reporte
}
```

**Índices:**
- PK: `COMPANY#{companyId}`
- SK: `REPORT#{generatedAt}#{id}`
- GSI1PK: `TYPE#{type}`, GSI1SK: `DATE#{generatedAt}`
- GSI2PK: `CREATOR#{createdBy}`, GSI2SK: `DATE#{generatedAt}`

---

## 3. Relaciones Entre Entidades

### Diagrama de Relaciones Principales

```
Company (1)
  ├─→ CompanyUser (*) ←─→ User (Cognito)
  ├─→ Farm (*)
  │     ├─→ Pasture (*)
  │     └─→ Animal (*)
  ├─→ Herd (*)
  │     └─→ Animal (*)
  ├─→ Brand (*)
  │     └─→ Animal (*)
  ├─→ InventoryItem (*)
  │     └─→ InventoryTransaction (*)
  ├─→ Task (*)
  ├─→ Alert (*)
  └─→ GeneratedReport (*)

Animal (1)
  ├─→ Animal (mother) (0..1)
  ├─→ Animal (father) (0..1)
  ├─→ SanitaryEvent (*)
  ├─→ ReproductiveEvent (*)
  ├─→ ProductionEvent (*)
  ├─→ MovementEvent (*)
  ├─→ DisposalEvent (0..1)
  └─→ WeighingEvent (*)
```

### Cardinalidad Detallada

| Relación | Cardinalidad | Descripción |
|----------|--------------|-------------|
| Company → Farm | 1:N | Una empresa tiene múltiples fincas |
| Company → CompanyUser | 1:N | Una empresa tiene múltiples usuarios |
| User → CompanyUser | 1:N | Un usuario puede estar en múltiples empresas |
| Farm → Pasture | 1:N | Una finca tiene múltiples vaqueras |
| Farm → Animal | 1:N | Una finca tiene múltiples animales |
| Pasture → Animal | 1:N | Una vaquera tiene múltiples animales |
| Herd → Animal | 1:N | Un rebaño tiene múltiples animales |
| Animal → Animal (mother) | N:1 | Múltiples crías de una madre |
| Animal → Animal (father) | N:1 | Múltiples crías de un padre |
| Animal → SanitaryEvent | 1:N | Un animal tiene múltiples eventos sanitarios |
| Animal → ReproductiveEvent | 1:N | Un animal tiene múltiples eventos reproductivos |
| Animal → ProductionEvent | 1:N | Un animal tiene múltiples registros de producción |
| Animal → DisposalEvent | 1:1 | Un animal tiene máximo un evento de baja |
| InventoryItem → InventoryTransaction | 1:N | Un item tiene múltiples transacciones |
| Task → User | N:M | Una tarea puede estar asignada a múltiples usuarios |

---

## 4. Clasificación de Entidades

### 🟢 ENTIDADES DE ESTADO ACTUAL (Mutable)

Representan el **estado presente** de algo. Se actualizan constantemente.

```
✓ Company
✓ CompanyUser
✓ Farm
✓ Pasture
✓ Herd
✓ Brand
✓ Animal              ← El más importante, estado actual + métricas calculadas
✓ InventoryItem
✓ Task
✓ Alert
✓ GeneratedReport
```

**Características:**
- Se pueden UPDATE (modificar)
- Campos como `updatedAt` cambian frecuentemente
- Representan "lo que es ahora"

---

### 🔵 ENTIDADES DE EVENTOS (Immutable)

Representan **hechos históricos** que ya ocurrieron. NUNCA se modifican.

```
✓ SanitaryEvent
✓ ReproductiveEvent
✓ ProductionEvent
✓ MovementEvent
✓ DisposalEvent
✓ WeighingEvent
✓ InventoryTransaction
```

**Características:**
- SOLO INSERT, nunca UPDATE ni DELETE
- Tienen timestamp preciso (`date` o `createdAt`)
- Cada evento es inmutable
- Sirven para auditoría y trazabilidad
- El estado actual del Animal se deriva de estos eventos

**Patrón Event Sourcing Parcial:**
```
Animal.status = 'active'
Animal.currentWeight = 250 kg
Animal.daysOpen = 45

↑ Calculado desde:

[
  ReproductiveEvent{ type: 'calving', date: '2026-01-15' },
  WeighingEvent{ weight: 200, date: '2026-02-01' },
  WeighingEvent{ weight: 250, date: '2026-03-10' },
  ReproductiveEvent{ type: 'service', date: '2026-02-28' }
]
```

---

### 🟡 ENTIDADES DE CATÁLOGO (Reference Data)

Datos de referencia que cambian raramente. Usados para clasificación.

```
✓ ProductCatalog      (vacunas, medicamentos comunes)
✓ BreedCatalog        (razas estándar)
```

**Características:**
- Creadas una vez, raramente se modifican
- No tienen owner (o son globales)
- Usadas para dropdowns, autocompletado
- Pueden venir pre-cargadas

**Ejemplo: BreedCatalog**
```typescript
interface BreedCatalog {
  id: string
  species: 'bovine' | 'buffalo' | 'goat' | ...
  name: string              // "Holstein", "Brahman"
  origin?: string           // "Holanda", "India"
  primaryPurpose?: string   // "Leche", "Carne", "Doble propósito"
  description?: string
}
```

---

## 5. Trazabilidad del Animal

### Principio: Trazabilidad Total

Cada animal tiene un **historial completo** desde nacimiento hasta baja, con todos los eventos registrados por usuarios identificados.

### Timeline de un Animal (Ejemplo)

```
Animal ID: a12345
Identifier: ARG-001
Status: active

TIMELINE:
──────────────────────────────────────────────────────────

2024-03-15  [ReproductiveEvent] Calving
            ├─ Mother: a10000
            ├─ Birth weight: 35 kg
            ├─ Created by: user-supervisor-juan
            └─ Farm: Finca Norte

2024-03-16  [SanitaryEvent] Vaccination
            ├─ Product: Vacuna triple bovina
            ├─ Administered by: user-vet-maria
            └─ Farm: Finca Norte, Potrero Maternidad

2024-04-20  [WeighingEvent] Weighing
            ├─ Weight: 65 kg
            ├─ Daily gain: 0.83 kg/day
            └─ Weighed by: user-supervisor-juan

2024-05-10  [MovementEvent] Movement
            ├─ From: Potrero Maternidad
            ├─ To: Potrero Terneros
            ├─ Reason: Destete
            └─ Authorized by: user-admin-carlos

2024-06-15  [SanitaryEvent] Deworming
            ├─ Product: Ivermectina
            ├─ Dose: 10 ml
            └─ Administered by: user-operator-pedro

2024-08-01  [WeighingEvent] Weighing
            ├─ Weight: 150 kg
            ├─ Daily gain: 0.99 kg/day (desde último pesaje)
            └─ Weighed by: user-supervisor-juan

2025-01-20  [ReproductiveEvent] Service (IA)
            ├─ Semen: Holstein, Pajilla #H123456
            ├─ Inseminator: user-tech-roberto
            └─ Farm: Finca Norte

2025-02-25  [ReproductiveEvent] Pregnancy Check
            ├─ Status: Confirmed
            ├─ Gestation days: 35
            ├─ Expected calving: 2025-10-28
            └─ Veterinarian: user-vet-maria

2025-10-28  [ReproductiveEvent] Calving
            ├─ Calf created: a45678 (Female, 38 kg)
            ├─ Difficulty: Normal
            ├─ Assisted by: user-supervisor-juan
            └─ Days open reset to 0

2025-11-05  [ProductionEvent] Milk Production
            ├─ Volume: 15 liters
            ├─ Session: AM
            └─ Lactation #1, Day 8

2025-11-15  [ProductionEvent] Milk Production
            ├─ Volume: 22 liters (Peak lactation)
            └─ Lactation #1, Day 18

... timeline continues ...

2026-03-11  [Current Status]
            ├─ Age: 719 days (23 months)
            ├─ Status: active, in milk
            ├─ Location: Finca Norte, Potrero Lecheras
            ├─ Current weight: 480 kg
            ├─ Lactation: #1, Day 134
            ├─ Days open: 30
            ├─ Last milk: 18 liters/day (avg 7 days)
            └─ Total events: 47
```

### Queries de Trazabilidad

**1. Historial completo de un animal:**
```graphql
query AnimalHistory($animalId: ID!) {
  animal(id: $animalId) {
    id
    identifier
    # ... basic fields
  }
  
  sanitaryEvents(animalId: $animalId, sortBy: date_desc) {
    items { ... }
  }
  
  reproductiveEvents(animalId: $animalId, sortBy: date_desc) {
    items { ... }
  }
  
  productionEvents(animalId: $animalId, sortBy: date_desc) {
    items { ... }
  }
  
  movements(animalId: $animalId, sortBy: date_desc) {
    items { ... }
  }
}
```

**2. Genealogía completa:**
```graphql
query AnimalGenealogy($animalId: ID!) {
  animal(id: $animalId) {
    id
    identifier
    
    mother {
      id
      identifier
      mother { ... } # Abuela materna
      father { ... } # Abuelo materno
    }
    
    father {
      id
      identifier
      mother { ... } # Abuela paterna
      father { ... } # Abuelo paterno
    }
    
    offspring {
      items {
        id
        identifier
        birthDate
        sex
      }
    }
  }
}
```

**3. Auditoría de cambios:**
Cada evento tiene `createdBy` → sabemos quién hizo qué y cuándo.

```sql
-- Todos los eventos de un usuario en un período
WHERE createdBy = 'user-123'
  AND date BETWEEN '2026-03-01' AND '2026-03-31'
```

---

## 6. Consideraciones para DynamoDB

### Single-Table Design con Amplify Data

Amplify Data abstrae la complejidad del single-table design, pero internamente usa estas estrategias:

### Partition Key (PK) Patterns

```typescript
// Company-scoped entities
PK = "COMPANY#{companyId}"
SK = "METADATA" | "FARM#{farmId}" | "ANIMAL#{animalId}" | "HERD#{herdId}" | ...

// Animal-scoped events
PK = "ANIMAL#{animalId}"
SK = "SANITARY#{date}#{eventId}" | "REPRODUCTIVE#{date}#{eventId}" | ...

// Farm-scoped entities
PK = "FARM#{farmId}"
SK = "PASTURE#{pastureId}" | ...

// Inventory
PK = "INVENTORY#{inventoryItemId}"
SK = "TRANSACTION#{date}#{transactionId}"
```

### Global Secondary Indexes (GSIs)

**GSI1: Búsqueda por Identificador**
```
GSI1PK = "IDENTIFIER#{identifier}"
GSI1SK = "COMPANY#{companyId}"
```
→ Buscar animal por arete/identifier

**GSI2: Entities por Farm**
```
GSI2PK = "FARM#{farmId}"
GSI2SK = "ENTITY_TYPE#{type}#{id}"
```
→ Todos los animales de una finca

**GSI3: Búsqueda por Status**
```
GSI3PK = "COMPANY#{companyId}#STATUS#{status}"
GSI3SK = "DATE#{date}"
```
→ Animales activos, vendidos, muertos

**GSI4: Alertas por Usuario**
```
GSI4PK = "USER#{userId}#STATUS#{status}"
GSI4SK = "DATE#{triggeredAt}"
```
→ Alertas activas de un usuario

**GSI5: Inventario Bajo**
```
GSI5PK = "LOW_STOCK#{companyId}"
GSI5SK = "ITEM#{itemId}"
```
→ Items con stock bajo (solo se indexan si `currentStock <= minStock`)

### Patrones de Query Eficientes

**❌ Anti-pattern: Scan**
```typescript
// EVITAR: Scan completo
const { data } = await client.models.Animal.list() // Sin filtros
```

**✅ Buena práctica: Query con PK**
```typescript
// BIEN: Query por companyId
const { data } = await client.models.Animal.list({
  filter: { companyId: { eq: companyId } }
})
```

**✅ Mejor: Query con PK + SK**
```typescript
// MEJOR: Query con filtros adicionales
const { data } = await client.models.Animal.list({
  filter: {
    companyId: { eq: companyId },
    status: { eq: 'active' },
    birthDate: { ge: '2024-01-01' }
  }
})
```

### Estrategias de Paginación

```typescript
// Primera página
const { data, nextToken } = await client.models.Animal.list({
  filter: { companyId: { eq: companyId } },
  limit: 50
})

// Siguientes páginas
if (nextToken) {
  const { data: moreData, nextToken: nextNextToken } = await client.models.Animal.list({
    filter: { companyId: { eq: companyId } },
    limit: 50,
    nextToken
  })
}
```

### Optimización de RCU/WCU

**Reducir Read Capacity:**
- Implementar caché agresivo con React Query (`staleTime: 30s`)
- Usar `ProjectionExpression` (solo fetch campos necesarios)
- Batch operations cuando sea posible

**Reducir Write Capacity:**
- Batch writes para eventos múltiples
- No actualizar campos si el valor no cambió
- Usar conditional writes solo cuando necesario

---

## 7. Resumen de Métricas Calculadas

Algunas métricas se calculan dinámicamente desde eventos:

### Animal Metrics

| Métrica | Cálculo | Fuente |
|---------|---------|--------|
| `daysOpen` | Días desde último parto hasta servicio preñado | ReproductiveEvent |
| `calvingInterval` | Días entre dos partos consecutivos | ReproductiveEvent |
| `currentWeight` | Último WeighingEvent.weight | WeighingEvent |
| `daysInMilk` | Días desde último parto | ReproductiveEvent |
| `currentDailyMilk` | Promedio últimos 7 días | ProductionEvent |
| `lifetimeProduction` | Suma de toda la leche producida | ProductionEvent |
| `totalEvents` | Count de todos los eventos | All Events |
| `activeTreatmentsCount` | Count de tratamientos con withdrawal activo | SanitaryEvent |

### Farm/Company Metrics

| Métrica | Cálculo |
|---------|---------|
| Total animales activos | Count donde `status = 'active'` |
| Tasa de natalidad | (Partos / Total hembras) * 100 |
| Tasa de mortalidad | (Muertes / Total animales) * 100 |
| Producción total de leche | Sum de ProductionEvent en período |
| Días abiertos promedio | Avg de Animal.daysOpen |
| Intervalo entre partos promedio | Avg de calvingInterval |

---

## 8. Validaciones y Reglas de Negocio

### Validaciones a Nivel de Entidad

**Animal:**
- `identifier` debe ser único dentro de `companyId`
- `birthDate` no puede ser futura
- Si `sex = 'male'`, no puede tener `reproductiveStatus` ni producción de leche
- `currentFarmId` debe existir y pertenecer a `companyId`

**SanitaryEvent:**
- `date` no puede ser futura
- Si tiene `withdrawalPeriod`, debe calcular `withdrawalEndDate`
- `animalId` debe existir y ser de la misma `companyId`

**ReproductiveEvent:**
- Si `type = 'service'` y animal es macho → error
- Si `type = 'calving'`, crear automáticamente Animal (cría)
- Si `type = 'pregnancy_check'` y `status = 'confirmed'`, calcular `expectedCalvingDate`

**MovementEvent:**
- Si `toFarmId` es diferente de `fromFarmId` → movimiento entre fincas (requiere guía)
- Validar capacidad de `toPastureId`

**DisposalEvent:**
- Actualizar `Animal.status` al valor correspondiente
- No permitir eventos posteriores para ese animal (excepto auditoría)

---

## 9. Próximos Pasos

Con este modelo de dominio, el siguiente paso es:

1. **Implementar el schema en Amplify Data** (`amplify/data/resource.ts`)
2. **Definir authorization rules** por entidad
3. **Crear mutations y queries custom** si se necesita lógica compleja
4. **Implementar hooks de React** para consumir el modelo
5. **Crear componentes de UI** para CRUD de cada entidad

---

## Resumen

Este modelo de dominio:

✅ **21 entidades** cubren todo el alcance del PRD  
✅ **Trazabilidad total** del animal desde nacimiento hasta baja  
✅ **Separación clara** entre estado actual y eventos históricos  
✅ **Multi-tenancy** nativo con `companyId` en cada entidad  
✅ **Optimizado para DynamoDB** con access patterns definidos  
✅ **Inmutabilidad de eventos** para auditoría y compliance  
✅ **Genealogía completa** con relaciones madre/padre  
✅ **Métricas calculadas** desde eventos para insights en tiempo real  

Este diseño permite **escalar** de 10 animales a 100,000 animales sin cambios arquitectónicos, manteniendo performance y costos bajo control.

---

¿Quieres que ahora:
1. **Implemente el schema completo en código Amplify Data**?
2. **Diseñe el sistema de UI/componentes** para interactuar con este modelo?
3. **Cree ejemplos de queries y mutations** complejos?
4. Algo más?
