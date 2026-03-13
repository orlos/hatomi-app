# 🐄 Módulo de Animales - Análisis y Diseño

## 1️⃣ Objetivo del Módulo

**Objetivo Principal:**
Permitir a ganaderos gestionar el inventario completo de sus animales de forma simple, rápida y visual, con acceso inmediato a la información más relevante desde cualquier dispositivo (especialmente móvil).

**Objetivos Específicos:**
- ✅ Registrar animales con identificación única (caravana/arete/tatuaje)
- ✅ Consultar información vital en menos de 2 segundos
- ✅ Buscar y filtrar inventario por múltiples criterios
- ✅ Visualizar ubicación actual (finca, vaquera, rebaño)
- ✅ Acceder al historial completo del animal
- ✅ Actualizar información básica (ubicación, estado)
- ✅ Registrar cambios con trazabilidad completa
- ✅ Cargar fotos para identificación visual

**KPIs de Éxito:**
- Tiempo de registro de animal nuevo: <2 minutos
- Tiempo de búsqueda de animal: <3 segundos
- SUS Score (usabilidad): >80/100
- Tasa de adopción móvil: >70%

---

## 2️⃣ Problema que Resuelve

### 🔴 Pain Points Actuales

**Problema #1: Identificación Caótica**
- Ganaderos usan cuadernos, Excel, memory cards mentales
- No hay sistema único de identificación
- Imposible encontrar un animal rápidamente
- Confusión entre animales similares

**Problema #2: Información Dispersa**
- Datos sanitarios en un lugar, reproductivos en otro
- Pesajes en papel, movimientos sin registro
- Imposible tener vista 360° de un animal
- No hay historial confiable

**Problema #3: Falta de Movilidad**
- Ganadero está en el campo, no en la oficina
- Necesita consultar datos en la vaquera
- No puede actualizar información in-situ
- Vuelve a casa y olvida qué hacer

**Problema #4: Toma de Decisiones**
- ¿Cuánto tiempo lleva sin parir?
- ¿Cuándo fue su última vacuna?
- ¿Está ganando peso adecuadamente?
- Sin datos, sin respuestas

### ✅ Solución Propuesta

**Inventario Digital Inteligente:**
- Sistema único de verdad para todos los animales
- Búsqueda instantánea por cualquier criterio
- Vista mobile-first (80% de uso esperado)
- Fotos para identificación visual rápida
- Acceso offline a datos básicos
- Sincronización automática cuando hay señal

**Trazabilidad 360°:**
- Timeline completo del animal desde nacimiento
- Todos los eventos en un solo lugar
- Alertas automáticas (vacunas, partos, servicios)
- Métricas calculadas (días abiertos, ganancia de peso)

**Experiencia Premium:**
- No parece ERP viejo
- Se siente como Instagram/WhatsApp
- Swipe, tap, scroll natural
- Zero learning curve

---

## 3️⃣ Alcance MVP

### ✅ Incluido en MVP

**CRUD Básico:**
- [x] Listar animales (cards visuales)
- [x] Ver detalle de animal (perfil completo)
- [x] Crear animal nuevo (form step-by-step)
- [x] Editar información básica
- [x] Cambiar estado (activo/vendido/muerto/descartado)
- [x] Eliminar animal (soft delete)

**Identificación:**
- [x] Identificador único (caravana/arete)
- [x] Nombre opcional
- [x] Especie: solo bovinos en MVP
- [x] Raza (catálogo común)
- [x] Sexo (macho/hembra)
- [x] Fecha de nacimiento
- [x] Foto de perfil (máx 3 fotos)

**Ubicación:**
- [x] Finca actual
- [x] Vaquera/potrero actual
- [x] Rebaño asignado
- [x] Última fecha de movimiento

**Genealogía Básica:**
- [x] Madre (opcional)
- [x] Padre (opcional)
- [x] Origen (comprado/nacido en finca)

**Búsqueda y Filtros:**
- [x] Búsqueda por identificador
- [x] Búsqueda por nombre
- [x] Filtro por sexo
- [x] Filtro por finca
- [x] Filtro por estado
- [x] Ordenamiento (más recientes, alfabético, edad)

**Visualización:**
- [x] Lista en cards (mobile)
- [x] Vista grid (tablet/desktop)
- [x] Perfil detallado con tabs
- [x] Timeline de eventos recientes (últimos 10)

### ❌ Fuera de MVP (Fase 2)

- [ ] Multi-especie (búfalos, cabras, ovejas, equinos)
- [ ] Genealogía completa (árbol genealógico)
- [ ] Importación masiva (Excel/CSV)
- [ ] Exportación de reportes PDF
- [ ] Códigos QR en caravanas
- [ ] Lector de códigos de barras
- [ ] Comparación entre animales
- [ ] Predicciones con IA
- [ ] Integración con balanzas Bluetooth
- [ ] Galería de fotos extendida (>3 fotos)

---

## 4️⃣ Entidades Involucradas

### Animal (Entidad Principal)

```typescript
interface Animal {
  // Identificación
  id: string                      // UUID
  companyId: string              // Multi-tenancy
  identifier: string             // ARG-001, 1234, etc.
  name?: string                  // Margarita, Luna, etc.
  
  // Biología
  species: 'bovine'              // Solo bovinos en MVP
  breed?: string                 // Holstein, Angus, Brahman, etc.
  sex: 'male' | 'female'
  birthDate: Date                // Requerido
  
  // Ubicación
  currentFarmId: string          // Finca actual
  currentPastureId?: string      // Vaquera/potrero actual
  currentHerdId?: string         // Rebaño actual
  lastLocationUpdate: Date       // Última actualización
  
  // Genealogía
  motherId?: string              // Referencia a otro Animal
  fatherId?: string              // Referencia a otro Animal
  origin: 'born' | 'purchased'   // Nacido o comprado
  acquisitionDate?: Date         // Si fue comprado
  
  // Estado
  status: AnimalStatus           // Ver enum abajo
  statusChangedAt: Date          // Fecha del último cambio
  statusReason?: string          // Razón del cambio
  
  // Multimedia
  photos: string[]               // URLs de S3 (máx 3)
  primaryPhotoIndex: number      // Cuál es la principal
  
  // Metadata
  createdAt: Date
  updatedAt: Date
  createdBy: string              // userId
  notes?: string                 // Notas generales
}

enum AnimalStatus {
  Active = 'active',           // En la finca, productivo
  Sold = 'sold',               // Vendido
  Dead = 'dead',               // Muerto
  Culled = 'culled',           // Descartado
  Transferred = 'transferred'  // Transferido a otra empresa
}
```

### Entidades Relacionadas

**Farm (Finca):**
```typescript
interface Farm {
  id: string
  name: string
  code?: string
  address?: string
  totalArea?: number
  companyId: string
}
```

**Pasture (Vaquera/Potrero):**
```typescript
interface Pasture {
  id: string
  name: string
  farmId: string
  area?: number
  capacity?: number
  companyId: string
}
```

**Herd (Rebaño):**
```typescript
interface Herd {
  id: string
  name: string
  type?: string  // "Lecheras", "Novillas", "Machos"
  companyId: string
}
```

**Event (Evento):**
```typescript
interface Event {
  id: string
  eventType: 'sanitary' | 'reproductive' | 'movement' | 'weighing'
  date: Date
  animalId: string
  companyId: string
  notes?: string
  // Campos específicos según tipo
}
```

---

## 5️⃣ Estados y Reglas de Negocio

### Estados del Animal

```
┌─────────┐
│  DRAFT  │ (opcional: para registros incompletos)
└────┬────┘
     │
     v
┌─────────┐
│ ACTIVE  │ ◄────┐ Estado principal
└────┬────┘      │
     │           │
     ├───────────┼─────► TRANSFERRED (a otra empresa)
     │           │
     ├───────────┘
     │
     ├────────► SOLD (vendido)
     │
     ├────────► DEAD (muerto)
     │
     └────────► CULLED (descartado)
```

### Reglas de Negocio

**RN-01: Identificador Único**
- ✅ Debe ser único dentro de la companyId
- ✅ No puede estar vacío
- ✅ Puede contener letras, números, guiones
- ✅ Máximo 20 caracteres
- ✅ Se sugiere pero no se fuerza formato específico
- ✅ Case-insensitive en búsqueda

**RN-02: Fecha de Nacimiento**
- ✅ Requerida
- ✅ No puede ser futura
- ✅ No puede ser anterior a 30 años (validación de cordura)
- ✅ Se calcula edad automáticamente

**RN-03: Sexo**
- ✅ Requerido (male/female)
- ✅ No se puede cambiar una vez guardado
- ✅ Determina eventos disponibles (servicio/inseminación/parto)

**RN-04: Finca Actual**
- ✅ Requerida
- ✅ Debe existir y pertenecer a la misma companyId
- ✅ Cambio de finca genera evento de movimiento automático

**RN-05: Vaquera/Rebaño**
- ✅ Opcionales
- ✅ Si se especifica vaquera, debe pertenecer a la finca actual
- ✅ Cambio genera evento de movimiento

**RN-06: Genealogía**
- ✅ Madre debe ser hembra
- ✅ Padre debe ser macho
- ✅ Madre/padre deben existir en la base de datos
- ✅ No se puede ser su propio padre/madre (validación recursiva)
- ✅ En MVP no validamos endogamia

**RN-07: Fotos**
- ✅ Máximo 3 fotos en MVP
- ✅ Formato: JPG, PNG, HEIC
- ✅ Tamaño máximo: 5MB por foto
- ✅ Se redimensionan automáticamente a 1200px max
- ✅ Thumbnail de 300px para listado
- ✅ Si se elimina la foto principal, auto-asigna siguiente

**RN-08: Estado**
- ✅ Animal nuevo = ACTIVE por defecto
- ✅ Cambio de estado requiere confirmación
- ✅ Estados finales (SOLD, DEAD, CULLED) no son reversibles
- ✅ Se guarda fecha y razón del cambio
- ✅ Se puede agregar nota explicativa

**RN-09: Eliminación**
- ✅ Soft delete (no se borra físicamente)
- ✅ Solo se puede eliminar si no tiene eventos asociados
- ✅ O se archiva con todos sus eventos
- ✅ Requiere confirmación explícita
- ✅ Admin puede restaurar

**RN-10: Multi-tenancy**
- ✅ Todos los datos filtrados por companyId
- ✅ No se puede ver/editar animales de otras empresas
- ✅ Validaciones de relaciones respetan companyId

---

## 6️⃣ Diseño UX Mobile-First

### Principios de Diseño

**1. Mobile-First (Progressive Enhancement)**
- Diseñar primero para móvil (320px - 768px)
- Agregar funcionalidad en tablet/desktop
- 80% de usuarios usarán móvil en campo

**2. Thumb-Friendly**
- Botones principales en zona de pulgar (bottom 30%)
- Targets mínimos de 44x44px
- Espaciado generoso entre elementos interactivos
- FAB (Floating Action Button) para acción principal

**3. Content-First**
- Info más importante arriba del fold
- Progressive disclosure (mostrar más bajo demanda)
- Evitar scrolls infinitos
- Máximo 2 niveles de navegación

**4. Visual Hierarchy**
- Foto del animal es protagonista
- Identificador en negrita grande
- Info secundaria en gris claro
- Status badges con colores semánticos

**5. Feedback Inmediato**
- Loading states
- Optimistic updates
- Toast notifications
- Pull to refresh

### Flujos de Usuario

**Flujo 1: Consultar Animal (Happy Path)**
```
1. Usuario abre app
   ↓
2. Ve lista de animales (últimos visitados primero)
   ↓
3. Busca por identificador o scroll
   ↓
4. Tap en card del animal
   ↓
5. Ve perfil completo con foto grande
   ↓
6. Scroll down para ver más detalles
   ↓
7. Swipe entre tabs (Info, Eventos, Genealogía)
   ↓
8. Back button para volver

Tiempo total: 5-10 segundos
Taps: 2-3
```

**Flujo 2: Registrar Animal Nuevo**
```
1. Usuario en lista de animales
   ↓
2. Tap en FAB (+) flotante
   ↓
3. Form multi-step (wizard):
   
   Step 1: Identificación
   - Foto (opcional, tomar con cámara o galería)
   - Identificador (obligatorio)
   - Nombre (opcional)
   
   Step 2: Información Básica
   - Sexo (botones grandes M/F)
   - Fecha nacimiento (date picker)
   - Raza (dropdown con búsqueda)
   - Origen (nacido/comprado)
   
   Step 3: Ubicación
   - Finca (dropdown)
   - Vaquera (dropdown, filtered by finca)
   - Rebaño (dropdown, opcional)
   
   Step 4: Genealogía (opcional)
   - Madre (búsqueda)
   - Padre (búsqueda)
   - Botón "Omitir"
   
   Step 5: Confirmación
   - Preview de datos
   - Botón "Guardar" grande
   ↓
4. Loading + Success toast
   ↓
5. Navega automáticamente al perfil creado

Tiempo total: 1-2 minutos
Steps: 4-5
```

**Flujo 3: Búsqueda Rápida**
```
1. Usuario en lista
   ↓
2. Tap en search bar (sticky header)
   ↓
3. Teclado abre automáticamente
   ↓
4. Escribe identificador o nombre
   ↓
5. Resultados filtran en tiempo real
   ↓
6. Tap en resultado
   ↓
7. Ve perfil

Tiempo total: 3-5 segundos
Taps: 2
```

### Estructura de Pantallas

#### 📱 Pantalla 1: Lista de Animales

**Layout Mobile:**
```
┌─────────────────────────────┐
│ ☰  Animales      🔍  [+FAB] │ ← Header sticky
├─────────────────────────────┤
│ 🔍 Buscar identificador...  │ ← Search bar
├─────────────────────────────┤
│ 🏷️ Filtros activos: Hembras│ ← Filter chips
│ ✕ Activos                   │
├─────────────────────────────┤
│                             │
│ ┌─────────────────────────┐ │
│ │ 📸    ARG-001          │ │ ← Card
│ │ img   Margarita        │ │
│ │       🐄 Hembra · 3 años│ │
│ │       📍 Finca Sur      │ │
│ │       🟢 Activo         │ │
│ └─────────────────────────┘ │
│                             │
│ ┌─────────────────────────┐ │
│ │ 📸    ARG-045          │ │
│ │ img   Luna             │ │
│ │       🐄 Hembra · 2 años│ │
│ │       📍 Finca Norte    │ │
│ │       🟢 Activo         │ │
│ └─────────────────────────┘ │
│                             │
│ ┌─────────────────────────┐ │
│ │ 📸    ARG-123          │ │
│ │ [?]   Sin nombre       │ │
│ │       🐄 Macho · 1 año  │ │
│ │       📍 Finca Sur      │ │
│ │       🟢 Activo         │ │
│ └─────────────────────────┘ │
│                             │
├─────────────────────────────┤
│  🏠  🐄  📅  🏢  ⋯          │ ← Bottom nav
└─────────────────────────────┘
```

**Elementos:**
- Header: título + search + FAB
- Search bar: always visible, filtrado instantáneo
- Filter chips: visibles si hay filtros activos
- Cards: foto + info esencial + badge de estado
- Empty state: ilustración + CTA "Registrar primer animal"
- Pull to refresh
- Infinite scroll (virtual scroll)
- Skeleton loading

**Interacciones:**
- Tap card → Ver detalle
- Tap search → Focus + keyboard
- Tap filter chip X → Remover filtro
- Tap FAB → Nuevo animal
- Swipe right on card → Quick actions (editar/mover)
- Long press → Select mode (multi-select)

#### 📱 Pantalla 2: Detalle de Animal

**Layout Mobile:**
```
┌─────────────────────────────┐
│ ← ARG-001         ⋯ [Edit] │ ← Header
├─────────────────────────────┤
│                             │
│   ┌─────────────────────┐   │
│   │                     │   │
│   │     📸 PHOTO        │   │ ← Hero image
│   │      LARGE          │   │   (swipeable gallery)
│   │                     │   │
│   └─────────────────────┘   │
│   🟢 ACTIVO                 │ ← Status badge
│                             │
│   ARG-001                   │ ← ID grande
│   Margarita                 │ ← Nombre
│   🐄 Hembra Holstein        │ ← Especie/Raza/Sexo
│   📅 3 años 2 meses         │ ← Edad calculada
│                             │
├─────────────────────────────┤
│ 📍 Ubicación        [Mover] │ ← Section
│                             │
│ 🏢 Finca Principal          │
│ 🌾 Vaquera Norte            │
│ 🏷️  Rebaño Lecheras        │
│ 🕐 Actualizado: Hace 2 días │
│                             │
├─────────────────────────────┤
│ 👨‍👩‍👧 Genealogía              │ ← Section
│                             │
│ 👩 Madre: ARG-050 (Estrella)│
│ 👨 Padre: ARG-100 (Toro Rey)│
│ 🏠 Origen: Nacido en finca  │
│                             │
├─────────────────────────────┤
│ 📊 Estadísticas             │ ← Section
│                             │
│ ⚖️  Último pesaje: 450 kg   │
│ 📅 Hace 15 días             │
│                             │
│ 💉 Última vacuna: Aftosa    │
│ 📅 Hace 3 meses             │
│                             │
├─────────────────────────────┤
│ 🗓️  Eventos Recientes       │ ← Section
│                             │
│ ┌─────────────────────────┐ │
│ │ 💉 Vacunación           │ │
│ │    Antiparasitaria      │ │
│ │    🕐 Hace 2 días       │ │
│ └─────────────────────────┘ │
│                             │
│ ┌─────────────────────────┐ │
│ │ ⚖️  Pesaje              │ │
│ │    450 kg               │ │
│ │    🕐 Hace 15 días      │ │
│ └─────────────────────────┘ │
│                             │
│ [Ver historial completo →] │
│                             │
├─────────────────────────────┤
│ 📝 Notas                    │ ← Section
│                             │
│ Animal dócil, buena madre.  │
│ Responde al nombre.         │
│                             │
├─────────────────────────────┤
│                             │
│ [🗑️  Eliminar Animal]       │ ← Danger zone
│                             │
└─────────────────────────────┘
```

**Elementos:**
- Hero image con gallery swipeable
- Status badge prominente
- Secciones colapsables (acordeón)
- CTAs contextuales (Mover, Editar, etc.)
- Timeline de eventos
- Notas editables inline
- Danger zone al final

**Interacciones:**
- Swipe photos → Galería
- Tap photo → Fullscreen
- Tap "⋯" → Menu (Editar, Cambiar estado, Compartir, Eliminar)
- Tap "Mover" → Modal de cambio de ubicación
- Tap evento → Ver detalle del evento
- Tap "Ver historial" → Pantalla de eventos filtrados
- Pull to refresh

#### 📱 Pantalla 3: Formulario Nuevo Animal

**Layout Step 1 - Identificación:**
```
┌─────────────────────────────┐
│ ✕  Nuevo Animal      [1/4] │ ← Progress
├─────────────────────────────┤
│                             │
│ Identificación              │ ← Step title
│                             │
│ ┌─────────────────────────┐ │
│ │                         │ │
│ │    📸 PHOTO             │ │ ← Photo picker
│ │    PLACEHOLDER          │ │   (tap to add)
│ │    Toca para agregar    │ │
│ │                         │ │
│ └─────────────────────────┘ │
│                             │
│ Identificador *             │
│ ┌─────────────────────────┐ │
│ │ ARG-                    │ │ ← Input
│ │                         │ │
│ └─────────────────────────┘ │
│ Ej: caravana, arete, tatuaje│ ← Helper text
│                             │
│ Nombre (opcional)           │
│ ┌─────────────────────────┐ │
│ │                         │ │
│ └─────────────────────────┘ │
│                             │
│                             │
│                             │
│                             │
│ [     Siguiente →     ]     │ ← CTA
│                             │
└─────────────────────────────┘
```

**Layout Step 2 - Info Básica:**
```
┌─────────────────────────────┐
│ ←  Nuevo Animal      [2/4] │
├─────────────────────────────┤
│                             │
│ Información Básica          │
│                             │
│ Sexo *                      │
│ ┌──────────┬──────────────┐ │
│ │  🐃 Macho │  🐄 Hembra  │ │ ← Toggle buttons
│ └──────────┴──────────────┘ │
│                             │
│ Fecha de Nacimiento *       │
│ ┌─────────────────────────┐ │
│ │  📅 11/03/2023          │ │ ← Date picker
│ └─────────────────────────┘ │
│ Edad: 3 años                │ ← Calculated
│                             │
│ Raza                        │
│ ┌─────────────────────────┐ │
│ │ Holstein            ▼   │ │ ← Dropdown
│ └─────────────────────────┘ │
│                             │
│ Origen *                    │
│ ┌──────────┬──────────────┐ │
│ │ 🏠 Nacido │ 🛒 Comprado │ │ ← Toggle
│ └──────────┴──────────────┘ │
│                             │
│                             │
│ [ ← Atrás ] [ Siguiente → ] │
│                             │
└─────────────────────────────┘
```

**Layout Step 3 - Ubicación:**
```
┌─────────────────────────────┐
│ ←  Nuevo Animal      [3/4] │
├─────────────────────────────┤
│                             │
│ Ubicación Actual            │
│                             │
│ Finca *                     │
│ ┌─────────────────────────┐ │
│ │ Finca Principal     ▼   │ │ ← Dropdown
│ └─────────────────────────┘ │
│                             │
│ Vaquera/Potrero             │
│ ┌─────────────────────────┐ │
│ │ Seleccionar...      ▼   │ │ ← Dropdown
│ └─────────────────────────┘ │   (filtered by finca)
│                             │
│ Rebaño                      │
│ ┌─────────────────────────┐ │
│ │ Seleccionar...      ▼   │ │
│ └─────────────────────────┘ │
│                             │
│ ℹ️  Puedes cambiarlo después│
│                             │
│                             │
│                             │
│ [ ← Atrás ] [ Siguiente → ] │
│                             │
└─────────────────────────────┘
```

**Layout Step 4 - Resumen:**
```
┌─────────────────────────────┐
│ ←  Confirmar         [4/4] │
├─────────────────────────────┤
│                             │
│ ┌─────────────────────────┐ │
│ │     [Photo]             │ │
│ └─────────────────────────┘ │
│                             │
│ ARG-001 · Margarita         │
│ 🐄 Hembra Holstein          │
│ 📅 3 años (nacida el ...)   │
│ 🏠 Nacida en finca          │
│                             │
│ 📍 Ubicación                │
│ • Finca Principal           │
│ • Vaquera Norte             │
│ • Rebaño Lecheras           │
│                             │
│ ┌─────────────────────────┐ │
│ │   [Guardar Animal]      │ │ ← CTA grande
│ └─────────────────────────┘ │
│                             │
│      [ ← Editar ]           │
│                             │
└─────────────────────────────┘
```

### Colores y Estados

**Status Colors:**
```typescript
const statusColors = {
  active: {
    bg: 'bg-green-100',
    text: 'text-green-800',
    border: 'border-green-300',
    dot: 'bg-green-500'
  },
  sold: {
    bg: 'bg-blue-100',
    text: 'text-blue-800',
    border: 'border-blue-300',
    dot: 'bg-blue-500'
  },
  dead: {
    bg: 'bg-gray-100',
    text: 'text-gray-800',
    border: 'border-gray-300',
    dot: 'bg-gray-500'
  },
  culled: {
    bg: 'bg-orange-100',
    text: 'text-orange-800',
    border: 'border-orange-300',
    dot: 'bg-orange-500'
  }
}
```

**Brand Colors:**
- Primary: `#10b981` (verde esmeralda)
- Primary hover: `#059669`
- Background: `#ffffff`
- Card: `#f9fafb`
- Border: `#e5e7eb`
- Text primary: `#111827`
- Text secondary: `#6b7280`

---

## 7️⃣ Estructura Visual Premium

### Componentes Reutilizables

**1. AnimalCard**
```
┌─────────────────────────────┐
│ ┌───┐ ARG-001        🟢    │
│ │img│ Margarita             │
│ │   │ 🐄 Hembra · 3 años    │
│ └───┘ 📍 Finca Sur          │
└─────────────────────────────┘
```
- Foto thumbnail 64x64px con placeholder
- Identificador en bold
- Nombre en regular (si existe)
- Iconos + texto secundario
- Badge flotante de estado
- Hover effect
- Tap feedback

**2. StatsCard**
```
┌────────────────┐
│ 247            │ ← Número grande
│ Total Animales │ ← Label
│ +12 este mes   │ ← Delta
└────────────────┘
```
- Número prominente (32px)
- Label descriptivo
- Delta opcional con color
- Icon opcional

**3. ImageGallery**
- Swiper/Flickity
- Dots indicator
- Fullscreen mode
- Zoom gestures
- Download/Share actions

**4. StatusBadge**
```
🟢 ACTIVO
🔵 VENDIDO
⚫ MUERTO
🟠 DESCARTADO
```
- Icon + texto
- Color semántico
- Tamaños: sm, md, lg
- Variants: solid, outline

**5. SearchBar**
```
┌─────────────────────────────┐
│ 🔍 Buscar por identificador │
└─────────────────────────────┘
```
- Sticky header
- Autocomplete
- Clear button
- Loading spinner
- Debounced (300ms)

**6. FilterSheet** (Bottom Sheet)
```
┌─────────────────────────────┐
│ ──  Filtros                 │
├─────────────────────────────┤
│                             │
│ Sexo                        │
│ ☐ Machos  ☐ Hembras         │
│                             │
│ Estado                      │
│ ☐ Activos  ☐ Vendidos       │
│ ☐ Muertos  ☐ Descartados    │
│                             │
│ Finca                       │
│ [Dropdown]                  │
│                             │
│ [Limpiar] [Aplicar Filtros] │
└─────────────────────────────┘
```
- Slide up animation
- Backdrop blur
- Reset button
- Apply button

**7. EmptyState**
```
┌─────────────────────────────┐
│                             │
│        🐄                   │
│  (ilustración SVG)          │
│                             │
│  No hay animales            │
│  registrados                │
│                             │
│  Comienza agregando         │
│  tu primer animal           │
│                             │
│  [ + Registrar Animal ]     │
│                             │
└─────────────────────────────┘
```

### Tipografía

```css
/* Headers */
h1: 28px / 700 / -0.02em
h2: 24px / 700 / -0.01em
h3: 20px / 600 / -0.01em
h4: 18px / 600 / 0

/* Body */
body: 16px / 400 / 0
body-medium: 16px / 500 / 0
body-small: 14px / 400 / 0

/* Captions */
caption: 12px / 400 / 0
caption-bold: 12px / 600 / 0.02em

/* Labels */
label: 14px / 500 / 0.01em
```

### Espaciado

```css
/* Scale: 4px base */
spacing-1: 4px
spacing-2: 8px
spacing-3: 12px
spacing-4: 16px
spacing-5: 20px
spacing-6: 24px
spacing-8: 32px
spacing-10: 40px
spacing-12: 48px
```

### Elevaciones

```css
/* Shadows */
shadow-sm: 0 1px 2px rgba(0,0,0,0.04)
shadow-md: 0 4px 6px rgba(0,0,0,0.06)
shadow-lg: 0 10px 15px rgba(0,0,0,0.08)
shadow-xl: 0 20px 25px rgba(0,0,0,0.10)
```

### Animaciones

```css
/* Transitions */
transition-fast: 150ms ease
transition-base: 200ms ease
transition-slow: 300ms ease

/* Common animations */
@keyframes fadeIn
@keyframes slideUp
@keyframes scaleIn
@keyframes shimmer (loading)
```

---

## 8️⃣ Riesgos Técnicos

### 🔴 Riesgo Alto

**R1: Performance con muchos registros**
- **Problema:** Lista de 1000+ animales laggeará
- **Mitigación:**
  - Virtual scrolling (react-window)
  - Paginación en backend (limit 50)
  - Lazy loading de imágenes
  - Thumbnail generations en S3
  - Caching agresivo con React Query

**R2: Subida de fotos en zonas rurales**
- **Problema:** Conexión lenta/intermitente
- **Mitigación:**
  - Compresión de imágenes en cliente
  - Progress indicator
  - Retry automático con exponential backoff
  - Queue de uploads para enviar cuando haya señal
  - Modo offline con local storage

**R3: Sincronización de datos**
- **Problema:** Conflictos entre móvil y backend
- **Mitigación:**
  - Optimistic updates con rollback
  - Timestamps para detección de conflictos
  - Conflict resolution strategy (last-write-wins)
  - Sync queue con reintentos

### 🟡 Riesgo Medio

**R4: Validaciones complejas de genealogía**
- **Problema:** Ciclos infinitos, endogamia
- **Mitigación:**
  - Validación básica en MVP (solo madre/padre válidos)
  - Árbol completo en Fase 2
  - Límite de profundidad de validación

**R5: Búsqueda en tiempo real**
- **Problema:** Queries costosas en DynamoDB
- **Mitigación:**
  - Debounce de 300ms
  - ElasticSearch o Algolia en futuro
  - Por ahora búsqueda con GSI1 (identifier)
  - Límite de resultados a 20

**R6: Multi-tenancy leaks**
- **Problema:** Ver animales de otras empresas
- **Mitigación:**
  - Filtro por companyId en TODAS las queries
  - Authorization rules en Amplify
  - Tests de aislamiento
  - Logging de accesos

### 🟢 Riesgo Bajo

**R7: UX inconsistente entre plataformas**
- **Problema:** Se ve bien en iPhone, mal en Android
- **Mitigación:**
  - Testing en múltiples devices
  - PWA standards
  - Fallbacks CSS
  - Progressive enhancement

**R8: Pérdida de datos en formulario**
- **Problema:** Usuario cierra app sin guardar
- **Mitigación:**
  - Auto-save en localStorage cada step
  - Restore on mount
  - Prompt de confirmación al salir

---

## 🎯 Métricas de Éxito

**Técnicas:**
- [ ] Time to Interactive < 3s (mobile 3G)
- [ ] First Contentful Paint < 1.5s
- [ ] Lighthouse Performance > 90
- [ ] Bundle size < 200KB (gzipped)
- [ ] 0 memory leaks

**UX:**
- [ ] SUS Score > 80/100
- [ ] Task success rate > 95%
- [ ] Error rate < 5%
- [ ] Time to complete registration < 2min
- [ ] Time to find animal < 5s

**Business:**
- [ ] 70% de uso móvil
- [ ] 50+ animales registrados por empresa en primer mes
- [ ] <10% tasa de abandono
- [ ] 4.5+ rating en feedback

---

## ✅ Next Steps

Con este análisis completo, estamos listos para implementar:

1. **Tipos TypeScript** - Interfaces y types
2. **Estructura de módulo** - Carpetas y archivos
3. **Services** - API calls y business logic
4. **Hooks** - React Query hooks
5. **Components** - UI components reutilizables
6. **Screens** - Páginas completas
7. **Forms** - Validaciones con zod
8. **Integration** - Amplify backend

¿Listo para comenzar implementación? 🚀
