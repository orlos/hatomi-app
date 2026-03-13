# Módulo de Movimientos - Análisis Completo

## 1. OBJETIVO DEL MÓDULO

### Objetivo Principal
Gestionar y registrar todos los desplazamientos de animales entre ubicaciones (fincas, potreros, hatos), garantizando trazabilidad completa y control en tiempo real del inventario ganadero.

### Objetivos Específicos
- **Trazabilidad:** Historial completo de cada movimiento con quien, cuando, desde/hacia dónde
- **Control de Inventario:** Saber en todo momento dónde está cada animal
- **Optimización:** Identificar patrones de rotación de potreros y redistribución
- **Auditoría:** Registros inmutables para cumplimiento legal y sanitario
- **Eficiencia:** Reducir tiempo de registro de movimientos a <1 minuto
- **Movilidad:** 90%+ de registros desde campo (mobile)

### Métricas de Éxito
- Tiempo promedio de registro: <60 segundos
- Adopción móvil: >90%
- Precisión de ubicación: 100%
- Trazabilidad completa: 100% animales rastreables
- Alertas de sobrepoblación: automáticas

---

## 2. PROBLEMA QUE RESUELVE

### 🔴 Dolor #1: Pérdida de Trazabilidad
**Situación Actual:**
- Movimientos registrados en cuadernos físicos o Excel
- Sin fecha/hora exacta
- Sin responsable identificado
- Imposible saber historial de un animal

**Impacto:**
- Pérdida de animales (no saben dónde están)
- Mezclas de lotes no deseadas
- Problemas en auditorías sanitarias
- Falta de evidencia en reclamos

**Solución:**
- Registro digital con timestamp automático
- Usuario responsable identificado
- GPS opcional del punto de origen/destino
- Historial completo inmutable

### 🔴 Dolor #2: Movimientos No Registrados
**Situación Actual:**
- Peones mueven animales sin avisar
- Dueño no se entera hasta revisión física
- Conteo manual lleva horas/días

**Impacto:**
- Descontrol total del inventario
- Animales "perdidos" durante semanas
- Sobrepastoreo de potreros
- Decisiones con información desactualizada

**Solución:**
- Notificaciones push al crear movimiento
- Dashboard en tiempo real
- Alertas de capacidad de potreros
- Geo-fencing opcional

### 🔴 Dolor #3: Movimientos Masivos Complicados
**Situación Actual:**
- Trasladar 50+ animales = registrar uno por uno
- Propenso a errores y omisiones
- Nadie quiere hacerlo, se evita

**Impacto:**
- Movimientos no registrados
- Errores en conteos
- Frustración del equipo

**Solución:**
- Movimientos individuales Y masivos
- Selección múltiple con filtros
- Escaneo de lotes completos
- Confirmación visual antes de guardar

### 🔴 Dolor #4: Sin Información para Decisiones
**Situación Actual:**
- No saben qué potrero usar
- Rotación empírica, sin datos
- Sobre/sub utilización de recursos

**Impacto:**
- Degradación de pasturas
- Menor productividad
- Costos innecesarios de suplemento

**Solución:**
- Sugerencias de destino (capacidad, días descanso)
- Historial de rotación
- Alertas de sobrecarga
- Métricas de utilización

---

## 3. ALCANCE MVP (Fase 1)

### ✅ INCLUIDO EN MVP

#### 3.1 Tipos de Movimiento
- **Entre Potreros** (misma finca)
- **Entre Fincas** (cambio de finca + potrero)
- **Entrada a Hato** (asignar a grupo específico)
- **Salida de Hato** (remover de grupo)

#### 3.2 Funcionalidades Core
- Crear movimiento individual
- Crear movimiento masivo (multi-select)
- Historial completo por animal
- Historial completo por ubicación
- Filtros y búsqueda
- Estado actual de cada ubicación (animales presentes)
- Validaciones automáticas (capacidad, existencia)

#### 3.3 Información Registrada
- Animal(es) movido(s)
- Origen (finca/potrero/hato actual)
- Destino (finca/potrero/hato nuevo)
- Fecha y hora (automática + editable)
- Usuario responsable (automático)
- Motivo del movimiento (opcional)
- Notas adicionales (opcional)

#### 3.4 Vistas Principales
- **Lista de Movimientos Recientes** (cronológica)
- **Historial de Animal** (integrado en detalle)
- **Estado de Ubicaciones** (mapa de ocupación)
- **Formulario Individual** (1 animal)
- **Formulario Masivo** (N animales)

#### 3.5 Validaciones
- Animal existe y está activo
- Origen coincide con ubicación actual del animal
- Destino existe y está disponible
- Capacidad de destino no excedida
- No mover animal a su ubicación actual
- Fechas no futuras

### ❌ EXCLUIDO DE MVP (Fase 2+)

- ❌ Geo-fencing automático (GPS)
- ❌ Escaneo QR/RFID de lotes
- ❌ Sugerencias IA de destino
- ❌ Programación de movimientos futuros
- ❌ Rutas de transporte (logística)
- ❌ Costos asociados al movimiento
- ❌ Integración con báscula (pesaje)
- ❌ Sincronización offline avanzada
- ❌ Fotos del movimiento
- ❌ Firma digital de recibido

---

## 4. ENTIDADES INVOLUCRADAS

### 4.1 Movement (Entidad Principal)
```typescript
Movement {
  // Identificación
  id: string                    // UUID
  companyId: string             // Multi-tenancy
  type: MovementType            // 'pasture' | 'farm' | 'herd_in' | 'herd_out'
  
  // Animales (individual o masivo)
  animalIds: string[]           // Array de IDs (1+ animales)
  animalCount: number           // Redundante pero útil
  
  // Origen
  originFarmId: string
  originPastureId?: string
  originHerdId?: string
  
  // Destino
  destinationFarmId: string
  destinationPastureId?: string
  destinationHerdId?: string
  
  // Metadata
  executedAt: string            // ISO timestamp (editable)
  executedBy: string            // userId
  reason?: string               // Motivo (rotación, venta, etc)
  notes?: string                // Observaciones
  
  // Geolocalización (opcional)
  originGPS?: { lat: number, lng: number }
  destinationGPS?: { lat: number, lng: number }
  
  // Auditoría
  createdAt: string
  createdBy: string
  updatedAt?: string
  
  // Estado (si se necesita reversión)
  status: 'completed' | 'reversed'
  reversedAt?: string
  reversedBy?: string
  reversedReason?: string
}
```

### 4.2 Entidades Relacionadas

#### Animal (existente)
- Necesita actualizar `currentFarmId`, `currentPastureId`, `currentHerdId`
- Agregar `lastLocationUpdate` timestamp

#### Farm (existente)
- `id`, `name`, `location`
- Necesita campo `capacity` opcional

#### Pasture (nueva)
```typescript
Pasture {
  id: string
  companyId: string
  farmId: string
  name: string
  capacity: number              // Número máximo de animales
  currentLoad: number           // Calculado en tiempo real
  area?: number                 // Hectáreas (opcional)
  status: 'available' | 'resting' | 'maintenance'
  lastRotationDate?: string
  createdAt: string
}
```

#### Herd (nueva)
```typescript
Herd {
  id: string
  companyId: string
  farmId?: string               // Puede estar en múltiples fincas
  name: string
  purpose: 'breeding' | 'fattening' | 'dairy' | 'replacement' | 'other'
  animalCount: number           // Calculado
  createdAt: string
}
```

---

## 5. ESTADOS Y REGLAS DE NEGOCIO

### 5.1 Estados del Movimiento

```
COMPLETED ─────────────┐
  (Normal)              │
                        │
                        ▼
                    REVERSED
                   (Undo/Error)
```

- **COMPLETED:** Movimiento ejecutado exitosamente
- **REVERSED:** Movimiento deshecho (crea movimiento inverso)

### 5.2 Reglas de Negocio

#### RN-01: Validación de Animal Activo
```
WHEN: Crear movimiento
THEN: Solo animales con status = 'active'
WHY: No mover animales vendidos/muertos
```

#### RN-02: Coherencia de Origen
```
WHEN: Crear movimiento
THEN: origin debe coincidir con ubicación actual del animal
IF: No coincide → Error "Animal no está en ubicación de origen"
EXCEPTION: Permitir forzar si usuario tiene permisos admin
```

#### RN-03: Validación de Capacidad
```
WHEN: Mover a potrero
IF: destinationPasture.currentLoad + animalCount > capacity
THEN: Warning (no error) "Potrero cerca/sobre capacidad"
ALLOW: Usuario puede confirmar override
```

#### RN-04: Actualización Atómica
```
WHEN: Movimiento completado
THEN: Actualizar en transacción:
  1. Crear registro Movement
  2. Actualizar Animal.currentFarmId/PastureId/HerdId
  3. Actualizar Animal.lastLocationUpdate
  4. Incrementar destinationPasture.currentLoad
  5. Decrementar originPasture.currentLoad
IF: Alguna falla → Rollback completo
```

#### RN-05: No Auto-Movimiento
```
WHEN: Validar destino
IF: destination === origin (misma finca + potrero + hato)
THEN: Error "Destino igual a origen"
```

#### RN-06: Fechas Válidas
```
WHEN: Editar fecha de movimiento
IF: executedAt > now()
THEN: Error "No se pueden registrar movimientos futuros"
IF: executedAt < animal.birthDate
THEN: Error "Movimiento antes de nacimiento del animal"
```

#### RN-07: Movimientos Masivos
```
WHEN: Mover múltiples animales
THEN: Validar CADA animal individualmente
IF: Alguno falla → Mostrar lista de errores
ALLOW: Continuar con animales válidos (confirmación)
STORE: animalIds[] en un solo registro Movement
```

#### RN-08: Trazabilidad Inmutable
```
WHEN: Después de crear
THEN: No permitir editar animal, origen, destino
ALLOW: Solo editar reason, notes, executedAt (dentro de 24h)
WHY: Integridad de auditoría
```

#### RN-09: Reversión de Movimiento
```
WHEN: Usuario solicita reversar
THEN: 
  1. Crear nuevo Movement inverso (destination ↔ origin)
  2. Marcar original como reversed
  3. Actualizar ubicaciones de animales
RESTRICTION: Solo dentro de 7 días
REQUIRE: Motivo de reversión obligatorio
```

#### RN-10: Multi-Tenancy Estricto
```
WHEN: Cualquier operación
THEN: Filtrar siempre por companyId
VALIDATE: Todas las entidades pertenecen a la misma company
```

---

## 6. DISEÑO UX MOBILE-FIRST

### 6.1 Pantalla Principal: Lista de Movimientos Recientes

```
╔════════════════════════════════════════╗
║  ← Movimientos              [+] Nuevo  ║
╠════════════════════════════════════════╣
║                                        ║
║  [🔍 Buscar movimientos...]            ║
║  [📅 Hoy] [🐄 Todos] [📍 Ubicación]   ║ ← Chips filtros
║                                        ║
║  ┌────────────────────────────────┐   ║
║  │ hace 2 horas          👤 Juan  │   ║
║  │ ─────────────────────────────  │   ║
║  │ 🐄 ARG-001                     │   ║
║  │                                │   ║
║  │ 🌾 Potrero Norte               │   ║
║  │         ↓                      │   ║
║  │ 🌾 Potrero Sur                 │   ║
║  │                                │   ║
║  │ 💬 Rotación programada         │   ║
║  └────────────────────────────────┘   ║
║                                        ║
║  ┌────────────────────────────────┐   ║
║  │ ayer 16:30            👤 María │   ║
║  │ ─────────────────────────────  │   ║
║  │ 🐄 15 animales                 │   ║
║  │                                │   ║
║  │ 🏡 La Esperanza                │   ║
║  │         ↓                      │   ║
║  │ 🏡 El Paraíso → 🌾 Lote 1      │   ║
║  │                                │   ║
║  │ 💬 Venta completada            │   ║
║  └────────────────────────────────┘   ║
║                                        ║
║  ┌────────────────────────────────┐   ║
║  │ 20 Mar 10:00         👤 Pedro  │   ║
║  │ ─────────────────────────────  │   ║
║  │ 🐄 COW-023                     │   ║
║  │                                │   ║
║  │ 🐮 Hato Principal              │   ║
║  │         ↓                      │   ║
║  │ 🐮 Hato de Cría                │   ║
║  └────────────────────────────────┘   ║
║                                        ║
║                 [Cargar más]           ║
║                                        ║
╠════════════════════════════════════════╣
║  🏠  🐄  📊  ➡️  ⚙️                    ║ ← Bottom nav
╚════════════════════════════════════════╝
```

**Características:**
- Card por movimiento (más recientes arriba)
- Iconos visuales claros (finca, potrero, hato)
- Flecha de dirección (↓)
- Info compacta pero completa
- Tap en card → Detalle del movimiento
- FAB (+) en mobile para crear rápido

---

### 6.2 Formulario: Nuevo Movimiento Individual

```
╔════════════════════════════════════════╗
║  ← Nuevo Movimiento              [?]   ║
╠════════════════════════════════════════╣
║                                        ║
║  PASO 1 DE 3                           ║
║  ████████░░░░░░░░░░░░░░░░░░ 33%       ║
║                                        ║
║  ┌────────────────────────────────┐   ║
║  │  Seleccionar Animal             │   ║
║  └────────────────────────────────┘   ║
║                                        ║
║  [🔍 Buscar por identificador...]      ║
║                                        ║
║  ┌────────────────────────────────┐   ║
║  │  🐄 ARG-001  (Margarita)       │   ║
║  │  📍 Potrero Norte • Activo     │   ║
║  │  ────────────────────────────  │   ║
║  │         [Seleccionar] ✓        │   ║
║  └────────────────────────────────┘   ║
║                                        ║
║  • Sugeridos (mismo potrero)           ║
║  ┌──────┬──────┬──────┬──────┐        ║
║  │ ARG  │ ARG  │ ARG  │ ARG  │        ║
║  │ 002  │ 003  │ 004  │ 005  │        ║
║  │ ✓    │      │      │      │        ║
║  └──────┴──────┴──────┴──────┘        ║
║                                        ║
║  💡 ¿Mover varios? → [Mov. Masivo]    ║
║                                        ║
║              [Cancelar] [Siguiente →]  ║
║                                        ║
╚════════════════════════════════════════╝


╔════════════════════════════════════════╗
║  ← Nuevo Movimiento                    ║
╠════════════════════════════════════════╣
║                                        ║
║  PASO 2 DE 3                           ║
║  ████████████████░░░░░░░░░░ 66%       ║
║                                        ║
║  ┌────────────────────────────────┐   ║
║  │  Ubicación Actual (Origen)      │   ║
║  └────────────────────────────────┘   ║
║                                        ║
║  🏡 La Esperanza                       ║
║  🌾 Potrero Norte                      ║
║  🐮 Hato Principal                     ║
║                                        ║
║  ✓ Coincide con registro               ║
║                                        ║
║  ┌────────────────────────────────┐   ║
║  │  Seleccionar Destino            │   ║
║  └────────────────────────────────┘   ║
║                                        ║
║  🏡 Finca                               ║
║  [La Esperanza         ▼]              ║
║                                        ║
║  🌾 Potrero                             ║
║  [────────────────────▼]               ║
║   • Potrero Norte (actual)             ║
║   • Potrero Sur (23/50) 🟢            ║
║   • Lote 1 (48/50) 🟡                 ║
║   • Lote 2 (50/50) 🔴 LLENO           ║
║                                        ║
║  🐮 Hato (opcional)                     ║
║  [Sin hato            ▼]               ║
║                                        ║
║             [← Atrás] [Siguiente →]    ║
║                                        ║
╚════════════════════════════════════════╝


╔════════════════════════════════════════╗
║  ← Nuevo Movimiento                    ║
╠════════════════════════════════════════╣
║                                        ║
║  PASO 3 DE 3                           ║
║  ████████████████████████████ 100%    ║
║                                        ║
║  ┌────────────────────────────────┐   ║
║  │  Confirmar Movimiento           │   ║
║  └────────────────────────────────┘   ║
║                                        ║
║  🐄 ANIMAL                              ║
║  ARG-001 (Margarita)                   ║
║                                        ║
║  📍 DESDE                               ║
║  🏡 La Esperanza                       ║
║  🌾 Potrero Norte                      ║
║                                        ║
║          ↓ ↓ ↓                        ║
║                                        ║
║  📍 HACIA                               ║
║  🏡 La Esperanza                       ║
║  🌾 Potrero Sur                        ║
║  Capacidad: 24/50 → 25/50 🟢          ║
║                                        ║
║  ⏰ CUANDO                              ║
║  [Ahora             ▼]                 ║
║   • Ahora (predeterminado)             ║
║   • Personalizar fecha/hora...         ║
║                                        ║
║  💬 Motivo (opcional)                   ║
║  [Rotación de potrero ▼]               ║
║                                        ║
║  📝 Notas (opcional)                    ║
║  [________________]                    ║
║                                        ║
║  ┌────────────────────────────────┐   ║
║  │  📌 Este movimiento:            │   ║
║  │  • Actualizará ubicación        │   ║
║  │  • Creará registro inmutable    │   ║
║  │  • Notificará al equipo         │   ║
║  └────────────────────────────────┘   ║
║                                        ║
║         [← Atrás] [✓ Registrar Mov.]  ║
║                                        ║
╚════════════════════════════════════════╝
```

**Flujo:**
1. **Paso 1:** Seleccionar animal (búsqueda + sugeridos)
2. **Paso 2:** Origen automático + seleccionar destino (con indicadores de capacidad)
3. **Paso 3:** Revisar + opcionales (motivo, notas, fecha custom)

---

### 6.3 Formulario: Movimiento Masivo

```
╔════════════════════════════════════════╗
║  ← Movimiento Masivo                   ║
╠════════════════════════════════════════╣
║                                        ║
║  PASO 1 DE 3                           ║
║  ████████░░░░░░░░░░░░░░░░░░ 33%       ║
║                                        ║
║  ┌────────────────────────────────┐   ║
║  │  Seleccionar Animales           │   ║
║  │  0 seleccionados                │   ║
║  └────────────────────────────────┘   ║
║                                        ║
║  [🔍 Buscar...] [📍Ubicación▼] [🐄▼] ║
║                                        ║
║  💡 Filtrar por ubicación actual       ║
║                                        ║
║  🏡 La Esperanza                       ║
║  🌾 Potrero Norte (12 animales)        ║
║                                        ║
║  [✓ Seleccionar todos (12)]           ║
║                                        ║
║  ┌──────────────────────────────┐     ║
║  │ ☑ 🐄 ARG-001  (Margarita)    │     ║
║  │        2 años • Hembra        │     ║
║  └──────────────────────────────┘     ║
║                                        ║
║  ┌──────────────────────────────┐     ║
║  │ ☑ 🐄 ARG-002                 │     ║
║  │        1 año • Hembra         │     ║
║  └──────────────────────────────┘     ║
║                                        ║
║  ┌──────────────────────────────┐     ║
║  │ ☐ 🐄 ARG-003                 │     ║
║  │        3 años • Macho         │     ║
║  └──────────────────────────────┘     ║
║                                        ║
║  ⚠️ 2 animales incompatibles          ║
║  [Ver detalles]                        ║
║                                        ║
║        [Cancelar] [Siguiente (10) →]  ║
║                                        ║
╚════════════════════════════════════════╝
```

**Características:**
- Filtros rápidos por ubicación actual
- Selección masiva con checkboxes
- Contador en tiempo real
- Validaciones dinámicas
- Feedback visual de incompatibles

---

### 6.4 Detalle de Movimiento

```
╔════════════════════════════════════════╗
║  ← Movimiento #12345          [⋮ Más] ║
╠════════════════════════════════════════╣
║                                        ║
║  ┌────────────────────────────────┐   ║
║  │         COMPLETADO ✓            │   ║
║  │  20 Marzo 2026, 14:30          │   ║
║  └────────────────────────────────┘   ║
║                                        ║
║  ╔══════════════════════════════╗     ║
║  ║  🐄 ANIMALES (3)             ║     ║
║  ╠══════════════════════════════╣     ║
║  ║  • ARG-001 (Margarita)       ║     ║
║  ║  • ARG-002                   ║     ║
║  ║  • ARG-003                   ║     ║
║  ║                              ║     ║
║  ║  [Ver todos]                 ║     ║
║  ╚══════════════════════════════╝     ║
║                                        ║
║  ╔══════════════════════════════╗     ║
║  ║  📍 ORIGEN                   ║     ║
║  ╠══════════════════════════════╣     ║
║  ║  🏡 La Esperanza             ║     ║
║  ║  🌾 Potrero Norte            ║     ║
║  ║  🐮 Hato Principal           ║     ║
║  ╚══════════════════════════════╝     ║
║                                        ║
║          ↓ ↓ ↓                        ║
║                                        ║
║  ╔══════════════════════════════╗     ║
║  ║  📍 DESTINO                  ║     ║
║  ╠══════════════════════════════╣     ║
║  ║  🏡 La Esperanza             ║     ║
║  ║  🌾 Potrero Sur              ║     ║
║  ║  Capacidad: 23/50 → 26/50    ║     ║
║  ╚══════════════════════════════╝     ║
║                                        ║
║  ╔══════════════════════════════╗     ║
║  ║  ℹ️ INFORMACIÓN              ║     ║
║  ╠══════════════════════════════╣     ║
║  ║  Ejecutado por: Juan Pérez   ║     ║
║  ║  Motivo: Rotación programada ║     ║
║  ║  Notas: Potrero con buen     ║     ║
║  ║         pasto, listo para    ║     ║
║  ║         14 días              ║     ║
║  ╚══════════════════════════════╝     ║
║                                        ║
║  ╔══════════════════════════════╗     ║
║  ║  ⏱️ AUDITORÍA                ║     ║
║  ╠══════════════════════════════╣     ║
║  ║  Creado: 20 Mar 14:30        ║     ║
║  ║  ID: mov_abc123def456        ║     ║
║  ╚══════════════════════════════╝     ║
║                                        ║
║  ┌────────────────────────────────┐   ║
║  │  ⚠️ [Reversar Movimiento]     │   ║
║  └────────────────────────────────┘   ║
║                                        ║
╚════════════════════════════════════════╝
```

**Características:**
- Estado visual claro
- Secciones bien definidas
- Info completa pero organizada
- Botón de reversión visible pero advertencia
- ID para trazabilidad

---

### 6.5 Vista: Estado de Ubicaciones

```
╔════════════════════════════════════════╗
║  ← Estado de Ubicaciones      [🔄]     ║
╠════════════════════════════════════════╣
║                                        ║
║  🏡 [La Esperanza     ▼]               ║
║                                        ║
║  ┌────────────────────────────────┐   ║
║  │  RESUMEN                        │   ║
║  │  ─────────────────────────────  │   ║
║  │  Total: 150 animales            │   ║
║  │  En 8 potreros                  │   ║
║  │  Capacidad promedio: 76%        │   ║
║  └────────────────────────────────┘   ║
║                                        ║
║  🌾 POTREROS                            ║
║                                        ║
║  ┌────────────────────────────────┐   ║
║  │  Potrero Norte         23/30    │   ║
║  │  ████████████░░░░░░░░  77% 🟢  │   ║
║  │  🐄 Ver animales (23)           │   ║
║  └────────────────────────────────┘   ║
║                                        ║
║  ┌────────────────────────────────┐   ║
║  │  Potrero Sur           48/50    │   ║
║  │  ███████████████████░  96% 🟡  │   ║
║  │  🐄 Ver animales (48)           │   ║
║  │  ⚠️ Cerca de capacidad máxima   │   ║
║  └────────────────────────────────┘   ║
║                                        ║
║  ┌────────────────────────────────┐   ║
║  │  Lote 1                50/50    │   ║
║  │  ████████████████████ 100% 🔴  │   ║
║  │  🐄 Ver animales (50)           │   ║
║  │  ⚠️ CAPACIDAD MÁXIMA            │   ║
║  └────────────────────────────────┘   ║
║                                        ║
║  ┌────────────────────────────────┐   ║
║  │  Lote 2 (en descanso)   0/50   │   ║
║  │  ░░░░░░░░░░░░░░░░░░░░  0%  💤  │   ║
║  │  Descansa desde hace 8 días     │   ║
║  │  [Activar]                      │   ║
║  └────────────────────────────────┘   ║
║                                        ║
╚════════════════════════════════════════╝
```

**Características:**
- Overview rápido por finca
- Barras de progreso visuales
- Semáforo de capacidad (🟢🟡🔴)
- Alertas de sobrecarga
- Acceso rápido a animales por potrero

---

## 7. ESTRUCTURA VISUAL PREMIUM

### 7.1 Sistema de Colores

```css
/* Status Colors */
--movement-completed: #10B981    /* Green-500 */
--movement-reversed: #6B7280     /* Gray-500 */

/* Capacity Colors */
--capacity-low: #10B981          /* 0-70% Green */
--capacity-medium: #F59E0B       /* 71-90% Amber */
--capacity-high: #EF4444         /* 91-100% Red */
--capacity-rest: #8B5CF6         /* Resting Purple */

/* Movement Direction */
--origin: #3B82F6                /* Blue-500 */
--destination: #10B981           /* Green-500 */
--arrow: #6B7280                 /* Gray-500 */
```

### 7.2 Componentes Reutilizables

#### MovementCard
```
┌─────────────────────────────────┐
│ hace 2 horas           👤 Juan  │  ← Timestamp + Usuario
│ ───────────────────────────────  │
│ 🐄 ARG-001                      │  ← Animal(es)
│                                 │
│ 🌾 Potrero Norte                │  ← Origen
│         ↓                       │  ← Dirección visual
│ 🌾 Potrero Sur                  │  ← Destino
│                                 │
│ 💬 Rotación programada          │  ← Motivo (opcional)
└─────────────────────────────────┘
```

#### LocationSelector
```
┌─────────────────────────────────┐
│  🏡 Finca                        │
│  [La Esperanza        ▼]        │
│                                 │
│  🌾 Potrero                      │
│  [─────────────────  ▼]         │
│   • Potrero Norte (actual)      │
│   • Potrero Sur (23/50) 🟢     │  ← Capacidad
│   • Lote 1 (48/50) 🟡          │
│   • Lote 2 (50/50) 🔴 LLENO    │
│                                 │
│  🐮 Hato (opcional)              │
│  [Sin hato           ▼]         │
└─────────────────────────────────┘
```

#### CapacityBadge
```
┌──────────────────┐
│ 23/50 🟢 46%    │  ← Low (green)
└──────────────────┘

┌──────────────────┐
│ 48/50 🟡 96%    │  ← Medium (amber)
└──────────────────┘

┌──────────────────┐
│ 50/50 🔴 LLENO  │  ← High (red
└──────────────────┘
```

#### AnimalMultiSelector
```
┌──────────────────────────────┐
│ ☑ 🐄 ARG-001  (Margarita)   │  ← Checked
│        2 años • Hembra       │
└──────────────────────────────┘

┌──────────────────────────────┐
│ ☐ 🐄 ARG-002                │  ← Unchecked
│        1 año • Hembra        │
└──────────────────────────────┘
```

### 7.3 Animaciones

```css
/* Card entrance */
.movement-card {
  animation: slideInUp 0.3s ease-out;
}

/* Direction arrow pulse */
.direction-arrow {
  animation: pulse 2s ease-in-out infinite;
}

/* Capacity bar fill */
.capacity-bar {
  transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Success state */
.movement-success {
  animation: successPulse 0.6s ease-out;
}
```

### 7.4 Responsive Breakpoints

```
Mobile:  320px - 767px  (Stack vertical, full width)
Tablet:  768px - 1023px (Grid 2 columnas)
Desktop: 1024px+        (Grid 3 columnas + sidebar)
```

---

## 8. RIESGOS TÉCNICOS

### 🔴 ALTO - Consistencia de Datos en Movimientos Masivos

**Problema:**
Mover 50+ animales en una transacción puede fallar parcialmente, dejando estado inconsistente.

**Escenarios:**
- 25 animales actualizados, 25 fallan
- Contadores de capacidad desactualizados
- Frontend muestra éxito pero backend falló

**Mitigación:**
```typescript
// Transacción atómica con rollback
async function createBulkMovement(animalIds: string[], movement: Movement) {
  const transaction = db.transaction()
  
  try {
    // 1. Validar TODOS primero
    const validations = await Promise.all(
      animalIds.map(id => validateAnimalForMovement(id, movement))
    )
    
    if (validations.some(v => !v.valid)) {
      throw new Error('Validation failed')
    }
    
    // 2. Crear registro de movimiento
    await transaction.create('movements', movement)
    
    // 3. Actualizar TODOS los animales
    await Promise.all(
      animalIds.map(id => transaction.update('animals', id, {
        currentFarmId: movement.destinationFarmId,
        currentPastureId: movement.destinationPastureId,
        lastLocationUpdate: movement.executedAt
      }))
    )
    
    // 4. Actualizar contadores
    await transaction.increment('pastures', movement.originPastureId, 
      { currentLoad: -animalIds.length })
    await transaction.increment('pastures', movement.destinationPastureId, 
      { currentLoad: animalIds.length })
    
    // 5. Commit todo o nada
    await transaction.commit()
    
  } catch (error) {
    await transaction.rollback()
    throw error
  }
}
```

**Plan B:**
- Implementar compensating transactions
- Queue system para reintentos
- Estado "pending" temporal

**Prioridad:** 🔴 CRÍTICO

---

### 🟡 MEDIO - Sincronización Offline

**Problema:**
Usuario en campo sin internet registra movimientos offline. Al sincronizar puede haber conflictos.

**Escenarios:**
- Animal movido offline en app A
- Mismo animal movido online en app B
- Sincronización: ¿Cuál gana?

**Mitigación:**
```typescript
// Timestamp + Device ID para resolver conflictos
interface OfflineMovement {
  id: string
  executedAt: string
  deviceId: string
  syncedAt?: string
  conflictResolution: 'last-write-wins' | 'manual'
}

// Al sincronizar
async function syncOfflineMovements(movements: OfflineMovement[]) {
  for (const movement of movements) {
    // Verificar ubicación actual del animal
    const currentLocation = await getAnimalLocation(movement.animalIds[0])
    
    if (currentLocation !== movement.originLocation) {
      // CONFLICTO: animal ya se movió
      await flagForManualReview(movement)
    } else {
      // OK: aplicar movimiento
      await createMovement(movement)
    }
  }
}
```

**Plan B:**
- Modo "solo lectura" offline (MVP)
- Fase 2: conflict resolution UI
- Timestamp comparisons

**Prioridad:** 🟡 MEDIO (MVP no requiere offline robusto)

---

### 🟡 MEDIO - Performance en Consultas de Historial

**Problema:**
Animal con 500+ movimientos puede tardar en cargar historial completo.

**Escenarios:**
- Scroll infinito lento
- Queries sin índices
- Renders innecesarios

**Mitigación:**
```typescript
// Paginación + Virtual Scrolling
const useAnimalMovements = (animalId: string) => {
  return useInfiniteQuery({
    queryKey: ['movements', 'animal', animalId],
    queryFn: ({ pageParam = 0 }) => 
      getMovements({ animalId, limit: 20, offset: pageParam }),
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    staleTime: 60000 // 1 minuto
  })
}

// Índices en DynamoDB
{
  GSI: {
    name: 'MovementsByAnimal',
    partitionKey: 'animalId',
    sortKey: 'executedAt' // Ordenar por fecha
  }
}

// Virtual scrolling para listas largas
<VirtualList
  items={movements}
  height={600}
  itemHeight={80}
  renderItem={(movement) => <MovementCard {...movement} />}
/>
```

**Plan B:**
- Caché agresivo en frontend
- Resúmenes pre-calculados
- Limit hard de 100 movimientos por página

**Prioridad:** 🟡 MEDIO

---

### 🟢 BAJO - Validación de Capacidades

**Problema:**
Usuario ignora warnings de sobrecapacidad, degrada pasturas.

**Escenarios:**
- Warnings poco visibles
- Usuario con prisa los ignora
- Sobrepastoreo sistemático

**Mitigación:**
```typescript
// Multi-nivel de alertas
interface CapacityCheck {
  level: 'ok' | 'warning' | 'critical' | 'blocked'
  currentLoad: number
  capacity: number
  percentage: number
  message: string
}

function checkCapacity(pastureId: string, addCount: number): CapacityCheck {
  const pasture = getPasture(pastureId)
  const newLoad = pasture.currentLoad + addCount
  const percentage = (newLoad / pasture.capacity) * 100
  
  if (percentage < 70) {
    return { level: 'ok', ... }
  } else if (percentage < 90) {
    return { level: 'warning', ... } // Toast naranja
  } else if (percentage < 100) {
    return { level: 'critical', ... } // Modal de confirmación
  } else {
    return { level: 'blocked', ... } // No permitir sin override
  }
}
```

**Plan B:**
- Configurar capacidades estrictas
- Reportes de utilización
- Notificaciones a admins

**Prioridad:** 🟢 BAJO

---

### 🟢 BAJO - Reversión Accidental

**Problema:**
Usuario reversa movimiento por error, causa más confusión.

**Mitigación:**
```typescript
// Modal de confirmación con validaciones
<ReversalModal
  movement={movement}
  requireReason={true}
  requireConfirmation={true}
  cooldownPeriod={5} // segundos
/>

// Límite temporal
if (daysSince(movement.executedAt) > 7) {
  throw new Error('Solo se pueden reversar movimientos de últimos 7 días')
}

// Log completo
movement.reversedAt = now()
movement.reversedBy = currentUser
movement.reversedReason = reason // OBLIGATORIO
```

**Plan B:**
- Audit trail completo
- Restaurar desde backup
- Permisos solo para admins

**Prioridad:** 🟢 BAJO

---

## 9. PLAN DE IMPLEMENTACIÓN

### Fase 1: Base (Semana 1)
- [ ] Crear entidades: Movement, Pasture, Herd
- [ ] Schemas de DynamoDB con GSIs
- [ ] CRUD básico de movements
- [ ] Actualización atómica de ubicaciones

### Fase 2: UI Core (Semana 2)
- [ ] Lista de movimientos
- [ ] Formulario individual (3 pasos)
- [ ] Detalle de movimiento
- [ ] Validaciones de capacidad

### Fase 3: Features Avanzadas (Semana 3)
- [ ] Formulario masivo
- [ ] Estado de ubicaciones
- [ ] Filtros y búsqueda
- [ ] Reversión de movimientos

### Fase 4: Pulido (Semana 4)
- [ ] Animaciones y transiciones
- [ ] Optimizaciones de performance
- [ ] Testing E2E
- [ ] Documentación

---

## 10. MÉTRICAS DE ÉXITO

### KPIs Cuantitativos
- ✅ Tiempo promedio de registro: <60 segundos
- ✅ Adopción móvil: >90% de movimientos desde app
- ✅ Precisión de ubicación: 100% (sin "animales perdidos")
- ✅ Tasa de error en movimientos masivos: <5%
- ✅ Satisfacción del usuario: >4.5/5.0

### KPIs Cualitativos
- ✅ "Ahora sé dónde está cada animal en todo momento"
- ✅ "Registrar movimientos es rápido y simple"
- ✅ "Las alertas de capacidad evitan sobrepastoreo"
- ✅ "El historial me ayuda a tomar mejores decisiones"

---

**FIN DEL ANÁLISIS**

¿Procedo con la implementación? 🚀
