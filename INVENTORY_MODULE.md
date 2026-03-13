# Módulo de Inventario - Análisis Pre-Código

## 1. Objetivo del Módulo

**Visión Principal:**
Gestionar y controlar el stock de insumos, medicamentos, alimentos y equipamiento necesario para la operación ganadera, con alertas automáticas de reabastecimiento y seguimiento de consumo por categoría.

**Objetivos Específicos:**
- Registro rápido de entradas y salidas de inventario
- Control automático de stock mínimo con alertas
- Trazabilidad completa de movimientos (quién, cuándo, por qué)
- Vinculación de consumo con eventos (tratamientos, alimentación)
- Valorización económica del inventario
- Historial de proveedores y costos
- Predicción de necesidades basada en consumo histórico

---

## 2. Problema que Resuelve

### Problemas Actuales:
1. **Desabastecimiento Crítico**: Quedarse sin medicamentos o alimentos en momentos clave
2. **Mermas y Vencimientos**: Pérdidas económicas por control manual deficiente
3. **Sobrecostos**: Compras de emergencia a precios elevados
4. **Falta de Trazabilidad**: No saber qué se usó en cada tratamiento o evento
5. **Control Manual Ineficiente**: Hojas de Excel o cuadernos que no se actualizan
6. **Desperdicio**: Falta de visibilidad sobre consumo real vs. esperado
7. **Auditoría Deficiente**: Imposible rastrear uso indebido o errores

### Impacto Económico:
- **Ahorro estimado**: 15-25% en costos de insumos
- **Reducción de mermas**: 30-40% por control de vencimientos
- **Optimización de compras**: Compras por volumen con mejor negociación

---

## 3. Alcance MVP

### Incluye:
✅ **CRUD de Items**
- Registro de productos (medicamentos, alimentos, insumos, equipos)
- Categorización multinivel (tipo, subtipo, marca)
- Datos básicos: nombre, código, unidad de medida, stock mínimo
- Información económica: costo unitario, proveedor preferido

✅ **Movimientos de Inventario**
- Entradas (compras, donaciones)
- Salidas (uso, venta, baja)
- Ajustes de inventario (conteo físico)
- Transferencias entre ubicaciones (si aplica)

✅ **Alertas Automáticas**
- Stock por debajo del mínimo
- Productos próximos a vencer (30/15/7 días)
- Items sin movimiento (inventario muerto)

✅ **Dashboard Visual**
- Stock actual por categoría
- Alertas activas
- Valor total del inventario
- Top 10 items de mayor consumo
- Gráfico de salidas últimos 30 días

✅ **Trazabilidad Básica**
- Historial completo de movimientos
- Filtros por fecha, categoría, responsable
- Export de reportes

### No Incluye (Fase 2):
❌ Integración con eventos de salud/reproducción (se hará después)
❌ Órdenes de compra y flujo de aprobación
❌ Múltiples bodegas/ubicaciones físicas
❌ Códigos de barras / QR
❌ Lotes y números de serie
❌ Inventario periódico automático
❌ Análisis predictivo de consumo
❌ Integración con contabilidad

---

## 4. Entidades Involucradas

### 4.1 InventoryItem (Item de Inventario)
```
- id: string
- companyId: string
- name: string (ej: "Ivermectina 1%")
- code?: string (código interno o SKU)
- category: ItemCategory (enum)
- subcategory?: string
- unit: MeasurementUnit (enum)
- description?: string

// Stock
- currentStock: number
- minStock: number (umbral de alerta)
- maxStock?: number (stock deseado)

// Económico
- unitCost: number (costo promedio ponderado)
- totalValue: number (currentStock * unitCost)
- currency: string (default: "USD")

// Proveedor
- preferredSupplier?: string
- supplierCode?: string

// Metadata
- location?: string (bodega/ubicación física)
- status: ItemStatus (active, discontinued, depleted)
- createdAt: string
- updatedAt: string
```

### 4.2 InventoryMovement (Movimiento)
```
- id: string
- companyId: string
- itemId: string

// Tipo de movimiento
- type: MovementType (in, out, adjustment, transfer)
- subtype?: string (purchase, donation, use, sale, loss, count_adjustment)

// Cantidades
- quantity: number
- unitCost?: number (para entradas)
- totalCost?: number (quantity * unitCost)

// Contexto
- date: string (YYYY-MM-DD)
- time: string (HH:mm)
- reason: string (motivo del movimiento)
- notes?: string

// Trazabilidad
- referenceType?: string (event, treatment, sale)
- referenceId?: string (ID del evento/tratamiento)
- recordedBy: string (userId)
- recordedAt: string

// Stock resultante
- stockBefore: number
- stockAfter: number

createdAt: string
updatedAt: string
```

### 4.3 InventoryAlert (Alerta)
```
- id: string
- companyId: string
- itemId: string

- type: AlertType (low_stock, expiring_soon, no_movement, overstock)
- severity: AlertSeverity (critical, warning, info)

- message: string
- details: string (JSON con data específica)

// Estado
- acknowledged: boolean
- acknowledgedBy?: string
- acknowledgedAt?: string
- resolved: boolean
- resolvedBy?: string
- resolvedAt?: string

createdAt: string
updatedAt: string
```

### 4.4 StockSnapshot (Snapshot Diario)
```
- id: string
- companyId: string
- date: string (YYYY-MM-DD)

// Agregados
- totalValue: number
- totalItems: number
- itemsLowStock: number
- itemsOutOfStock: number

// Por categoría
- categoryBreakdown: {
  [category: string]: {
    items: number
    totalValue: number
    avgStock: number
  }
}

createdAt: string
```

---

## 5. Estados y Reglas de Negocio

### 5.1 Enums

**ItemCategory** (Categoría de Item)
```typescript
MEDICINE = 'medicine'           // Medicamentos
VACCINE = 'vaccine'             // Vacunas
SUPPLEMENT = 'supplement'       // Suplementos
FEED = 'feed'                   // Alimentos/Concentrados
EQUIPMENT = 'equipment'         // Equipamiento
SUPPLY = 'supply'               // Insumos generales
CHEMICAL = 'chemical'           // Químicos/Desinfectantes
CONSUMABLE = 'consumable'       // Consumibles (jeringas, etc.)
```

**MeasurementUnit** (Unidad de Medida)
```typescript
UNIT = 'unit'         // Unidades (jeringas, botellas)
KG = 'kg'            // Kilogramos
G = 'g'              // Gramos
L = 'l'              // Litros
ML = 'ml'            // Mililitros
DOSE = 'dose'        // Dosis
BAG = 'bag'          // Bultos/Sacos
BOX = 'box'          // Cajas
```

**ItemStatus** (Estado del Item)
```typescript
ACTIVE = 'active'                // Activo
LOW_STOCK = 'low_stock'          // Stock bajo
OUT_OF_STOCK = 'out_of_stock'    // Sin stock
DISCONTINUED = 'discontinued'     // Descontinuado
```

**MovementType** (Tipo de Movimiento)
```typescript
IN = 'in'              // Entrada (aumenta stock)
OUT = 'out'            // Salida (disminuye stock)
ADJUSTMENT = 'adjustment' // Ajuste (puede aumentar o disminuir)
TRANSFER = 'transfer'  // Transferencia entre ubicaciones
```

**MovementSubtype** (Subtipo)
```typescript
// Para IN:
PURCHASE = 'purchase'       // Compra
DONATION = 'donation'       // Donación
RETURN = 'return'          // Devolución

// Para OUT:
USE = 'use'                // Uso en operación
SALE = 'sale'              // Venta
LOSS = 'loss'              // Pérdida/Merma
EXPIRED = 'expired'        // Vencimiento
THEFT = 'theft'            // Robo/Desaparición

// Para ADJUSTMENT:
COUNT_ADJUSTMENT = 'count_adjustment' // Ajuste por conteo físico
CORRECTION = 'correction'             // Corrección de error
```

**AlertType** (Tipo de Alerta Inventario)
```typescript
LOW_STOCK = 'low_stock'           // Stock por debajo del mínimo
OUT_OF_STOCK = 'out_of_stock'     // Sin stock
EXPIRING_SOON = 'expiring_soon'   // Próximo a vencer
NO_MOVEMENT = 'no_movement'       // Sin uso en 90+ días
OVERSTOCK = 'overstock'           // Stock excesivo
NEGATIVE_STOCK = 'negative_stock' // Error: stock negativo
```

### 5.2 Reglas de Negocio

**RN-01: Validación de Stock**
- No se puede registrar una salida mayor al stock disponible
- Stock mínimo debe ser >= 0
- Stock máximo debe ser > stock mínimo (si existe)
- Stock actual se actualiza automáticamente con cada movimiento

**RN-02: Alertas Automáticas**
- Si `currentStock <= minStock`: Generar alerta LOW_STOCK (warning)
- Si `currentStock = 0`: Generar alerta OUT_OF_STOCK (critical)
- Si item sin movimientos > 90 días: Generar alerta NO_MOVEMENT (info)
- Si `currentStock > maxStock * 1.5`: Generar alerta OVERSTOCK (info)

**RN-03: Cálculo de Costo Promedio Ponderado**
- Al registrar entrada: `nuevo_costo_promedio = ((stock_actual * costo_actual) + (cantidad_entrada * costo_entrada)) / (stock_actual + cantidad_entrada)`
- Se actualiza `unitCost` del item automáticamente
- Se recalcula `totalValue = currentStock * unitCost`

**RN-04: Validación de Movimientos**
- Fecha y hora no pueden ser futuras
- No se puede editar fecha más de 7 días atrás (para mantener integridad)
- Cada movimiento debe tener un `reason` descriptivo
- Los ajustes requieren justificación en `notes`

**RN-05: Estados del Item**
- `status = OUT_OF_STOCK` cuando `currentStock = 0`
- `status = LOW_STOCK` cuando `currentStock <= minStock && currentStock > 0`
- `status = ACTIVE` cuando `currentStock > minStock`
- `status = DISCONTINUED` se marca manualmente (no se puede usar en movimientos)

**RN-06: Snapshot Diario**
- Se genera automáticamente a las 00:00 cada día
- Captura estado del inventario para análisis histórico
- No se puede editar, solo consultar

**RN-07: Permisos de Movimientos**
- Toda salida requiere usuario autenticado (trazabilidad)
- Ajustes por conteo físico pueden requerir aprobación de supervisor (configurable)
- No se puede eliminar movimientos, solo marcar como "corregido" con un movimiento inverso

**RN-08: Unidades de Medida**
- Cada item tiene una unidad base fija
- Conversiones entre unidades no están en el MVP
- Stock siempre se maneja en la unidad base del item

---

## 6. Diseño UX Mobile-First

### 6.1 Principios de Diseño

**Color Palette** (Tema Inventario - Tonos Neutros/Organizacionales)
```
Primary: #8B5CF6 (Violet) - Gestión, organización
Secondary: #10B981 (Green) - Stock saludable
Warning: #F59E0B (Amber) - Alertas
Danger: #EF4444 (Red) - Crítico
Info: #3B82F6 (Blue) - Información

Background: #FAFAFA → white gradient
Cards: white with soft shadows
Accents: Violet gradient for CTAs
```

**Iconografía**
- 📦 Inventario general
- 💊 Medicamentos
- 💉 Vacunas
- 🌾 Alimentos
- 🔧 Equipamiento
- ⚠️ Alertas
- 📊 Reportes

### 6.2 Flujos Críticos

**RUX-01: Registro Rápido de Movimiento** (Objetivo: < 15 segundos)
```
1. Tap en FAB "Nuevo Movimiento"
2. Seleccionar item (con búsqueda rápida)
3. Seleccionar tipo: [Entrada] [Salida] [Ajuste]
4. Input cantidad (numérico grande, centrado)
   - Botones +/- para ajustes
   - Quick add: +1, +5, +10
5. Motivo (opciones predefinidas + libre)
6. (Opcional) Costo unitario si es entrada
7. Submit → Toast de confirmación

Auto-detección:
- Fecha/hora: ahora
- Usuario: sesión actual
- Stock antes/después: calculado automáticamente
```

**RUX-02: Vista Rápida de Stock** (Acceso en 1 tap)
```
Dashboard → Card "Inventario"
  ├─ Total items: 145
  ├─ Valor total: $12,450
  ├─ Alertas activas: 3
  └─ [Ver Todo] → Lista de items

Lista de Items:
  ├─ Búsqueda instantánea (por nombre/código)
  ├─ Filtros: Categoría, Estado, Stock bajo
  ├─ Cards con info clave:
  │   ├─ Nombre + código
  │   ├─ Stock actual (grande, verde/amarillo/rojo)
  │   ├─ Unidad de medida
  │   └─ Badge de estado si aplica
  └─ Tap → Detalle del item
```

**RUX-03: Alertas Visuales Prominentes**
```
Dashboard superior:
  └─ Banner rojo si hay items críticos (sin stock)
      "⚠️ 2 items sin stock - Revisar ahora"
      
Item Cards:
  └─ Border color según estado:
      - Verde: Stock saludable
      - Amarillo: Stock bajo
      - Rojo: Sin stock

Notificaciones push (opcional):
  └─ Cuando item crítico llega a 0
```

### 6.3 Componentes UI

**ItemCard** - Card de ítem compacto
```tsx
┌─────────────────────────────────────┐
│ 💊 Ivermectina 1%          [⋮]     │
│ Código: MED-001                     │
│                                     │
│ Stock: 45 ml                        │ <- Grande, bold
│ Mínimo: 20 ml                       │
│                                     │
│ 🟢 Stock Saludable                  │
│ $4.50/unidad • $202.50 total       │
└─────────────────────────────────────┘
```

**MovementRecordForm** - Formulario de movimiento
```tsx
┌─────────────────────────────────────┐
│ 📦 Nuevo Movimiento                 │
├─────────────────────────────────────┤
│                                     │
│ Item: [Buscar o seleccionar... ▼]  │
│                                     │
│ Tipo:  [Entrada] [Salida] [Ajuste] │ <- Tabs grandes
│                                     │
│ Cantidad:                           │
│    [-]    [ 10.5 ]    [+]          │
│  Quick: [+1] [+5] [+10] [+20]      │
│                                     │
│ Motivo:                             │
│  ○ Compra                           │
│  ○ Uso en tratamiento              │
│  ○ Ajuste por conteo               │
│  ○ Otro: [____________]            │
│                                     │
│ (Si entrada) Costo unitario:       │
│  [$ 4.25]                          │
│                                     │
│ Notas: [Opcional]                  │
│                                     │
│ Stock resultante: 55.5 ml          │ <- Preview
│                                     │
│ [   Registrar Movimiento   ]       │ <- Violet gradient
└─────────────────────────────────────┘
```

**StockAlert** - Badge de alerta
```tsx
┌────────────────────────────────────┐
│ ⚠️ Stock Bajo                     │ <- Amber bg
│ Ivermectina 1% • Stock: 15 ml     │
│ Requerido: 20 ml mínimo           │
│ [Registrar Entrada] [Descartar]   │
└────────────────────────────────────┘
```

**MovementHistoryCard** - Histórico
```tsx
┌────────────────────────────────────┐
│ ↘️ Salida - Uso                    │
│ 15 ene 2024, 09:30                │
│                                    │
│ Ivermectina 1%                    │
│ Cantidad: -5 ml                   │ <- Rojo
│ Stock: 45 → 40 ml                │
│                                    │
│ Motivo: Tratamiento parasitario   │
│ Usuario: Juan Pérez               │
└────────────────────────────────────┘
```

### 6.4 Pantallas Principales

1. **Dashboard Inventario** (`/inventory/page.tsx`)
   - Stats cards (4): Total items, Valor total, Alertas, Sin stock
   - Sección de alertas activas (colapsable)
   - Gráfico de movimientos últimos 30 días (entradas vs salidas)
   - Lista de items con stock bajo (top 5)
   - FAB: "Nuevo Movimiento"

2. **Lista de Items** (`/inventory/items/page.tsx`)
   - Búsqueda + Filtros (categoría, estado)
   - Grid de ItemCards (responsive)
   - Botón: "Agregar Item"

3. **Detalle de Item** (`/inventory/items/[id]/page.tsx`)
   - Header con nombre, código, categoría
   - Stats grid (stock actual, mínimo, valor)
   - Gráfico de stock últimos 30 días
   - Historial de movimientos (últimos 10)
   - Botón flotante: "Registrar Movimiento"

4. **Agregar/Editar Item** (`/inventory/items/new|edit/page.tsx`)
   - Formulario paso a paso (3 secciones):
     - Información básica
     - Stock y umbrales
     - Datos económicos

5. **Historial de Movimientos** (`/inventory/movements/page.tsx`)
   - Filtros: Fecha, Tipo, Item, Usuario
   - Lista de MovementHistoryCards
   - Export a CSV

6. **Registro de Movimiento** (`/inventory/movements/new/page.tsx`)
   - Formulario MovementRecordForm
   - Validación en tiempo real

---

## 7. Estructura Visual Premium

### 7.1 Layout General

```
┌─────────────────────────────────────┐
│  ← Inventario            🔔 👤      │ <- Header sticky
├─────────────────────────────────────┤
│                                     │
│  Gradient background                │
│  (subtle violet → white)            │
│                                     │
│  ┌─────────────────────────────┐   │
│  │  Content Cards              │   │ <- Rounded-2xl
│  │  (white, shadow-lg)         │   │    Soft shadows
│  └─────────────────────────────┘   │    8px gap between
│                                     │
│  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐  │ <- Stats grid
│  │ 145 │ │$12K │ │  3  │ │  2  │  │    responsive
│  └─────┘ └─────┘ └─────┘ └─────┘  │
│                                     │
│                        ┌───┐        │ <- FAB
│                        │ + │        │    Violet gradient
│                        └───┘        │    Fixed bottom-right
└─────────────────────────────────────┘
```

### 7.2 Animaciones y Microinteracciones

- **Card hover**: Subtle lift (translateY: -2px) + shadow increase
- **Button press**: Scale(0.95) feedback
- **Stock number change**: Number count-up animation
- **Alert appearance**: Slide in from top
- **List items**: Staggered fade-in (50ms delay each)
- **Form validation**: Shake animation on error
- **Success actions**: Confetti burst (opcional)

### 7.3 Responsive Breakpoints

```typescript
Mobile:  < 640px  (1 column)
Tablet:  640-1024px (2 columns stats, 1 col content)
Desktop: > 1024px (4 columns stats, 2-3 col content)
```

---

## 8. Riesgos Técnicos

### 8.1 Riesgos Identificados

**ALTO - Concurrencia en Movimientos**
- **Riesgo**: Dos usuarios registran salidas simultáneas, resultando en stock negativo
- **Mitigación**: 
  - Validación en servidor (Amplify GraphQL resolver)
  - Bloqueo optimista con versioning
  - Refresco automático en conflicto

**MEDIO - Inconsistencia de Datos**
- **Riesgo**: Stock calculado no coincide con suma de movimientos
- **Mitigación**:
  - Job nocturno de reconciliación
  - Audit log de todos los cambios
  - Dashboard de auditoría para admin

**MEDIO - Performance en Historial**
- **Riesgo**: Miles de movimientos ralentizan queries
- **Mitigación**:
  - Paginación infinita (20 items por página)
  - Índices en DynamoDB (GSI por itemId, fecha)
  - Cache de stock actual (no recalcular cada vez)

**BAJO - Cálculo de Costo Promedio**
- **Riesgo**: Errores de redondeo en costo promedio ponderado
- **Mitigación**:
  - Usar `Decimal` o `BigNumber` en cálculos económicos
  - Guardar 4 decimales de precisión
  - Log de cálculos para auditoría

**BAJO - Validaciones Offline**
- **Riesgo**: Usuario registra movimiento offline, se sincroniza después con stock insuficiente
- **Mitigación**:
  - Advertencia visual "Modo Offline - Validación pendiente"
  - Queue de sincronización con retry
  - Notificación al usuario si movimiento rechazado post-sync

### 8.2 Dependencias Externas

- **Amplify Gen 2**: GraphQL API, Auth, Storage
- **DynamoDB**: Base de datos principal
- **React Query**: Cache y sincronización
- **Zod**: Validaciones de esquema
- **Recharts**: Gráficos
- **date-fns**: Manejo de fechas

### 8.3 Decisiones Técnicas Clave

**Estructura de Datos**
- Item: Tabla principal con GSI por `companyId` y `category`
- Movement: Tabla de eventos append-only, GSI por `itemId` + `date`
- Alert: Tabla separada, TTL de 30 días para auto-limpieza
- Snapshot: DynamoDB con TTL de 365 días

**Cache Strategy**
- Stock actual: Cache indefinido, invalidar en mutación
- Movimientos: Cache 5 min, invalidar en nueva entrada
- Stats: Cache 10 min
- Alertas: Cache 2 min (polling)

**Optimizaciones**
- Lazy load de historial (solo al scroll)
- Prefetch de items más usados
- Debounce en búsquedas (300ms)
- Virtual scrolling para listas largas (> 50 items)

---

## Próximos Pasos

Una vez aprobado este análisis, procederé a:

1. ✅ Crear tipos TypeScript completos
2. ✅ Implementar schemas de validación Zod
3. ✅ Crear servicios con mock data
4. ✅ Implementar React Query hooks
5. ✅ Desarrollar componentes UI premium
6. ✅ Crear páginas mobile-first
7. ✅ Integrar navegación en sidebar
8. ✅ Testing básico de flujos

**Estimación de implementación**: ~8,000-9,000 líneas de código, similar al módulo de Leche.

**Confirmación requerida antes de proceder con código.**
