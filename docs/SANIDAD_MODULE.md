# Módulo de Sanidad - Análisis Completo

**Versión:** 1.0  
**Fecha:** Marzo 2026  
**Autor:** Equipo Hatomi

---

## 1. Objetivo del Módulo

### Propósito Principal
Gestionar integralmente la **salud y bienestar** del ganado mediante el registro, seguimiento y planificación de todos los eventos sanitarios, tratamientos médicos y protocolos preventivos.

### Objetivos Específicos
1. **Registro Digital Completo**: Documentar todos los eventos sanitarios (vacunación, desparasitación, tratamientos, diagnósticos)
2. **Prevención Proactiva**: Sistema de alertas y calendario para tratamientos preventivos programados
3. **Trazabilidad Médica**: Historial sanitario completo de cada animal desde su ingreso
4. **Cumplimiento Normativo**: Asegurar compliance con regulaciones sanitarias y períodos de retiro
5. **Optimización de Costos**: Control de inventario de medicamentos y análisis de gasto sanitario
6. **Decisiones Basadas en Datos**: Reportes de incidencia, efectividad de tratamientos y salud del hato

### Métricas de Éxito
- ✅ Reducción de mortalidad por enfermedades prevenibles en 40%
- ✅ 100% de cumplimiento en calendario de vacunación
- ✅ Tiempo de registro de evento sanitario < 90 segundos
- ✅ Alertas anticipadas con 7+ días de antelación
- ✅ Visibilidad completa de animales en período de retiro

---

## 2. Problema que Resuelve

### Dolor #1: Falta de Trazabilidad Sanitaria
**Situación Actual:**
- Registros en papel o Excel desorganizados
- Falta historial médico consolidado por animal
- Imposible rastrear efectividad de tratamientos
- Pérdida de información al cambiar de mayoral

**Consecuencias:**
- Re-tratamiento innecesario de animales
- Violación de períodos de retiro (pérdida económica)
- Imposibilidad de auditoría sanitaria
- No se detectan patrones de enfermedad

**Solución MVP:**
- Base de datos centralizada de eventos sanitarios
- Historial médico completo por animal
- Búsqueda rápida por tipo de evento, fecha, producto
- Auditoría automática de todos los cambios

### Dolor #2: Calendario Preventivo Desorganizado
**Situación Actual:**
- Vacunaciones olvidadas o retrasadas
- No hay sistema de recordatorios
- Planificación manual propensa a errores
- Pérdida de vacunas por vencimiento

**Consecuencias:**
- Brotes de enfermedades prevenibles
- Multas por incumplimiento normativo
- Costos reactivos vs preventivos (3-5x más caro)
- Estrés operacional del equipo

**Solución MVP:**
- Calendario de eventos futuros programados
- Notificaciones push 7 días antes
- Protocolos sanitarios predefinidos
- Auto-programación de dosis de refuerzo

### Dolor #3: No Hay Control de Períodos de Retiro
**Situación Actual:**
- Venta accidental de animales en retiro
- Pérdida de certificación orgánica
- Multas sanitarias severas
- No se respetan tiempos de espera para leche/carne

**Consecuencias:**
- Pérdidas económicas directas (decomiso de producto)
- Daño reputacional irreparable
- Problemas legales y multas
- Pérdida de clientes premium

**Solución MVP:**
- Cálculo automático de período de retiro
- Bandera visual en animales en retiro
- Bloqueo de movimientos de venta durante retiro
- Contador de días restantes en tiempo real

### Dolor #4: Gestión de Medicamentos Caótica
**Situación Actual:**
- No hay inventario de medicamentos
- Vencimiento de productos costosos
- Compras de emergencia (sobreprecio 30-50%)
- No se registra lote ni proveedor

**Consecuencias:**
- Desperdicio de medicamentos (15-25% del presupuesto)
- Falta de insumos en momentos críticos
- Imposibilidad de rastrear origen en caso de problema
- No hay análisis de ROI por producto

**Solución MVP:**
- Catálogo de productos médicos con datos clave
- Registro de lote, fecha de aplicación y proveedor
- Alertas de stock bajo
- Reporte de uso por producto y costo total

---

## 3. Alcance MVP

### ✅ Incluido en MVP

#### Eventos Sanitarios
- **Vacunación**: registro de vacuna aplicada, dosis, lote, próxima dosis
- **Desparasitación**: registro de antiparasitario, vía de aplicación, retiro
- **Tratamiento**: registro de enfermedad, diagnóstico, medicamento, evolución
- **Diagnóstico**: registro de examen, resultado, veterinario responsable
- **Otros Eventos**: cirugías, revisiones, muestras de laboratorio

#### Gestión de Calendario
- Lista de eventos futuros (próximos 30 días)
- Eventos vencidos (alerta roja)
- Marcar evento como completado
- Reprogramar evento futuro

#### Historial por Animal
- Timeline completo de eventos sanitarios
- Filtros por tipo de evento
- Búsqueda por diagnóstico o medicamento
- Estado actual de salud

#### Períodos de Retiro
- Cálculo automático según tipo de tratamiento
- Badge visual en listado de animales
- Contador de días restantes
- Alerta al intentar vender animal en retiro

#### Protocolos Sanitarios
- Plantillas predefinidas (calendario vacunal, desparasitación trimestral)
- Aplicación masiva a grupo de animales
- Programación automática de dosis subsecuentes

### ❌ Excluido del MVP (Fase 2)

- Integración con laboratorios externos
- Prescripciones electrónicas
- Análisis predictivo de enfermedades con IA
- Integración con dispositivos IoT (termómetros, collares)
- Gestión completa de inventario de medicamentos con entrada/salida
- Reportes avanzados de costos y ROI
- Fotos de lesiones o heridas
- Firma digital de veterinario
- Exportación a formatos regulatorios oficiales
- Gestión de cuarentena por enfermedad contagiosa

---

## 4. Entidades Involucradas

### 4.1 Entidad Principal: HealthEvent

```typescript
interface HealthEvent {
  // Identificación
  id: string
  companyId: string
  animalId: string               // Animal tratado
  animalIdentifier: string       // Denormalizado para búsqueda
  animalName?: string
  
  // Tipo de Evento
  type: HealthEventType          // VACCINATION, DEWORMING, TREATMENT, DIAGNOSIS, OTHER
  category: HealthCategory       // PREVENTIVE, CURATIVE, DIAGNOSTIC
  
  // Detalles del Evento
  eventDate: string              // ISO date - cuándo ocurrió
  title: string                  // Ej: "Vacuna Fiebre Aftosa"
  description?: string           // Detalles adicionales
  
  // Producto/Medicamento (si aplica)
  productId?: string
  productName?: string
  dosage?: string                // Ej: "5 ml", "1 tableta"
  applicationRoute?: ApplicationRoute // INJECTABLE, ORAL, TOPICAL, etc.
  batchNumber?: string           // Número de lote del producto
  
  // Diagnóstico/Enfermedad (si aplica)
  diagnosis?: string             // Nombre de la enfermedad
  severity?: Severity            // MILD, MODERATE, SEVERE, CRITICAL
  
  // Período de Retiro
  withdrawalPeriod?: number      // Días de retiro requeridos
  withdrawalEndDate?: string     // ISO date - cuándo termina el retiro
  
  // Personal Responsable
  appliedBy: string              // Usuario que registró
  appliedByName?: string
  veterinarianName?: string      // Si fue atendido por veterinario externo
  veterinarianLicense?: string
  
  // Seguimiento
  status: HealthEventStatus      // PENDING, COMPLETED, CANCELLED
  nextDoseDate?: string          // ISO date - para vacunas con refuerzos
  followUpRequired: boolean
  followUpDate?: string          // ISO date
  
  // Costos
  cost?: number                  // Costo total del tratamiento
  currency?: string              // Ej: "USD", "COP"
  
  // Resultados (para diagnósticos)
  labResults?: string            // Resultado de examen
  labResultsFile?: string        // S3 URL del PDF/imagen
  
  // Metadata
  notes?: string                 // Observaciones adicionales
  attachments?: string[]         // S3 URLs de fotos/documentos
  createdAt: string
  updatedAt: string
  createdBy: string
}
```

### 4.2 Entidad: MedicalProduct

```typescript
interface MedicalProduct {
  id: string
  companyId: string
  
  // Información Básica
  name: string                   // Nombre comercial
  activeIngredient?: string      // Principio activo
  type: ProductType              // VACCINE, ANTIBIOTIC, ANTIPARASITIC, VITAMIN, OTHER
  
  // Aplicación
  defaultDosage?: string         // Ej: "1 ml/10 kg"
  applicationRoute?: ApplicationRoute
  
  // Retiro
  withdrawalPeriodMeat?: number  // Días de retiro para carne
  withdrawalPeriodMilk?: number  // Días de retiro para leche
  
  // Inventario (básico para MVP)
  manufacturer?: string
  currentStock?: number
  unit?: string                  // Ej: "ml", "tabletas", "dosis"
  
  // Metadata
  isActive: boolean
  createdAt: string
  updatedAt: string
}
```

### 4.3 Entidad: HealthProtocol

```typescript
interface HealthProtocol {
  id: string
  companyId: string
  
  // Información
  name: string                   // Ej: "Protocolo de Vacunación Bovinos"
  description?: string
  category: HealthCategory
  
  // Programa de Eventos
  events: ProtocolEvent[]        // Lista de eventos a ejecutar
  
  // Aplicabilidad
  targetSpecies?: string[]       // A qué especies aplica
  targetAge?: {                  // Edad objetivo
    min?: number                 // Mínimo en meses
    max?: number                 // Máximo en meses
  }
  
  // Frecuencia
  frequency?: string             // Ej: "Cada 6 meses", "Anual"
  
  // Metadata
  isActive: boolean
  createdAt: string
  updatedAt: string
  createdBy: string
}

interface ProtocolEvent {
  order: number                  // Orden de ejecución
  dayOffset: number              // Días desde el inicio (0 = día 1)
  type: HealthEventType
  title: string
  productId?: string
  dosage?: string
  notes?: string
}
```

### 4.4 Entidad: ScheduledEvent (Eventos Futuros)

```typescript
interface ScheduledEvent {
  id: string
  companyId: string
  
  // Relaciones
  animalId: string
  animalIdentifier: string
  healthEventId?: string         // Si es continuación de un evento
  protocolId?: string            // Si viene de un protocolo
  
  // Evento
  type: HealthEventType
  title: string
  description?: string
  productId?: string
  
  // Programación
  scheduledDate: string          // ISO date - cuándo debe realizarse
  dueDate: string                // ISO date - fecha límite (scheduledDate + 7 días)
  
  // Estado
  status: ScheduledEventStatus   // PENDING, COMPLETED, OVERDUE, CANCELLED
  completedAt?: string
  completedHealthEventId?: string // ID del evento creado al completar
  
  // Metadata
  createdAt: string
  updatedAt: string
  createdBy: string
}
```

---

## 5. Estados y Reglas de Negocio

### RN-01: Registro de Evento Sanitario
**Regla:** Todo evento sanitario debe tener mínimo: animal, tipo, fecha, título.  
**Validación:**
- `animalId`: obligatorio, debe existir en la BD
- `type`: obligatorio
- `eventDate`: obligatorio, no puede ser futuro (excepto eventos programados)
- `title`: obligatorio, mínimo 3 caracteres

### RN-02: Cálculo de Período de Retiro
**Regla:** Si se registra un evento con producto que tiene período de retiro, calcular automáticamente `withdrawalEndDate`.  
**Cálculo:** `withdrawalEndDate = eventDate + withdrawalPeriod (days)`  
**Validación:**
- El período más largo prevalece (carne vs leche)
- Para productos sin retiro, no se establece

### RN-03: Animales en Retiro
**Regla:** Un animal está en retiro si tiene `withdrawalEndDate > fecha_actual`.  
**Restricciones:**
- Badge rojo "EN RETIRO" en listado de animales
- Bloqueo suave en movimientos de tipo "VENTA" (alerta al usuario)
- Mostrar contador de días restantes

### RN-04: Eventos Futuros (Scheduled)
**Regla:** Eventos programados pasan a "OVERDUE" si `fecha_actual > dueDate`.  
**Estados:**
- `PENDING`: scheduled_date en el futuro
- `OVERDUE`: fecha_actual > due_date y no completado
- `COMPLETED`: marcado como completado
- `CANCELLED`: usuario canceló el evento

### RN-05: Protocolos - Dosis de Refuerzo
**Regla:** Vacunas con refuerzo programan automáticamente el próximo evento.  
**Implementación:**
- Al registrar evento de vacunación, si tiene `nextDoseDate`, crear `ScheduledEvent`
- El `ScheduledEvent` referencia el `healthEventId` original

### RN-06: Validación de Duplicados
**Regla:** Alertar si existe un evento similar en los últimos 30 días.  
**Similar = mismo animal + mismo tipo + mismo producto + misma fecha (±3 días)**  
**Acción:** Mostrar advertencia, permitir continuar si el usuario confirma

### RN-07: Severidad de Diagnóstico
**Regla:** Eventos de tipo DIAGNOSIS con severity CRITICAL o SEVERE requieren seguimiento obligatorio.  
**Validación:**
- `followUpRequired`: automáticamente `true`
- `followUpDate`: obligatorio (dentro de 7 días)

### RN-08: Permisos de Edición
**Regla:** Solo eventos creados en las últimas 24 horas pueden editarse.  
**Excepción:** Usuarios con rol "veterinario" o "admin" pueden editar cualquier evento.  
**Inmutable:** `id`, `companyId`, `createdAt`, `createdBy`

### RN-09: Cancelación de Eventos Programados
**Regla:** Eventos programados solo pueden cancelarse si están en estado PENDING.  
**Consecuencia:** Al cancelar, se registra auditoría de quién y por qué.

### RN-10: Asociación con Protocolos
**Regla:** Al aplicar un protocolo a un grupo de animales, se crean N scheduled_events (uno por animal, por cada evento del protocolo).  
**Validación:**
- El animal debe cumplir con `targetSpecies` y `targetAge` del protocolo
- No crear eventos duplicados si ya existen para esa fecha

---

## 6. Diseño UX Mobile-First

### Pantalla 1: Dashboard de Sanidad

```
┌─────────────────────────────────────────┐
│ ← Sanidad                      🔔 👤  │
├─────────────────────────────────────────┤
│                                         │
│ ┌────────┐ ┌────────┐ ┌────────┐      │
│ │ 🩺 12  │ │ ⚠️ 3   │ │ 💊 5   │      │
│ │ Hoy    │ │ Vencido│ │ Retiro │      │
│ └────────┘ └────────┘ └────────┘      │
│                                         │
│ ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓  │
│ ┃      Próximos Eventos (30d)      ┃  │
│ ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛  │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ ⚠️ VENCIDO - Hace 2 días         │  │
│ │ 💉 Vacuna Rabia                  │  │
│ │ 🐄 BOV-023 • Luna                │  │
│ │ [Marcar Completado]              │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ 📅 Mañana                        │  │
│ │ 🪱 Desparasitación                │  │
│ │ 🐄 BOV-045 • Torito              │  │
│ │ Producto: Ivermectina            │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ 📅 En 5 días                     │  │
│ │ 💉 Refuerzo Aftosa (2da dosis)   │  │
│ │ 🐄 BOV-067 • Margarita           │  │
│ └───────────────────────────────────┘  │
│                                         │
│ [Ver Calendario Completo]             │
│                                         │
│ ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓  │
│ ┃      Historial Reciente          ┃  │
│ ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛  │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ Hace 3 horas                     │  │
│ │ 💊 Tratamiento - Mastitis        │  │
│ │ 🐄 BOV-089 • Estrella            │  │
│ │ 💵 $45.000                       │  │
│ │ 🔴 Retiro: 7 días                │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ Hoy 08:30                        │  │
│ │ 💉 Vacunación - Fiebre Aftosa    │  │
│ │ 🐄 BOV-012 • 15 animales más     │  │
│ │ Protocolo: Vacunación Anual      │  │
│ └───────────────────────────────────┘  │
│                                         │
└─────────────────────────────────────────┘
   [➕ Botón FAB: Nuevo Evento]
```

### Pantalla 2: Historial Sanitario por Animal

```
┌─────────────────────────────────────────┐
│ ← BOV-023 • Luna                  ⚙️  │
├─────────────────────────────────────────┤
│ 🟢 Saludable                            │
│ Último evento: Hace 5 días              │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 🔍 Buscar eventos...                │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌───┬───┬───┬───┬───┬────┐            │
│ │Tod│💉 │🪱 │💊 │🩺 │Otro│            │
│ └───┴───┴───┴───┴───┴────┘            │
│                                         │
│ ─────  MARZO 2026  ─────               │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ 6 Mar • Hace 5 días              │  │
│ │ 💉 Vacunación                    │  │
│ │ Vacuna Fiebre Aftosa             │  │
│ │ Dosis: 2 ml | Lote: A2334        │  │
│ │ Por: Juan Pérez                  │  │
│ │ 📅 Próxima dosis: 6 Jun 2026     │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ 1 Mar • Hace 10 días             │  │
│ │ 🪱 Desparasitación               │  │
│ │ Ivermectina 1% - 10 ml           │  │
│ │ Vía: Inyectable subcutánea       │  │
│ │ 🔴 Retiro carne: 35 días         │  │
│ │ Por: Carlos Ruiz                 │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ─────  FEBRERO 2026  ─────             │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ 20 Feb                           │  │
│ │ 💊 Tratamiento - Cojera          │  │
│ │ Severidad: 🟡 Moderada           │  │
│ │ Diagnóstico: Pododermatitis      │  │
│ │ Medicamento: Penicilina G        │  │
│ │ Evolución: Favorable             │  │
│ │ Vet: Dr. Sánchez (Lic #1234)    │  │
│ │ 💵 Costo: $65.000                │  │
│ │ 📋 Seguimiento: 27 Feb ✅        │  │
│ └───────────────────────────────────┘  │
│                                         │
│ [Ver todos los eventos (24)]           │
│                                         │
└─────────────────────────────────────────┘
```

### Pantalla 3: Registro de Nuevo Evento (Wizard 3 Pasos)

**Paso 1: Tipo y Animal**
```
┌─────────────────────────────────────────┐
│ ← Nuevo Evento Sanitario         [1/3] │
├─────────────────────────────────────────┤
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ ████████████░░░░░░░░░░░░░░░░░░░░░ 33%  │
│                                         │
│ Tipo de Evento ⚡                       │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ ✅ 💉 Vacunación                 │  │
│ │    Aplicación de vacuna          │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │    🪱 Desparasitación            │  │
│ │    Control de parásitos          │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │    💊 Tratamiento                │  │
│ │    Enfermedad o lesión           │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │    🩺 Diagnóstico                │  │
│ │    Examen o chequeo              │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │    📋 Otro Evento                │  │
│ │    Cirugía, revisión, etc.       │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ─────────────────────────────────────  │
│                                         │
│ 🐄 Seleccionar Animal(es)               │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 🔍 Buscar por identificador...      │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ □ Aplicar a múltiples animales         │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ ✓ BOV-023 • Luna                 │  │
│ │   Brahman • Hembra • 3 años      │  │
│ │   📍 Potrero Norte               │  │
│ └───────────────────────────────────┘  │
│                                         │
│              [Siguiente >]              │
└─────────────────────────────────────────┘
```

**Paso 2: Detalles del Evento**
```
┌─────────────────────────────────────────┐
│ ← Nuevo Evento Sanitario         [2/3] │
├─────────────────────────────────────────┤
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ ████████████████████░░░░░░░░░░░░░ 66%  │
│                                         │
│ 💉 Vacunación • BOV-023 • Luna         │
│                                         │
│ 📅 Fecha del Evento                     │
│ ┌─────────────────────────────────────┐ │
│ │ 📆 11 Mar 2026        ⏰ 10:30     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ 📝 Título del Evento *                  │
│ ┌─────────────────────────────────────┐ │
│ │ Vacuna Fiebre Aftosa                │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ 💊 Producto Aplicado                    │
│ ┌─────────────────────────────────────┐ │
│ │ 🔍 Buscar o crear producto...       │ │
│ │                                     │ │
│ │ • Aftosa BioVac (Vacuna)            │ │
│ │ • Aftopor (Vacuna)                  │ │
│ │ + Crear nuevo producto              │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ 💉 Dosis Aplicada                       │
│ ┌─────────────┬───────────────────────┐ │
│ │ 2           │ ml ▼                  │ │
│ └─────────────┴───────────────────────┘ │
│                                         │
│ 🏭 Número de Lote (Opcional)            │
│ ┌─────────────────────────────────────┐ │
│ │ A2334-2026                          │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ 🩹 Vía de Aplicación                    │
│ ┌─────────────────────────────────────┐ │
│ │ Inyectable Intramuscular ▼          │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ 📅 Próxima Dosis (Refuerzo)             │
│ ┌─────────────────────────────────────┐ │
│ │ ☑ Programar próxima dosis           │ │
│ │ 📆 11 Jun 2026 (en 3 meses)         │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ 💰 Costo Total (Opcional)               │
│ ┌───────┬─────────────────────────────┐ │
│ │ 25000 │ COP ▼                       │ │
│ └───────┴─────────────────────────────┘ │
│                                         │
│         [< Atrás]   [Siguiente >]       │
└─────────────────────────────────────────┘
```

**Paso 3: Confirmación y Notas**
```
┌─────────────────────────────────────────┐
│ ← Nuevo Evento Sanitario         [3/3] │
├─────────────────────────────────────────┤
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ ████████████████████████████████ 100%   │
│                                         │
│ 📋 Resumen del Evento                   │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ 💉 Vacunación                    │  │
│ │ Vacuna Fiebre Aftosa             │  │
│ │                                  │  │
│ │ 🐄 Animal                        │  │
│ │ BOV-023 • Luna                   │  │
│ │                                  │  │
│ │ 📅 Fecha                         │  │
│ │ 11 Mar 2026 10:30                │  │
│ │                                  │  │
│ │ 💊 Producto                      │  │
│ │ Aftosa BioVac                    │  │
│ │ Dosis: 2 ml • Lote: A2334-2026   │  │
│ │ Vía: Inyectable IM               │  │
│ │                                  │  │
│ │ 💰 Costo                         │  │
│ │ $25.000 COP                      │  │
│ │                                  │  │
│ │ 📅 Próxima Dosis                 │  │
│ │ 11 Jun 2026 (programada)         │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ⚠️ Información Importante               │
│ ┌─────────────────────────────────────┐ │
│ │ ⏰ Período de Retiro                │ │
│ │ No aplicable (vacuna preventiva)    │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ 📝 Observaciones (Opcional)             │
│ ┌─────────────────────────────────────┐ │
│ │                                     │ │
│ │ Animal presentaba buen estado...    │ │
│ │                                     │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ 📎 Adjuntar Archivos (Opcional)         │
│ [📷 Foto] [📄 Documento]                │
│                                         │
│                                         │
│         [< Atrás]   [Registrar]         │
└─────────────────────────────────────────┘
```

### Pantalla 4: Calendario de Eventos Programados

```
┌─────────────────────────────────────────┐
│ ← Calendario Sanitario            📋  │
├─────────────────────────────────────────┤
│   [Mes ▼]  [< Mar 2026 >]  [Filtros]  │
│                                         │
│ ┌───┬───┬───┬───┬───┬───┬───┐         │
│ │ D │ L │ M │ M │ J │ V │ S │         │
│ ├───┼───┼───┼───┼───┼───┼───┤         │
│ │   │   │   │   │   │ 1 │ 2 │         │
│ ├───┼───┼───┼───┼───┼───┼───┤         │
│ │ 3 │ 4 │ 5 │ 6 │ 7 │ 8 │ 9 │         │
│ │   │   │   │🩺│   │   │   │         │
│ ├───┼───┼───┼───┼───┼───┼───┤         │
│ │10 │11*│12 │13 │14 │15 │16 │         │
│ │   │HOY│💉 │🪱 │   │   │   │         │
│ │   │   │(2)│   │   │   │   │         │
│ ├───┼───┼───┼───┼───┼───┼───┤         │
│ │17 │18 │19 │20 │21 │22 │23 │         │
│ │   │   │   │⚠️ │   │   │   │         │
│ │   │   │   │(1)│   │   │   │         │
│ └───┴───┴───┴───┴───┴───┴───┘         │
│                                         │
│ • Punto verde = Eventos pendientes      │
│ • ⚠️ Triángulo rojo = Eventos vencidos │
│                                         │
│ ─────  Eventos del día 12  ─────       │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ 💉 Vacunación                    │  │
│ │ Vacuna Rabia • BOV-034           │  │
│ │ [Completar] [Detalles]           │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ 💉 Refuerzo Aftosa (2da)         │  │
│ │ 8 animales programados           │  │
│ │ [Ver Lista] [Completar Todos]    │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ─────  Eventos Vencidos (3)  ─────     │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ ⚠️ VENCIDO - Hace 2 días         │  │
│ │ 🪱 Desparasitación               │  │
│ │ BOV-089 • Potrero Sur            │  │
│ │ [Completar Ahora] [Reprogramar]  │  │
│ └───────────────────────────────────┘  │
│                                         │
└─────────────────────────────────────────┘
```

### Pantalla 5: Aplicar Protocolo Sanitario

```
┌─────────────────────────────────────────┐
│ ← Aplicar Protocolo                   │
├─────────────────────────────────────────┤
│                                         │
│ 📋 Seleccionar Protocolo                │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ ✅ Protocolo de Vacunación Anual │  │
│ │    7 eventos • Preventivo         │  │
│ │    📅 Duración: 12 meses          │  │
│ │    [Ver Detalle ▼]                │  │
│ │                                   │  │
│ │    1️⃣ Día 0: Aftosa (1ra dosis)  │  │
│ │    2️⃣ Día 30: Aftosa (refuerzo)  │  │
│ │    3️⃣ Día 60: Rabia               │  │
│ │    4️⃣ Día 90: Carbón Sintomático │  │
│ │    5️⃣ Día 180: Desparasitación   │  │
│ │    ...                            │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │    Protocolo Desparasitación     │  │
│ │    Trimestral                    │  │
│ │    4 eventos • Preventivo        │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ─────────────────────────────────────  │
│                                         │
│ 🐄 Animales a Incluir                   │
│                                         │
│ ○ Todos los animales activos (156)     │
│ ○ Solo hembras en edad reproductiva    │
│ ● Solo animales en Potrero Norte (23)  │
│ ○ Selección manual                     │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ ⚠️ Filtro aplicado                  │ │
│ │ 23 animales cumplen requisitos      │ │
│ │ [Ver Lista]                         │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ 📅 Fecha de Inicio                      │
│ ┌─────────────────────────────────────┐ │
│ │ 📆 15 Mar 2026                      │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ✅ Vista Previa                         │
│ Se programarán 161 eventos (7 x 23)     │
│ Último evento: 15 Mar 2027              │
│                                         │
│             [Aplicar Protocolo]         │
│                                         │
└─────────────────────────────────────────┘
```

### Pantalla 6: Animales en Período de Retiro

```
┌─────────────────────────────────────────┐
│ ← Animales en Retiro              🔴  │
├─────────────────────────────────────────┤
│ ⚠️ IMPORTANTE: No vender estos animales │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 🔍 Buscar animal...                 │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ Ordenar: [Días Restantes ▼]            │
│                                         │
│ ─────  5 ANIMALES EN RETIRO  ─────     │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ 🔴 RETIRO - 7 días restantes     │  │
│ │ BOV-089 • Estrella               │  │
│ │ 💊 Mastitis (Penicilina)         │  │
│ │ Aplicado: 4 Mar 2026             │  │
│ │ Termina: 18 Mar 2026             │  │
│ │ ━━━━━━━━━━━━━━━ 60%             │  │
│ │ [Ver Historial]                  │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ 🔴 RETIRO - 12 días restantes    │  │
│ │ BOV-045 • Torito                 │  │
│ │ 🪱 Desparasitación (Ivermectina) │  │
│ │ Aplicado: 1 Mar 2026             │  │
│ │ Termina: 23 Mar 2026             │  │
│ │ ━━━━━━━━━━━━━━━ 35%             │  │
│ │ [Ver Historial]                  │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ 🟡 RETIRO - 28 días restantes    │  │
│ │ BOV-012 • 3 animales más         │  │
│ │ 💊 Tratamiento grupal            │  │
│ │ Aplicado: 28 Feb 2026            │  │
│ │ Termina: 8 Abr 2026              │  │
│ │ [Ver Grupo]                      │  │
│ └───────────────────────────────────┘  │
│                                         │
│ 📊 Estadísticas                         │
│ • Retiro de carne: 5 animales           │
│ • Retiro de leche: 2 animales           │
│ • Pérdida estimada: $850.000            │
│                                         │
└─────────────────────────────────────────┘
```

---

## 7. Estructura Visual Premium

### Paleta de Colores por Tipo de Evento

```css
/* Vacunación */
--vaccination-primary: #8B5CF6    /* Violeta */
--vaccination-light: #EDE9FE
--vaccination-dark: #6D28D9

/* Desparasitación */
--deworming-primary: #F59E0B      /* Ámbar */
--deworming-light: #FEF3C7
--deworming-dark: #D97706

/* Tratamiento */
--treatment-primary: #EF4444      /* Rojo */
--treatment-light: #FEE2E2
--treatment-dark: #DC2626

/* Diagnóstico */
--diagnosis-primary: #3B82F6      /* Azul */
--diagnosis-light: #DBEAFE
--diagnosis-dark: #2563EB

/* Estado de Retiro */
--withdrawal-danger: #DC2626      /* Rojo intenso */
--withdrawal-warning: #F59E0B     /* Ámbar */
--withdrawal-safe: #10B981        /* Verde */
```

### Iconografía Consistente

```
💉 Vacunación
🪱 Desparasitación
💊 Tratamiento / Medicamento
🩺 Diagnóstico / Examen
📋 Otro Evento
🔴 En Período de Retiro
⚠️ Evento Vencido
📅 Evento Programado
👨‍⚕️ Veterinario
💰 Costo
📈 Severidad
🏭 Lote
🩹 Vía de Aplicación
```

### Componentes Visuales Clave

**Badge de Estado con Animación:**
```
┌──────────────────┐
│ 🔴 EN RETIRO     │ ← Pulsa suavemente
│ 7 días restantes │
└──────────────────┘
```

**Card de Evento con Degradado:**
```
┌────────────────────────────────────┐
│ ╔════════════════════════════════╗ │
│ ║ 💉 Vacunación                 ║ │ ← Borde coloreado según tipo
│ ╚════════════════════════════════╝ │
│ Vacuna Fiebre Aftosa               │
│ 🐄 BOV-023 • Luna                  │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│ 📅 6 Mar 2026 • Por: Juan Pérez    │
└────────────────────────────────────┘
```

**Timeline Visual en Historial:**
```
   │
   ● ← Hoy
   │ 💉 Vacunación
   │
   │
   ● ← Hace 5 días
   │ 🪱 Desparasitación
   │
   │
   ● ← Hace 15 días
   │ 💊 Tratamiento
   │
```

### Micro-interacciones

1. **Al marcar evento como completado:**
   - Checkmark animado (scale + fade)
   - Confetti suave
   - Toast de confirmación

2. **Al detectar evento vencido:**
   - Badge rojo con shake animation
   - Número en rojo en tab de calendario

3. **Al calcular período de retiro:**
   - Contador con flip animation
   - Barra de progreso con gradient

4. **Al aplicar protocolo:**
   - Progress bar con steps
   - Checkmarks aparecen uno por uno

---

## 8. Riesgos Técnicos

### Riesgo ALTO ⚠️: Cálculo de Períodos de Retiro

**Problema:**  
Diferentes productos tienen diferentes períodos de retiro para carne vs leche. Un error puede resultar en pérdidas económicas graves.

**Mitigación:**
- Base de datos centralizada de productos con períodos validados
- Usar el período MÁS LARGO si hay duda
- Validación doble: cliente + servidor
- Auditoría de todos los cambios
- Tests automatizados para cálculo de fechas

**Implementación:**
```typescript
function calculateWithdrawalEndDate(
  eventDate: Date,
  product: MedicalProduct
): Date | null {
  // Tomar el período más largo entre carne y leche
  const maxPeriod = Math.max(
    product.withdrawalPeriodMeat || 0,
    product.withdrawalPeriodMilk || 0
  )
  
  if (maxPeriod === 0) return null
  
  return addDays(eventDate, maxPeriod)
}
```

### Riesgo MEDIO 🟡: Sincronización de Eventos Programados

**Problema:**  
Eventos programados pueden quedar desactualizados si el animal es vendido, muere, o cambia de protocolo.

**Mitigación:**
- Soft delete de eventos programados cuando el animal cambia de estado
- Validación en tiempo de ejecución: verificar que el animal existe y está activo
- Job nocturno que limpia eventos huérfanos
- UI clara mostrando eventos cancelados

**Implementación:**
```typescript
// Hook en cambio de estado de animal
onAnimalStatusChange(animalId, newStatus) {
  if (newStatus === 'SOLD' || newStatus === 'DEAD') {
    cancelScheduledEvents(animalId, {
      reason: `Animal ${newStatus}`,
      cancelledBy: 'SYSTEM'
    })
  }
}
```

### Riesgo MEDIO 🟡: Notificaciones Push Confiables

**Problema:**  
Si las notificaciones no llegan, eventos críticos pueden olvidarse.

**Mitigación:**
- Múltiples canales: Push + Email + SMS (para críticos)
- Notificación con 7 días, 3 días y 1 día de anticipación
- Dashboard siempre visible con eventos pendientes
- Fallback: indicador de badge en app icon

**Implementación:**
- AWS SNS para push notifications
- AWS SES para emails
- Scheduler con retry logic (3 intentos)

### Riesgo BAJO 🟢: Performance con Historial Extenso

**Problema:**  
Animales muy viejos pueden tener cientos de eventos sanitarios, ralentizando queries.

**Mitigación:**
- Paginación en historial (load more infinito)
- Índices en BD: `(animalId, eventDate DESC)`
- Cache de últimos 10 eventos por animal
- Lazy load de detalles completos

**Implementación:**
```typescript
// Query optimizada
getAnimalHealthHistory(animalId, { limit = 20, offset = 0 }) {
  return db.healthEvents
    .where({ animalId })
    .orderBy('eventDate', 'desc')
    .limit(limit)
    .offset(offset)
}
```

### Riesgo BAJO 🟢: Conflicto de Protocolos Superpuestos

**Problema:**  
Aplicar dos protocolos al mismo animal puede crear eventos duplicados en la misma fecha.

**Mitigación:**
- Validación antes de aplicar protocolo: detectar eventos existentes en ±3 días
- UI muestra alerta: "Ya existe un evento similar programado"
- Opción de merge o skip
- Dedupe automático por: animal + tipo + producto + fecha

---

## Resumen de Implementación

### Módulo Completo Incluye:

**Backend (Amplify Gen 2):**
- 4 modelos: HealthEvent, MedicalProduct, HealthProtocol, ScheduledEvent
- Relaciones con Animal (1:N)
- Índices para queries rápidas
- Lambda para cálculo de retiro y notificaciones

**Frontend (Next.js 14):**
- 6 páginas principales
- 15+ componentes reutilizables
- React Query para data fetching
- Optimistic updates
- Offline-first con sync

**Características Premium:**
- Animaciones suaves (framer-motion)
- Micro-interacciones
- Haptic feedback en móvil
- Dark mode
- Accesibilidad (WCAG AA)

**Seguridad:**
- Validación Zod en cliente
- Validación Lambda en servidor
- Auditoría completa de cambios
- Permisos granulares por rol

---

## Próximos Pasos

1. ✅ **Análisis completo** - HECHO
2. ⏳ Crear tipos TypeScript
3. ⏳ Implementar servicios mock
4. ⏳ Crear componentes base
5. ⏳ Implementar páginas principales
6. ⏳ Integrar con backend Amplify
7. ⏳ Testing E2E
8. ⏳ Deploy a producción

---

**Módulo Sanidad v1.0 - Premium Livestock Health Management**  
*"Porque la salud del hato es la base de la rentabilidad"* 🐄💚
