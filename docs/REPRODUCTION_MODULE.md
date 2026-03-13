# Módulo de Reproducción - Análisis Completo 🐄

**Fecha:** 11 de marzo de 2026  
**Estado:** Análisis Pre-Implementación  
**Prioridad:** Alta (Core Business)

---

## 1. 🎯 OBJETIVO DEL MÓDULO

### Propósito Principal
Gestionar el **ciclo reproductivo completo** del ganado bovino, desde el servicio hasta el parto, optimizando la eficiencia reproductiva y maximizando la rentabilidad del hato.

### Objetivos Específicos

1. **Registro de Servicios**
   - Montas naturales (toro específico)
   - Inseminación artificial (semen identificado)
   - Fecha exacta de servicio
   - Técnico responsable (si aplica)

2. **Control de Gestación**
   - Diagnóstico de preñez (30-60 días post-servicio)
   - Seguimiento de desarrollo (ecografías)
   - Fecha probable de parto (FPP)
   - Alertas de proximidad

3. **Gestión de Partos**
   - Registro de parto (fecha, hora, complicaciones)
   - Cría resultante (vinculación automática)
   - Tipo de parto (normal, cesárea, asistido)
   - Estado de madre y cría

4. **Métricas Reproductivas**
   - Días abiertos (days open)
   - Intervalo entre partos (IEP)
   - Tasa de concepción
   - Tasa de preñez
   - Eficiencia reproductiva del hato

5. **Calendario Reproductivo**
   - Próximos diagnósticos de preñez
   - Fecha probable de partos (próximos 30 días)
   - Hembras en celo (detección)
   - Hembras vencidas (>90 días sin diagnóstico)

### KPIs a Medir
- **Tasa de concepción:** (Preñeces / Servicios) × 100
- **Días abiertos promedio:** Días desde parto hasta nueva concepción
- **IEP promedio:** Intervalo entre partos (óptimo: 12-13 meses)
- **Tasa de preñez del hato:** (Vacas preñadas / Vacas en edad reproductiva) × 100
- **Abortos:** % de preñeces que no llegan a término

---

## 2. 💥 PROBLEMA QUE RESUELVE

### Pain Points Identificados

#### Pain #1: Control Manual Ineficiente
**Síntoma:**  
Ganaderos llevan registros en cuadernos físicos o Excel desorganizado.

**Consecuencias:**
- ❌ Pérdida de información crítica
- ❌ No saben qué vacas están preñadas o vacías
- ❌ Pierden fechas de diagnóstico → Abortos no detectados
- ❌ Pierden fechas de parto → Emergencias no atendidas

**Solución:**
✅ Registro digital centralizado con alertas automáticas

---

#### Pain #2: Baja Eficiencia Reproductiva
**Síntoma:**  
IEP promedio de 16-18 meses (vs óptimo 12-13 meses)

**Causas:**
- No detectan celos a tiempo
- Vacas "vacías" pasan 120+ días sin servicio
- No identifican vacas con problemas reproductivos

**Impacto Económico:**
- 1 día extra en IEP = $2-5 USD de pérdida por vaca/año
- 6 meses extra = $360-900 USD por vaca
- En hato de 100 vacas = **$36,000-$90,000 USD/año en pérdidas**

**Solución:**
✅ Alertas de vacas vencidas, calendario de servicios, métricas en tiempo real

---

#### Pain #3: Desconocimiento de Genealogía
**Síntoma:**  
No saben qué toro es padre de qué cría

**Consecuencias:**
- ❌ Consanguinidad (problemas genéticos)
- ❌ No pueden certificar origen para venta premium
- ❌ Pierden valor comercial (20-30% menos)

**Solución:**
✅ Vinculación automática padre-madre-cría con trazabilidad completa

---

#### Pain #4: Partos Desatendidos
**Síntoma:**  
No saben cuándo parirá cada vaca

**Consecuencias:**
- ❌ Emergencias no detectadas (distocia, cría débil)
- ❌ Mortalidad de crías 5-15%
- ❌ Pérdida económica directa

**Solución:**
✅ Calendario de partos con alertas 7 días antes, seguimiento diario de vacas próximas

---

## 3. 🎯 ALCANCE MVP

### ✅ INCLUIDO en MVP

#### Core Features (Imprescindibles)

1. **Registro de Servicios**
   - ✅ Tipo: Natural o IA
   - ✅ Hembra (selección)
   - ✅ Toro/Semen (selección)
   - ✅ Fecha de servicio
   - ✅ Notas (opcionales)
   - ⚠️ Solo servicios manuales (no detección automática de celo)

2. **Diagnóstico de Gestación**
   - ✅ Resultado: Preñada / Vacía / Dudosa
   - ✅ Fecha de diagnóstico
   - ✅ Método: Palpación / Ecografía / Análisis
   - ✅ Fecha probable de parto (FPP automática)
   - ✅ Notas del veterinario

3. **Registro de Partos**
   - ✅ Fecha y hora
   - ✅ Tipo: Normal / Asistido / Cesárea / Aborto
   - ✅ Sexo de la cría
   - ✅ Estado: Vivo / Muerto
   - ✅ Peso al nacer (opcional)
   - ✅ Complicaciones (texto libre)
   - ✅ **AUTO-CREACIÓN de animal cría** con vinculación padre/madre

4. **Dashboard Reproductivo**
   - ✅ Métricas principales:
     - Total de servicios (mes actual)
     - Vacas preñadas (confirmadas)
     - Vacas vacías (diagnosticadas negativo)
     - Vacas por diagnosticar (servicios sin diagnóstico)
   - ✅ Urgente:
     - Partos próximos (≤7 días)
     - Diagnósticos vencidos (>60 días sin hacer)
     - Vacas abiertas críticas (>120 días post-parto sin servicio)

5. **Calendario Reproductivo**
   - ✅ Vista mensual con:
     - Servicios registrados
     - Diagnósticos programados
     - Partos esperados
   - ✅ Filtros por tipo de evento
   - ✅ Click para ver detalles

6. **Historial Reproductivo por Animal**
   - ✅ En página de detalle de animal:
     - Timeline reproductivo
     - Servicios históricos
     - Diagnósticos con resultados
     - Partos previos
     - Métricas individuales (IEP, días abiertos)

7. **Lista de Hembras Reproductivas**
   - ✅ Vista filtrable:
     - Estado: Preñada / Vacía / Sin diagnosticar / Seca
     - Días abiertos (ascendente)
     - Próximas a parir
   - ✅ Acción rápida: Registrar servicio

#### Nice to Have (Post-MVP)
- ⏳ Detección automática de celo (sensores IoT)
- ⏳ Protocolos de sincronización de celo
- ⏳ Banco de semen (catálogo con características genéticas)
- ⏳ Análisis genético predictivo
- ⏳ Exportar a formatos oficiales (ICA, etc.)
- ⏳ Integración con laboratorios

---

## 4. 🗂️ ENTIDADES INVOLUCRADAS

### Entidad Principal: `ReproductiveEvent`

Base abstracta para todos los eventos reproductivos.

```typescript
interface ReproductiveEvent {
  id: string
  companyId: string
  animalId: string // Hembra
  type: ReproductiveEventType
  eventDate: string // ISO date
  notes?: string
  performedBy?: string // Veterinario/Técnico
  createdAt: string
  updatedAt: string
  createdBy: string
}

enum ReproductiveEventType {
  SERVICE = 'service'           // Servicio (monta/IA)
  DIAGNOSIS = 'diagnosis'       // Diagnóstico preñez
  BIRTH = 'birth'               // Parto
  ABORTION = 'abortion'         // Aborto
  DRY_OFF = 'dry_off'          // Secado (dejar de ordeñar)
}
```

---

### `Service` (Servicio)

Monta natural o inseminación artificial.

```typescript
interface Service extends ReproductiveEvent {
  type: ReproductiveEventType.SERVICE
  
  // Tipo de servicio
  serviceType: ServiceType
  
  // Padre
  bullId?: string          // Si es monta natural
  semenCode?: string       // Si es IA (código del semen)
  semenBreed?: string      // Raza del semen
  
  // Opcionales
  heatDetectionMethod?: HeatDetectionMethod
  technicianId?: string
  cost?: number
  currency?: string
}

enum ServiceType {
  NATURAL = 'natural'     // Monta natural
  AI = 'ai'               // Inseminación artificial
}

enum HeatDetectionMethod {
  VISUAL = 'visual'           // Observación visual
  MOUNT_DETECTOR = 'mount'    // Detector de monta
  SENSOR = 'sensor'           // Sensor de actividad
  MANUAL = 'manual'           // Registro manual sin detección
}
```

**Reglas de Negocio:**
- RN-01: `bullId` es obligatorio si `serviceType === NATURAL`
- RN-02: `semenCode` es obligatorio si `serviceType === AI`
- RN-03: Solo hembras pueden recibir servicios
- RN-04: Hembra debe estar activa (no vendida, muerta, etc.)
- RN-05: Hembra no debe estar confirmada preñada (warning, no error)

---

### `Diagnosis` (Diagnóstico de Gestación)

Resultado de palpación/ecografía para confirmar preñez.

```typescript
interface Diagnosis extends ReproductiveEvent {
  type: ReproductiveEventType.DIAGNOSIS
  
  // Servicio relacionado
  serviceId: string
  
  // Resultado
  result: DiagnosisResult
  
  // Método
  method: DiagnosisMethod
  
  // Fecha probable de parto (auto-calculada)
  expectedBirthDate?: string // ISO date (280 días desde servicio)
  
  // Detalles técnicos
  gestationDays?: number     // Días de gestación estimados
  fetusCount?: number        // Número de fetos (gemelos)
  complications?: string
}

enum DiagnosisResult {
  PREGNANT = 'pregnant'       // Preñada confirmada
  EMPTY = 'empty'             // Vacía confirmada
  DOUBTFUL = 'doubtful'       // Dudosa (repetir)
}

enum DiagnosisMethod {
  PALPATION = 'palpation'     // Palpación rectal
  ULTRASOUND = 'ultrasound'   // Ecografía
  BLOOD_TEST = 'blood'        // Análisis de sangre
  MILK_TEST = 'milk'          // Análisis de leche
}
```

**Reglas de Negocio:**
- RN-06: Diagnóstico debe estar 25-90 días después del servicio
- RN-07: Si `result === PREGNANT`, calcular `expectedBirthDate` (280 días desde servicio)
- RN-08: Si `result === EMPTY`, marcar hembra como disponible para nuevo servicio
- RN-09: Si `result === DOUBTFUL`, programar nuevo diagnóstico en 15-30 días

---

### `Birth` (Parto)

Registro del nacimiento de una o más crías.

```typescript
interface Birth extends ReproductiveEvent {
  type: ReproductiveEventType.BIRTH
  
  // Diagnóstico relacionado
  diagnosisId?: string
  serviceId?: string
  
  // Tipo de parto
  birthType: BirthType
  
  // Asistencia
  assisted: boolean
  assistanceType?: AssistanceType
  
  // Crías
  calves: CalfInfo[]
  
  // Complicaciones
  complications?: string
  damCondition: DamCondition
}

enum BirthType {
  NORMAL = 'normal'           // Parto normal
  ASSISTED = 'assisted'       // Asistido (tracción, maniobra)
  CESAREAN = 'cesarean'       // Cesárea
  ABORTION = 'abortion'       // Aborto
  STILLBIRTH = 'stillbirth'   // Mortinato
}

enum AssistanceType {
  MILD = 'mild'               // Asistencia leve
  MODERATE = 'moderate'       // Asistencia moderada
  SEVERE = 'severe'           // Asistencia severa
}

enum DamCondition {
  GOOD = 'good'               // Buen estado
  FAIR = 'fair'               // Regular
  POOR = 'poor'               // Mal estado
  DEAD = 'dead'               // Muerta
}

interface CalfInfo {
  sex: AnimalSex
  status: CalfStatus
  weight?: number             // kg
  vigor?: CalfVigor
  animalId?: string          // ID del animal creado (auto)
}

enum CalfStatus {
  ALIVE = 'alive'             // Vivo y sano
  WEAK = 'weak'               // Débil
  DEAD = 'dead'               // Muerto
}

enum CalfVigor {
  STRONG = 'strong'           // Fuerte, se para rápido
  MODERATE = 'moderate'       // Moderado
  WEAK = 'weak'               // Débil, necesita ayuda
}
```

**Reglas de Negocio:**
- RN-10: Fecha de parto debe estar 260-300 días después del servicio (gestación normal: 280 ± 20 días)
- RN-11: **AUTO-CREACIÓN de animal(es):**
  - Por cada cría viva → crear Animal automáticamente
  - `motherId` = esta hembra
  - `fatherId` = del servicio relacionado
  - `birthDate` = fecha de este parto
  - `origin` = BORN
  - `identifier` = generado automáticamente (ej: CRIA-2026-001)
- RN-12: Si `damCondition === DEAD`, actualizar estado de la madre a DEAD
- RN-13: Actualizar estado reproductivo de la madre:
  - `lastBirthDate` = fecha de este parto
  - `daysOpen` = 0 (reiniciar contador)
  - `isPregnant` = false
  - `isDry` = false (si es lechera)

---

### Entidades Relacionadas (Ya existentes)

#### `Animal`
Ya existe en el sistema. Se le agregará:

```typescript
// NUEVOS CAMPOS EN ANIMAL (extensión)
interface Animal {
  // ... campos existentes
  
  // REPRODUCTIVOS (nuevos)
  reproductiveStatus?: ReproductiveStatus
  isPregnant?: boolean
  lastServiceDate?: string
  lastDiagnosisDate?: string
  lastBirthDate?: string
  daysOpen?: number          // Calculado: días desde último parto sin nueva preñez
  totalBirths?: number       // Counter
  
  // Para toros
  isActiveBull?: boolean     // Toro activo para reproducción
  bullCode?: string          // Código de toro
}

enum ReproductiveStatus {
  OPEN = 'open'              // Vacía, disponible para servicio
  SERVICED = 'serviced'      // Con servicio, esperando diagnóstico
  PREGNANT = 'pregnant'      // Preñada confirmada
  CALVING_SOON = 'calving_soon' // Próxima a parir (≤30 días)
  DRY = 'dry'                // Seca (sin ordeñar, preparando parto)
  NOT_BREEDING = 'not_breeding' // No apta para reproducción
}
```

---

## 5. 📋 ESTADOS Y REGLAS DE NEGOCIO

### Estados del Ciclo Reproductivo

```
┌─────────────┐
│    OPEN     │ ← Estado inicial después de parto
│   (Vacía)   │   o cuando llega hembra nueva
└──────┬──────┘
       │
       │ [Registrar Servicio]
       ↓
┌──────────────┐
│   SERVICED   │ ← Esperando diagnóstico (25-60 días)
│ (Serviciada) │
└──────┬───────┘
       │
       │ [Realizar Diagnóstico]
       ↓
    ┌──┴──┐
    │     │
    ↓     ↓
┌───────┐ ┌─────────┐
│ EMPTY │ │PREGNANT │
│(Vacía)│ │(Preñada)│
└───┬───┘ └────┬────┘
    │          │
    │          │ [280 días]
    │          ↓
    │     ┌──────────────┐
    │     │CALVING_SOON  │ ← Últimos 30 días
    │     │(Próxima)     │
    │     └──────┬───────┘
    │            │
    │            │ [Parto]
    │            ↓
    │       ┌────────┐
    └──────→│  OPEN  │
            └────────┘
```

### Reglas de Negocio Completas

#### RN-01: Servicio - Validación de Hembra
```typescript
// Solo hembras pueden recibir servicios
if (animal.sex !== AnimalSex.FEMALE) {
  throw new Error('Solo hembras pueden recibir servicios')
}

// Hembra debe estar activa
if (animal.status !== AnimalStatus.ACTIVE) {
  throw new Error('La hembra debe estar activa')
}

// Hembra debe tener al menos 15 meses (edad mínima reproductiva)
const ageInDays = calculateAgeDays(animal.birthDate)
if (ageInDays < 365 + 90) { // 15 meses
  throw new Error('Hembra muy joven para reproducción (mínimo 15 meses)')
}
```

#### RN-02: Servicio - Validación de Tipo
```typescript
if (serviceType === ServiceType.NATURAL) {
  // Monta natural REQUIERE toro
  if (!bullId) {
    throw new Error('Debe seleccionar un toro para monta natural')
  }
  
  // Validar que el toro existe y está activo
  const bull = await getAnimal(bullId)
  if (!bull || bull.sex !== AnimalSex.MALE) {
    throw new Error('Toro inválido')
  }
  
  if (!bull.isActiveBull) {
    console.warn('⚠️ Warning: Toro no está marcado como activo')
  }
}

if (serviceType === ServiceType.AI) {
  // IA REQUIERE código de semen
  if (!semenCode) {
    throw new Error('Debe ingresar código de semen para IA')
  }
}
```

#### RN-03: Servicio - Detección de Preñez Previa (Warning)
```typescript
if (animal.isPregnant) {
  // NO bloquear, solo advertir
  console.warn('⚠️ ADVERTENCIA: Esta hembra está confirmada preñada')
  // UI debe mostrar modal de confirmación
}
```

#### RN-04: Diagnóstico - Ventana de Tiempo
```typescript
const daysSinceService = differenceInDays(
  new Date(diagnosisDate),
  new Date(service.eventDate)
)

if (daysSinceService < 25) {
  throw new Error('Diagnóstico muy temprano. Mínimo 25 días post-servicio.')
}

if (daysSinceService > 90) {
  console.warn('⚠️ Diagnóstico tardío (>90 días). Verificar resultado.')
}
```

#### RN-05: Diagnóstico - Cálculo de FPP (Fecha Probable de Parto)
```typescript
if (result === DiagnosisResult.PREGNANT) {
  // Gestación bovina: 280 días (9 meses + 10 días)
  const expectedBirthDate = addDays(
    parseISO(service.eventDate),
    280
  )
  
  diagnosis.expectedBirthDate = expectedBirthDate.toISOString()
  
  // Actualizar animal
  await updateAnimal(animalId, {
    isPregnant: true,
    reproductiveStatus: ReproductiveStatus.PREGNANT
  })
}
```

#### RN-06: Diagnóstico - Resultado Vacía
```typescript
if (result === DiagnosisResult.EMPTY) {
  // Marcar hembra como disponible para nuevo servicio
  await updateAnimal(animalId, {
    isPregnant: false,
    reproductiveStatus: ReproductiveStatus.OPEN
  })
  
  // Calcular días abiertos
  if (animal.lastBirthDate) {
    const daysOpen = differenceInDays(
      new Date(),
      parseISO(animal.lastBirthDate)
    )
    
    await updateAnimal(animalId, { daysOpen })
    
    // Alertar si >120 días
    if (daysOpen > 120) {
      console.warn(`⚠️ ALERTA: Hembra ${animal.identifier} con ${daysOpen} días abiertos`)
    }
  }
}
```

#### RN-07: Parto - Validación de Gestación
```typescript
const daysSinceService = differenceInDays(
  new Date(birthDate),
  parseISO(service.eventDate)
)

// Gestación normal: 260-300 días
if (daysSinceService < 260) {
  console.warn('⚠️ Parto prematuro (<260 días). Verificar.')
}

if (daysSinceService > 300) {
  console.warn('⚠️ Gestación prolongada (>300 días). Verificar.')
}
```

#### RN-08: Parto - Auto-creación de Crías
```typescript
for (const calf of calves) {
  if (calf.status === CalfStatus.ALIVE) {
    // Generar identificador automático
    const identifier = await generateCalfIdentifier(birthDate)
    
    // Crear animal
    const newAnimal = await createAnimal({
      identifier,
      name: `Cría de ${dam.identifier}`,
      sex: calf.sex,
      species: dam.species,
      breed: dam.breed, // Heredar raza de la madre
      birthDate: birthDate,
      origin: AnimalOrigin.BORN,
      motherId: dam.id,
      fatherId: service.bullId || null, // Del servicio
      currentFarmId: dam.currentFarmId,
      status: calf.status === CalfStatus.WEAK 
        ? AnimalStatus.ACTIVE // Pero requiere seguimiento
        : AnimalStatus.ACTIVE,
      notes: `Peso: ${calf.weight || 'N/A'} kg. Vigor: ${calf.vigor || 'N/A'}`
    })
    
    // Vincular ID de la cría al registro de parto
    calf.animalId = newAnimal.id
  }
}
```

#### RN-09: Parto - Actualización de Madre
```typescript
// Resetear estado reproductivo
await updateAnimal(dam.id, {
  isPregnant: false,
  reproductiveStatus: ReproductiveStatus.OPEN,
  lastBirthDate: birthDate,
  daysOpen: 0,
  totalBirths: (dam.totalBirths || 0) + 1
})

// Si la madre murió
if (damCondition === DamCondition.DEAD) {
  await updateAnimalStatus(dam.id, {
    status: AnimalStatus.DEAD,
    statusReason: 'Muerte durante el parto'
  })
}
```

#### RN-10: Cálculo de Días Abiertos (Background Job)
```typescript
// Ejecutar diariamente para todas las hembras
async function updateDaysOpen() {
  const females = await getAnimals({
    sex: AnimalSex.FEMALE,
    status: AnimalStatus.ACTIVE
  })
  
  for (const female of females) {
    if (female.lastBirthDate && !female.isPregnant) {
      const daysOpen = differenceInDays(
        new Date(),
        parseISO(female.lastBirthDate)
      )
      
      await updateAnimal(female.id, { daysOpen })
      
      // Alertas automáticas
      if (daysOpen > 150) {
        await createAlert({
          type: 'DAYS_OPEN_CRITICAL',
          animalId: female.id,
          message: `${female.identifier} con ${daysOpen} días abiertos`,
          priority: 'high'
        })
      }
    }
  }
}
```

#### RN-11: Alerta de Partos Próximos
```typescript
// Verificar diariamente
async function checkUpcomingBirths() {
  const today = new Date()
  const in7Days = addDays(today, 7)
  const in30Days = addDays(today, 30)
  
  const pregnantAnimals = await getAnimals({
    isPregnant: true
  })
  
  for (const animal of pregnantAnimals) {
    const diagnosis = await getLastDiagnosis(animal.id)
    
    if (diagnosis?.expectedBirthDate) {
      const fpp = parseISO(diagnosis.expectedBirthDate)
      
      // Actualizar estado a CALVING_SOON si ≤30 días
      if (isBefore(fpp, in30Days)) {
        await updateAnimal(animal.id, {
          reproductiveStatus: ReproductiveStatus.CALVING_SOON
        })
      }
      
      // Alerta crítica si ≤7 días
      if (isBefore(fpp, in7Days)) {
        await createAlert({
          type: 'BIRTH_IMMINENT',
          animalId: animal.id,
          message: `${animal.identifier} parirá en ${differenceInDays(fpp, today)} días`,
          priority: 'critical'
        })
      }
    }
  }
}
```

---

## 6. 🎨 DISEÑO UX MOBILE-FIRST

### Principios de Diseño

1. **Thumb-Friendly** 🎯
   - Botones grandes (min 48×48px)
   - Zonas de acción en parte inferior
   - Scroll natural, no swipes complejos

2. **Información Jerárquica** 📊
   - Lo urgente arriba (partos próximos, alertas)
   - Métricas en cards compactos
   - Detalles en segundo plano

3. **Acciones Rápidas** ⚡
   - FAB para "Nuevo Servicio"
   - Quick actions en cards de animales
   - Formularios por pasos (wizard)

4. **Visual Feedback** 💚
   - Estados con colores (preñada=verde, vacía=gris, urgente=rojo)
   - Iconos reconocibles
   - Animaciones sutiles (fade-in, slide)

---

### Pantalla 1: Dashboard Reproductivo

```
╔══════════════════════════════════════════╗
║  ← Reproducción                     ⋮    ║
╠══════════════════════════════════════════╣
║                                          ║
║  ⚡ URGENTE                               ║
║  ┌────────────────────────────────────┐  ║
║  │ 🔴 Partos Próximos (7 días)       │  ║
║  │                                    │  ║
║  │ BOV-045 • En 2 días               │  ║
║  │ BOV-123 • En 5 días               │  ║
║  │ BOV-078 • En 7 días               │  ║
║  │                                    │  ║
║  │ [Ver Todas →]                     │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  ┌────────────────────────────────────┐  ║
║  │ 🟡 Diagnósticos Vencidos (3)      │  ║
║  │ >60 días sin diagnosticar          │  ║
║  │ [Revisar →]                       │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  📊 MÉTRICAS DEL MES                     ║
║  ┌───────────┬──────────┬──────────┐    ║
║  │ Servicios │ Preñadas │ Vacías   │    ║
║  │    15     │    8     │    3     │    ║
║  └───────────┴──────────┴──────────┘    ║
║                                          ║
║  📈 ESTADÍSTICAS DEL HATO                ║
║  ┌────────────────────────────────────┐  ║
║  │ Tasa de Concepción       53%  📈  │  ║
║  │ IEP Promedio           13.2 meses │  ║
║  │ Días Abiertos Prom.       95     │  ║
║  │ Vacas Preñadas           45/120  │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  🕐 EVENTOS RECIENTES                    ║
║  ┌────────────────────────────────────┐  ║
║  │ 🟢 Servicio • BOV-156              │  ║
║  │ IA • Hace 2 días                   │  ║
║  │                                    │  ║
║  │ 💉 Diagnóstico • BOV-089           │  ║
║  │ Preñada ✓ • Hace 3 días            │  ║
║  │                                    │  ║
║  │ 🐄 Parto • BOV-023                 │  ║
║  │ Macho • Vivo • Hace 5 días         │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  [Ver Calendario →]                      ║
║                                          ║
║              ┌─────────┐                 ║
║              │   ➕    │  ← FAB           ║
║              │ Servicio│                 ║
║              └─────────┘                 ║
╚══════════════════════════════════════════╝
```

**Interacciones:**
- Tap en card urgente → Navega a detalle del animal
- Tap en métricas → Navega a analytics
- Tap en evento reciente → Abre detalle del evento
- Tap en FAB → Abre wizard de nuevo servicio

---

### Pantalla 2: Lista de Hembras Reproductivas

```
╔══════════════════════════════════════════╗
║  ← Hembras                 🔍  Filtros   ║
╠══════════════════════════════════════════╣
║                                          ║
║  Filtros activos: Vacías                 ║
║  [×] Limpiar                             ║
║                                          ║
║  ┌────────────────────────────────────┐  ║
║  │ BOV-089              🟢 Preñada    │  ║
║  │ Holstein • 3 años                   │  ║
║  │ FPP: 15 May 2026 (45 días)         │  ║
║  │ [Ver →]                            │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  ┌────────────────────────────────────┐  ║
║  │ BOV-156              ⚪ Vacía      │  ║
║  │ Angus • 2 años                      │  ║
║  │ 💔 Días abiertos: 125  ⚠️           │  ║
║  │ [Servir →]                         │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  ┌────────────────────────────────────┐  ║
║  │ BOV-023              🟠 Próxima    │  ║
║  │ Jersey • 5 años                     │  ║
║  │ 🐄 FPP: 2 días                      │  ║
║  │ [Ver →]                            │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  ┌────────────────────────────────────┐  ║
║  │ BOV-045              🔵 Serviciada │  ║
║  │ Holstein • 4 años                   │  ║
║  │ 📅 Diagnóstico: 10 días             │  ║
║  │ [Diagnosticar →]                   │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
╚══════════════════════════════════════════╝
```

**Estados Visuales:**
- 🟢 Verde: Preñada
- ⚪ Gris: Vacía
- 🔵 Azul: Serviciada (esperando diagnóstico)
- 🟠 Naranja: Próxima a parir
- 🔴 Rojo: Dias abiertos >120 (crítico)

**Filtros disponibles:**
- Estado reproductivo
- Días abiertos (rango)
- Próximas a parir (≤30 días)
- Sin diagnosticar

---

### Pantalla 3: Nuevo Servicio (Wizard 4 pasos)

#### Paso 1: Seleccionar Hembra

```
╔══════════════════════════════════════════╗
║  ← Nuevo Servicio               [1/4]    ║
╠══════════════════════════════════════════╣
║                                          ║
║  Selecciona la hembra                    ║
║                                          ║
║  🔍 [Buscar por identificador...]        ║
║                                          ║
║  ✅ Solo hembras activas                 ║
║  ✅ >15 meses de edad                    ║
║                                          ║
║  ┌────────────────────────────────────┐  ║
║  │ ○ BOV-156                          │  ║
║  │   Holstein • Vacía • 95 días abt   │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  ┌────────────────────────────────────┐  ║
║  │ ○ BOV-089                          │  ║
║  │   Angus • Vacía • 45 días abt      │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  ⚠️ BOV-123 (Preñada) - No disponible   ║
║                                          ║
║                      [Siguiente →]       ║
╚══════════════════════════════════════════╝
```

#### Paso 2: Tipo de Servicio

```
╔══════════════════════════════════════════╗
║  ← Nuevo Servicio               [2/4]    ║
╠══════════════════════════════════════════╣
║                                          ║
║  Tipo de servicio                        ║
║                                          ║
║  ┌────────────────────────────────────┐  ║
║  │         🐂 MONTA NATURAL           │  ║
║  │     Con toro del mismo hato        │  ║
║  │         [Seleccionar]              │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  ┌────────────────────────────────────┐  ║
║  │         💉 INSEMINACIÓN            │  ║
║  │        Con semen congelado         │  ║
║  │         [Seleccionar]              │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  📅 Fecha del servicio                   ║
║  [11/03/2026]                            ║
║                                          ║
║  [← Anterior]           [Siguiente →]    ║
╚══════════════════════════════════════════╝
```

#### Paso 3a: Si Natural - Seleccionar Toro

```
╔══════════════════════════════════════════╗
║  ← Nuevo Servicio               [3/4]    ║
╠══════════════════════════════════════════╣
║                                          ║
║  Selecciona el toro                      ║
║                                          ║
║  🔍 [Buscar toro...]                     ║
║                                          ║
║  ┌────────────────────────────────────┐  ║
║  │ ○ TORO-01 "El Campeón"            │  ║
║  │   Angus • 4 años • Activo          │  ║
║  │   Últimos servicios: 8             │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  ┌────────────────────────────────────┐  ║
║  │ ○ TORO-02 "El Raudo"              │  ║
║  │   Holstein • 3 años • Activo       │  ║
║  │   Últimos servicios: 12            │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  [← Anterior]           [Siguiente →]    ║
╚══════════════════════════════════════════╝
```

#### Paso 3b: Si IA - Código de Semen

```
╔══════════════════════════════════════════╗
║  ← Nuevo Servicio               [3/4]    ║
╠══════════════════════════════════════════╣
║                                          ║
║  Información del semen                   ║
║                                          ║
║  Código de semen *                       ║
║  [ABS-12345-HOL]                         ║
║                                          ║
║  Raza                                    ║
║  [Holstein ▼]                            ║
║                                          ║
║  Nombre del toro (opcional)              ║
║  [              ]                        ║
║                                          ║
║  Técnico responsable (opcional)          ║
║  [              ]                        ║
║                                          ║
║  Costo (opcional)                        ║
║  [       ] COP                           ║
║                                          ║
║  [← Anterior]           [Siguiente →]    ║
╚══════════════════════════════════════════╝
```

#### Paso 4: Confirmar y Notas

```
╔══════════════════════════════════════════╗
║  ← Nuevo Servicio               [4/4]    ║
╠══════════════════════════════════════════╣
║                                          ║
║  Confirmar información                   ║
║                                          ║
║  ┌────────────────────────────────────┐  ║
║  │ Hembra:      BOV-156               │  ║
║  │ Tipo:        IA                    │  ║
║  │ Semen:       ABS-12345-HOL         │  ║
║  │ Raza:        Holstein              │  ║
║  │ Fecha:       11 Mar 2026           │  ║
║  │ Técnico:     Dr. López             │  ║
║  │ Costo:       $50,000 COP           │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  Notas adicionales (opcional)            ║
║  ┌────────────────────────────────────┐  ║
║  │                                    │  ║
║  │                                    │  ║
║  │                                    │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  📅 Recordatorio automático:             ║
║  ☑️ Diagnóstico en 45 días (25 Abr)     ║
║                                          ║
║  [← Anterior]     [✓ Guardar Servicio]  ║
╚══════════════════════════════════════════╝
```

---

### Pantalla 4: Registrar Diagnóstico

```
╔══════════════════════════════════════════╗
║  ← Diagnóstico de Gestación     [1/2]    ║
╠══════════════════════════════════════════╣
║                                          ║
║  Servicio relacionado                    ║
║  ┌────────────────────────────────────┐  ║
║  │ BOV-156                            │  ║
║  │ IA • 11 Mar 2026 • Hace 50 días    │  ║
║  │ Semen: ABS-12345-HOL               │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  📅 Fecha del diagnóstico *              ║
║  [30/04/2026]                            ║
║                                          ║
║  Método utilizado *                      ║
║  ○ Palpación rectal                      ║
║  ● Ecografía                             ║
║  ○ Análisis de sangre                    ║
║  ○ Análisis de leche                     ║
║                                          ║
║  Resultado *                             ║
║  ┌────────────────────────────────────┐  ║
║  │         ✅ PREÑADA                 │  ║
║  │         [Seleccionar]              │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  ┌────────────────────────────────────┐  ║
║  │         ❌ VACÍA                   │  ║
║  │         [Seleccionar]              │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  ┌────────────────────────────────────┐  ║
║  │         ❓ DUDOSA                  │  ║
║  │    (Repetir en 15-30 días)         │  ║
║  │         [Seleccionar]              │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║                      [Siguiente →]       ║
╚══════════════════════════════════════════╝
```

Si el resultado es **PREÑADA**:

```
╔══════════════════════════════════════════╗
║  ← Diagnóstico de Gestación     [2/2]    ║
╠══════════════════════════════════════════╣
║                                          ║
║  ✅ Preñez confirmada                    ║
║                                          ║
║  Fecha probable de parto (FPP)           ║
║  ┌────────────────────────────────────┐  ║
║  │    🐄 15 Diciembre 2026             │  ║
║  │    (280 días desde servicio)        │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  Días de gestación estimados (opcional)  ║
║  [50] días                               ║
║                                          ║
║  Número de fetos (opcional)              ║
║  ○ 1   ○ 2 (gemelos)   ○ Desconocido    ║
║                                          ║
║  Complicaciones observadas               ║
║  ┌────────────────────────────────────┐  ║
║  │                                    │  ║
║  │                                    │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  Veterinario                             ║
║  [              ]                        ║
║                                          ║
║  📅 Recordatorio automático:             ║
║  ☑️ Alerta 7 días antes del parto       ║
║  ☑️ Secado 60 días antes (si lechera)   ║
║                                          ║
║  [← Anterior]       [✓ Guardar Diagnós]  ║
╚══════════════════════════════════════════╝
```

---

### Pantalla 5: Registrar Parto

```
╔══════════════════════════════════════════╗
║  ← Registrar Parto              [1/3]    ║
╠══════════════════════════════════════════╣
║                                          ║
║  Vaca que parió                          ║
║  ┌────────────────────────────────────┐  ║
║  │ BOV-023 "La Bonita"                │  ║
║  │ Holstein • FPP: Hoy                │  ║
║  │ Último servicio: 11 Mar 2026       │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  📅 Fecha y hora del parto *             ║
║  [11/03/2026]  [08:30 AM]                ║
║                                          ║
║  Tipo de parto *                         ║
║  ● Normal (sin asistencia)               ║
║  ○ Asistido (tracción/maniobra)          ║
║  ○ Cesárea                               ║
║  ○ Aborto                                ║
║  ○ Mortinato (cría muerta)               ║
║                                          ║
║  ¿Requirió asistencia?                   ║
║  ○ No                                    ║
║  ○ Sí (leve)                             ║
║  ○ Sí (moderada)                         ║
║  ○ Sí (severa)                           ║
║                                          ║
║                      [Siguiente →]       ║
╚══════════════════════════════════════════╝
```

#### Paso 2: Información de la(s) Cría(s)

```
╔══════════════════════════════════════════╗
║  ← Registrar Parto              [2/3]    ║
╠══════════════════════════════════════════╣
║                                          ║
║  Información de la cría                  ║
║                                          ║
║  Sexo *                                  ║
║  ○ Macho (♂)   ● Hembra (♀)              ║
║                                          ║
║  Estado *                                ║
║  ● Vivo y sano                           ║
║  ○ Vivo pero débil                       ║
║  ○ Muerto al nacer                       ║
║                                          ║
║  Peso al nacer (opcional)                ║
║  [35] kg                                 ║
║                                          ║
║  Vigor de la cría                        ║
║  ○ Fuerte (se paró en <30 min)           ║
║  ● Moderado (se paró en 30-60 min)       ║
║  ○ Débil (necesitó ayuda para pararse)   ║
║                                          ║
║  ¿Hubo gemelos?                          ║
║  ○ No   ○ Sí → [+ Agregar 2da cría]     ║
║                                          ║
║  [← Anterior]           [Siguiente →]    ║
╚══════════════════════════════════════════╝
```

#### Paso 3: Estado de la Madre y Confirmar

```
╔══════════════════════════════════════════╗
║  ← Registrar Parto              [3/3]    ║
╠══════════════════════════════════════════╣
║                                          ║
║  Estado de la madre *                    ║
║  ● Buen estado                           ║
║  ○ Regular                               ║
║  ○ Mal estado (requiere atención)        ║
║  ○ Muerta                                ║
║                                          ║
║  Complicaciones observadas               ║
║  ┌────────────────────────────────────┐  ║
║  │ Placenta retenida                  │  ║
║  │                                    │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  Resumen                                 ║
║  ┌────────────────────────────────────┐  ║
║  │ Madre:     BOV-023                 │  ║
║  │ Fecha:     11 Mar 2026, 08:30 AM   │  ║
║  │ Tipo:      Normal                  │  ║
║  │                                    │  ║
║  │ Cría:      Hembra, Viva            │  ║
║  │ Peso:      35 kg                   │  ║
║  │ Vigor:     Moderado                │  ║
║  │                                    │  ║
║  │ Madre:     Buen estado             │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  📄 IMPORTANTE:                          ║
║  Al guardar se creará automáticamente    ║
║  el registro del animalito:              ║
║                                          ║
║  • Identificador: CRIA-2026-001          ║
║  • Madre: BOV-023                        ║
║  • Padre: TORO-01 (del servicio)         ║
║                                          ║
║  [← Anterior]          [✓ Guardar Parto]║
╚══════════════════════════════════════════╝
```

---

### Pantalla 6: Detalle de Animal (Sección Reproductiva)

```
╔══════════════════════════════════════════╗
║  ← BOV-156                          ⋮    ║
╠══════════════════════════════════════════╣
║  [Foto]                                  ║
║  Holstein • Hembra • 3 años              ║
║  🟢 Activa                                ║
║                                          ║
║  📋 [General] [Salud] [🐄 Reproducción]  ║
╠══════════════════════════════════════════╣
║                                          ║
║  Estado Reproductivo                     ║
║  ┌────────────────────────────────────┐  ║
║  │       🟢 PREÑADA                   │  ║
║  │   Fecha Probable de Parto:         │  ║
║  │   15 Diciembre 2026 (45 días)      │  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  Métricas                                ║
║  • Días abiertos: 0 (actualmente preñada)║
║  • IEP promedio: 13.5 meses              ║
║  • Total de partos: 2                    ║
║  • Tasa de concepción: 67% (2 de 3)      ║
║                                          ║
║  Timeline Reproductivo                   ║
║  ┌────────────────────────────────────┐  ║
║  │ 💉 Diagnóstico • 30 Abr 2026       │  ║
║  │ ✅ Preñada • Ecografía             │  ║
║  │ FPP: 15 Dic 2026                   │  ║
║  │                                  [>]│  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  ┌────────────────────────────────────┐  ║
║  │ 🟢 Servicio • 11 Mar 2026          │  ║
║  │ IA • Semen: ABS-12345-HOL          │  ║
║  │ Técnico: Dr. López                 │  ║
║  │                                  [>]│  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  ┌────────────────────────────────────┐  ║
║  │ 🐄 Parto • 15 Dic 2025             │  ║
║  │ Hembra viva • 32 kg • Normal       │  ║
║  │ Cría: CRIA-2025-089                │  ║
║  │                                  [>]│  ║
║  └────────────────────────────────────┘  ║
║                                          ║
║  [Ver historial completo →]              ║
║                                          ║
║  [+ Nuevo Servicio]  [+ Diagnóstico]     ║
║                                          ║
╚══════════════════════════════════════════╝
```

---

## 7. 🎨 ESTRUCTURA VISUAL PREMIUM

### Paleta de Colores

#### Estados Reproductivos
```css
/* Preñada - Verde éxito */
--pregnant-bg: #F0FDF4;
--pregnant-border: #86EFAC;
--pregnant-text: #166534;
--pregnant-icon: #22C55E;

/* Vacía - Gris neutro */
--empty-bg: #F9FAFB;
--empty-border: #D1D5DB;
--empty-text: #4B5563;
--empty-icon: #9CA3AF;

/* Serviciada - Azul info */
--serviced-bg: #EFF6FF;
--serviced-border: #93C5FD;
--serviced-text: #1E40AF;
--serviced-icon: #3B82F6;

/* Próxima a parir - Naranja alerta */
--calving-bg: #FFF7ED;
--calving-border: #FDBA74;
--calving-text: #C2410C;
--calving-icon: #F97316;

/* Crítico (días abiertos >120) - Rojo */
--critical-bg: #FEF2F2;
--critical-border: #FCA5A5;
--critical-text: #991B1B;
--critical-icon: #EF4444;
```

#### Tipografía
```css
/* Headings */
--font-heading: 'Inter', -apple-system, sans-serif;
--heading-weight: 700;

/* Body */
--font-body: 'Inter', -apple-system, sans-serif;
--body-weight: 400;

/* Spacing */
--space-xs: 4px;
--space-sm: 8px;
--space-md: 16px;
--space-lg: 24px;
--space-xl: 32px;

/* Border radius */
--radius-sm: 8px;
--radius-md: 12px;
--radius-lg: 16px;

/* Shadows */
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px rgba(0, 0, 0, 0.07);
--shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
```

### Componentes Base

#### Card Component
```tsx
<div className="
  bg-white 
  rounded-lg 
  border border-gray-200 
  p-4 
  shadow-sm 
  hover:shadow-md 
  transition-shadow 
  duration-200
">
  {children}
</div>
```

#### Status Badge
```tsx
// Ejemplo: Preñada
<span className="
  inline-flex 
  items-center 
  gap-1.5 
  px-3 
  py-1.5 
  bg-green-50 
  text-green-700 
  border border-green-200 
  rounded-full 
  text-sm 
  font-medium
">
  <span className="w-2 h-2 bg-green-500 rounded-full" />
  Preñada
</span>
```

#### Action Button (FAB)
```tsx
<button className="
  fixed 
  bottom-6 
  right-6 
  w-14 
  h-14 
  bg-primary-500 
  text-white 
  rounded-full 
  shadow-lg 
  hover:shadow-xl 
  hover:bg-primary-600 
  active:scale-95 
  transition-all 
  duration-200 
  flex 
  items-center 
  justify-center
">
  <Plus className="w-6 h-6" />
</button>
```

### Animaciones

```css
/* Fade in */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.fade-in {
  animation: fadeIn 0.3s ease-out;
}

/* Slide up */
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.slide-up {
  animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Scale on tap */
.tap-scale {
  transition: transform 0.1s ease;
}

.tap-scale:active {
  transform: scale(0.97);
}
```

---

## 8. ⚠️ RIESGOS TÉCNICOS

### Riesgo 1: Cálculo Incorrecto de FPP (Fecha Probable de Parto)

**Descripción:**  
Gestación bovina promedio: 280 días, pero varía según raza y condiciones.

**Impacto:**  
- Alto: Partos desatendidos si FPP es incorrecta
- Alertas falsas

**Mitigación:**
```typescript
// Gestación por raza (días)
const GESTATION_PERIODS = {
  Holstein: 279,
  Jersey: 279,
  Angus: 283,
  Brahman: 292,
  DEFAULT: 280
}

// Agregar margen de error en alertas
const alertWindow = {
  early: -10,  // 10 días antes de FPP
  late: +5     // 5 días después de FPP
}
```

✅ **Plan B:** Permitir ajuste manual de FPP por el usuario

---

### Riesgo 2: Servicios Duplicados (Misma Hembra en <21 días)

**Descripción:**  
Ciclo estral bovino: 21 días. Registrar 2 servicios en <21 días probablemente sea error.

**Impacto:**  
- Medio: Datos sucios, métricas incorrectas

**Mitigación:**
```typescript
// Validación antes de crear servicio
const lastService = await getLastService(femaleId)
if (lastService) {
  const daysSinceLastService = differenceInDays(
    new Date(serviceDate),
    parseISO(lastService.eventDate)
  )
  
  if (daysSinceLastService < 21) {
    // Mostrar warning modal
    return {
      warning: true,
      message: `Último servicio hace ${daysSinceLastService} días. ¿Confirmar?`
    }
  }
}
```

✅ **Plan B:** No bloquear, solo advertir con modal de confirmación

---

### Riesgo 3: Auto-creación de Animales con IDs Duplicados

**Descripción:**  
Al registrar partos gemelos o múltiples partos simultáneos, puede haber colisión de IDs.

**Impacto:**  
- Alto: Pérdida de datos, inconsistencias

**Mitigación:**
```typescript
// Generador de ID con timestamp + aleatorio
async function generateCalfIdentifier(birthDate: string): Promise<string> {
  const year = format(parseISO(birthDate), 'yyyy')
  const timestamp = Date.now().toString(36) // Base36
  const random = Math.random().toString(36).substring(2, 6) // 4 chars
  
  const identifier = `CRIA-${year}-${timestamp}${random}`.toUpperCase()
  
  // Verificar unicidad
  const exists = await getAnimalByIdentifier(identifier)
  if (exists) {
    // Recursivo con nuevo random
    return generateCalfIdentifier(birthDate)
  }
  
  return identifier
}
```

✅ **Plan B:** UUID si el sistema anterior falla

---

### Riesgo 4: Diagnósticos Muy Tempranos (<25 días)

**Descripción:**  
Diagnóstico de preñez confiable solo después de 25-30 días post-servicio.

**Impacto:**  
- Medio: Diagnósticos falsos positivos/negativos

**Mitigación:**
```typescript
// Validación estricta
const MIN_DAYS_FOR_DIAGNOSIS = 25
const MAX_DAYS_FOR_DIAGNOSIS = 90

const daysSince = differenceInDays(diagnosisDate, serviceDate)

if (daysSince < MIN_DAYS_FOR_DIAGNOSIS) {
  throw new Error(`Diagnóstico muy temprano. Mínimo ${MIN_DAYS_FOR_DIAGNOSIS} días.`)
}

if (daysSince > MAX_DAYS_FOR_DIAGNOSIS) {
  // Warning, no error
  console.warn('⚠️ Diagnóstico tardío. Riesgo de aborto no detectado.')
}
```

✅ **Plan B:** Permitir forzar diagnóstico temprano con nota obligatoria

---

### Riesgo 5: Performance con Miles de Eventos

**Descripción:**  
Un hato de 500 vacas × 3 eventos/año = 1,500 eventos/año.  
En 5 años = 7,500 eventos.

**Impacto:**  
- Alto: Queries lentos, UI lag

**Mitigación:**
```typescript
// 1. Paginación obligatoria
const DEFAULT_PAGE_SIZE = 50
const MAX_PAGE_SIZE = 200

// 2. Índices en Amplify DataStore
@index(name: 'byAnimal', fields: ['animalId', 'eventDate'])
@index(name: 'byType', fields: ['type', 'eventDate'])
@index(name: 'byDate', fields: ['eventDate'])

// 3. Filtrar por rango de fechas
const events = await getReproductiveEvents({
  fromDate: startOfYear(new Date()),
  toDate: endOfYear(new Date())
})

// 4. Caché agresivo en React Query
queryClient.setQueryData(['events', filters], data, {
  staleTime: 60_000, // 1 minuto
  cacheTime: 300_000 // 5 minutos
})
```

✅ **Plan B:** Backend job diario para pre-calcular métricas y guardar en tabla separada

---

### Riesgo 6: Timezone Issues (Fecha de Parto)

**Descripción:**  
Partos nocturnos pueden cambiar de fecha según timezone del dispositivo.

**Impacto:**  
- Medio: Métricas incorrectas, FPP mal calculada

**Mitigación:**
```typescript
// SIEMPRE usar ISO strings con timezone
const birthTimestamp = new Date(
  dateValue + 'T' + timeValue + ':00.000Z'
).toISOString()

// Mostrar en timezone local pero almacenar en UTC
import { formatInTimeZone } from 'date-fns-tz'

const localDate = formatInTimeZone(
  parseISO(birth.eventDate),
  'America/Bogota',
  'dd/MM/yyyy HH:mm'
)
```

✅ **Plan B:** Permitir editar fecha/hora después si se detecta error

---

## 🎯 CONCLUSIÓN

### Prioridades de Implementación

**Sprint 1 (Core - 2 semanas):**
1. ✅ Dashboard reproductivo
2. ✅ Registro de servicios (wizard)
3. ✅ Lista de hembras con estados
4. ✅ Tipos y servicios base

**Sprint 2 (Diagnóstico - 1.5 semanas):**
5. ✅ Registro de diagnósticos
6. ✅ Cálculo de FPP automático
7. ✅ Alertas de diagnósticos vencidos

**Sprint 3 (Partos - 1.5 semanas):**
8. ✅ Registro de partos (wizard)
9. ✅ Auto-creación de crías
10. ✅ Vinculación genealógica

**Sprint 4 (Timeline y Métricas - 1 semana):**
11. ✅ Timeline reproductivo por animal
12. ✅ Cálculo de métricas (IEP, días abiertos, tasa concepción)
13. ✅ Calendario reproductivo
14. ✅ Alertas de partos próximos

**Total: ~6 semanas para MVP completo**

---

### Métricas de Éxito

**Técnicas:**
- ✅ Tasa de error <1% en cálculo de FPP
- ✅ Tiempo de carga <2s para dashboard
- ✅ Soporte offline básico (guardar en cola)

**Negocio:**
- 🎯 Reducir IEP promedio de 16 a 13 meses (20% mejora)
- 🎯 Reducir días abiertos de 120 a 90 (25% mejora)
- 🎯 Aumentar tasa de concepción de 50% a 65%
- 🎯 Reducir mortalidad de crías de 10% a 5%

**User Experience:**
- 📱 Registro de servicio en <2 minutos
- 📱 Registro de parto en <3 minutos
- 📱 NPS >8/10

---

**Documento aprobado para iniciar implementación** ✅  
**Fecha de aprobación:** 11 de marzo de 2026  
**Próximo paso:** Generar estructura de código → tipos → servicios → UI
