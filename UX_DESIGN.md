# Diseño de Experiencia de Usuario - Hatomi
## Plataforma Ganadera Premium Mobile-First

**Versión:** 1.0  
**Fecha:** Marzo 11, 2026  
**Filosofía:** "Tomar decisiones ganaderas en segundos, no en minutos"

---

## Resumen Ejecutivo

Hatomi se diseña **primero para el móvil**, asumiendo que el 80% de las interacciones serán desde teléfonos en el campo. La interfaz debe sentirse como una app premium de 2026 (Notion, Linear, Arc), no como un ERP agrícola de 2010.

### Principios de Diseño

1. **Mobile-First, Not Mobile-Adapted**
   - Diseñamos cada pantalla para 375px primero
   - Luego expandimos a tablet y desktop
   - No al revés

2. **Maximum 3 Taps to Anything**
   - Ninguna acción toma más de 3 taps
   - Información crítica en home
   - Navegación predictiva

3. **Glanceable Information**
   - Usuario debe entender la pantalla en <3 segundos
   - Escaneo visual inmediato
   - Jerarquía clara

4. **Progressive Disclosure**
   - Mostrar lo esencial, ocultar lo avanzado
   - Drill-down para detalles
   - No abrumar con opciones

5. **Zero Learning Curve**
   - Si necesita tutorial, fallamos
   - Iconografía universal
   - Labels claros y en español

6. **Feedback Instantáneo**
   - Confirmación visual <100ms
   - Animaciones sutiles
   - Estados de carga elegantes

7. **Premium Feel**
   - Espaciado generoso
   - Tipografía legible (16px mínimo)
   - Colores con propósito
   - Micro-interactions delicadas

---

## 1. Estructura de Navegación

### Arquitectura: Bottom Tab Navigation (Mobile)

```
┌─────────────────────────────────────────┐
│                                         │
│         CONTENIDO PRINCIPAL             │
│                                         │
│                                         │
│                                         │
│                                         │
│                                         │
│                                         │
└─────────────────────────────────────────┘
┌─────────────────────────────────────────┐
│  🏠      🐄      ➕      📋      👤      │
│ Inicio  Animales  Acción  Tareas  Perfil│
└─────────────────────────────────────────┘
```

### 5 Tabs Principales (Mobile)

**1. 🏠 Inicio (Dashboard)**
- Vista general de decisiones críticas
- Alertas prioritarias
- Métricas clave
- Acceso rápido a acciones

**2. 🐄 Animales**
- Lista de animales
- Búsqueda rápida
- Filtros esenciales
- Vista de fichas

**3. ➕ Acción Rápida (Central, destacado)**
- FAB (Floating Action Button) central
- Modal que se expande
- Acciones frecuentes:
  - Registrar evento
  - Agregar animal
  - Captura rápida
  - Escanear identificador

**4. 📋 Tareas & Alertas**
- Tareas pendientes
- Alertas activas
- Calendario de eventos próximos

**5. 👤 Perfil & Más**
- Usuario actual
- Cambiar empresa/finca
- Configuración
- Reportes
- Ayuda

---

### Navegación Desktop (Sidebar Left)

```
┌─────────┬───────────────────────────────────┐
│  🏠     │                                   │
│ Inicio  │                                   │
│         │                                   │
│  🐄     │        CONTENIDO PRINCIPAL        │
│Animales │                                   │
│         │                                   │
│  📅     │                                   │
│Eventos  │                                   │
│         │                                   │
│  📊     │                                   │
│Reportes │                                   │
│         │                                   │
│  ⚙️     │                                   │
│ Config  │                                   │
│         │                                   │
└─────────┴───────────────────────────────────┘
```

**Sidebar colapsable:**
- Al colapsar, solo muestra íconos
- Expande al hover
- Usuario puede fijarla expandida

---

## 2. Pantallas Principales

### 2.1 Dashboard / Inicio (Mobile)

**Objetivo:** Información crítica en un vistazo de 3 segundos

```
┌─────────────────────────────────────────┐
│ ← Finca Norte          🔔 (3)  ⚙️       │ ← Header sticky
├─────────────────────────────────────────┤
│                                         │
│  Buenos días, Carlos 👋                 │ ← Saludo personalizado
│  Tienes 3 alertas que requieren         │
│  atención hoy                           │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 🚨 ALERTAS CRÍTICAS                 │ │
│ ├─────────────────────────────────────┤ │
│ │                                     │ │
│ │ 🟠 10 animales sin vacunar          │ │
│ │    Antiaftosa vence en 3 días       │ │
│ │    Ver animales →                   │ │
│ │                                     │ │
│ │ 🔴 2 vacas con >100 días abiertos   │ │
│ │    Requieren atención reproductiva  │ │
│ │    Ver vacas →                      │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 📊 RESUMEN HOY                      │ │
│ ├─────────────────────────────────────┤ │
│ │                                     │ │
│ │  🐄 247    📈 15L/día   ✅ 3/8      │ │
│ │  Animales  Producción   Tareas      │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ ⚡ ACCIONES RÁPIDAS                 │ │
│ ├─────────────────────────────────────┤ │
│ │                                     │ │
│ │  [💉]      [🐂]      [🥛]      [📋] │ │
│ │  Vacunar   Servicio  Leche   Pesaje │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 📅 PRÓXIMOS 7 DÍAS                  │ │
│ ├─────────────────────────────────────┤ │
│ │                                     │ │
│ │ Miércoles 13                        │ │
│ │ • 5 partos estimados                │ │
│ │                                     │ │
│ │ Viernes 15                          │ │
│ │ • Vacunación lote 12                │ │
│ │ • Visita veterinario                │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 📈 TENDENCIAS                       │ │
│ ├─────────────────────────────────────┤ │
│ │                                     │ │
│ │ Producción de Leche (7 días)        │ │
│ │ ╭─╮                                 │ │
│ │ │ │╭─╮╭─╮                           │ │
│ │ │ ││ ││ │╭─╮╭─╮                     │ │
│ │ ┴─┴┴─┴┴─┴┴─┴┴─┴───                 │ │
│ │ L M M J V S D                       │ │
│ │                                     │ │
│ │ 3,850 L  ↑ 5% vs semana anterior    │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
└─────────────────────────────────────────┘
```

**Características:**

✓ **Scroll vertical infinito** (no paginación)  
✓ **Pull to refresh** (gesto nativo)  
✓ **Cards con sombra sutil** (depth)  
✓ **Colores de severidad** (rojo crítico, naranja warning, verde ok)  
✓ **Números grandes** (legibles sin esfuerzo)  
✓ **CTAs claros** ("Ver animales →", no solo íconos)  

**Interacciones:**

- Tap en alerta → Navega a lista filtrada
- Tap en métrica → Drill-down con detalles
- Tap en acción rápida → Modal de registro
- Swipe left en alerta → Posponer/Descartar

---

### 2.2 Lista de Animales (Mobile)

```
┌─────────────────────────────────────────┐
│ ← Animales                    🔍  ⋮     │
├─────────────────────────────────────────┤
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 🔍 Buscar por arete, nombre...      │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ [ Todos (247) ] [ Activos ] [ Preñadas ]│ ← Tabs/filtros rápidos
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 📷        ARG-001                   →│ │
│ │ [Foto]    Margarita                  │ │
│ │           Hembra · 2 años            │ │
│ │           🟢 Activa · Preñada       │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 📷        ARG-002                   →│ │
│ │ [Foto]    -                          │ │
│ │           Macho · 6 meses            │ │
│ │           🟢 Activo · Levante       │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 📷        ARG-003                   →│ │
│ │ [Foto]    Reina                      │ │
│ │           Hembra · 4 años            │ │
│ │           🔴 Alerta: 95 días abiertos│ │
│ └─────────────────────────────────────┘ │
│                                         │
│              ... más animales ...       │
│                                         │
│                  [➕]                   │ ← FAB para agregar
└─────────────────────────────────────────┘
```

**Características:**

✓ **Cards horizontales** con foto thumbnail  
✓ **Información escaneable** (2 líneas máximo)  
✓ **Indicadores de estado** (íconos + colores)  
✓ **Infinite scroll** con skeleton loaders  
✓ **Búsqueda con debounce** (300ms)  
✓ **Filtros horizontales** (swipeable)  

**Interacciones:**

- Tap en card → Ficha del animal
- Long press → Menú contextual (Editar, Mover, Registrar evento)
- Swipe right → Acciones rápidas (Vacunar, Pesar, Servicio)
- Pull down → Refresh

---

### 2.3 Ficha de Animal (Mobile)

**Objetivo:** Toda la información del animal en una vista scrolleable

```
┌─────────────────────────────────────────┐
│ ← ARG-001              ⋮  ⚠️  📤       │
├─────────────────────────────────────────┤
│                                         │
│          ┌───────────────────┐          │
│          │                   │          │
│          │    [Foto animal]  │          │ ← Foto grande
│          │                   │          │
│          └───────────────────┘          │
│                                         │
│              Margarita                  │ ← Nombre (si tiene)
│             ARG-001                     │ ← Identificador
│                                         │
│  🟢 Activa • Preñada • En leche        │ ← Status badges
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ ⚡ ACCIONES RÁPIDAS                 │ │
│ ├─────────────────────────────────────┤ │
│ │                                     │ │
│ │  [💉]   [🐂]   [🥛]   [⚖️]   [📋]  │ │
│ │ Vacunar Servicio Leche Pesar  Más   │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 📊 INFORMACIÓN CLAVE                │ │
│ ├─────────────────────────────────────┤ │
│ │                                     │ │
│ │ Edad                 2 años 3 meses │ │
│ │ Raza                 Holstein 75%   │ │
│ │ Peso actual          480 kg         │ │
│ │ Finca                Finca Norte    │ │
│ │ Vaquera              Lecheras A     │ │
│ │ Rebaño               Vacas Lecheras │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 🐂 REPRODUCTIVO                     │ │
│ ├─────────────────────────────────────┤ │
│ │                                     │ │
│ │ Estado               Preñada ✓      │ │
│ │ Días de gestación    120 días       │ │
│ │ Parto estimado       Jul 15, 2026   │ │
│ │ Días abiertos        -              │ │
│ │ Último parto         Oct 28, 2025   │ │
│ │ Total crías          2              │ │
│ │                                     │ │
│ │            Ver historial →          │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 🥛 PRODUCCIÓN                       │ │
│ ├─────────────────────────────────────┤ │
│ │                                     │ │
│ │ Lactancia actual     #2             │ │
│ │ Días en leche        134 días       │ │
│ │ Producción hoy       18 L           │ │
│ │ Promedio 7 días      17.5 L/día     │ │
│ │ Total lactancia      2,340 L        │ │
│ │                                     │ │
│ │ ╭─╮     ╭─╮                         │ │
│ │ │ │╭─╮╭─╮│ │╭─╮                     │ │
│ │ ┴─┴┴─┴┴─┴┴─┴┴─┴─────               │ │
│ │ Últimos 7 días                      │ │
│ │                                     │ │
│ │            Ver curva →              │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 💉 SANIDAD                          │ │
│ ├─────────────────────────────────────┤ │
│ │                                     │ │
│ │ Última vacuna        Mar 1, 2026    │ │
│ │ Próxima vacuna       Jun 1, 2026    │ │
│ │ Última desparasit.   Feb 15, 2026   │ │
│ │ Tratamientos activos Ninguno        │ │
│ │                                     │ │
│ │            Ver historial →          │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 🧬 GENEALOGÍA                       │ │
│ ├─────────────────────────────────────┤ │
│ │                                     │ │
│ │ Madre    ARG-050 (Reina II)        →│ │
│ │ Padre    Toro Holstein #H123       →│ │
│ │ Crías    ARG-120, ARG-135          →│ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 📅 HISTORIAL RECIENTE               │ │
│ ├─────────────────────────────────────┤ │
│ │                                     │ │
│ │ Mar 10 • 8:30 AM                    │ │
│ │ 🥛 Producción de leche              │ │
│ │    18 litros (ordeño AM)            │ │
│ │    Por: Carlos Ruiz                 │ │
│ │                                     │ │
│ │ Mar 5 • 2:15 PM                     │ │
│ │ ⚖️ Pesaje                           │ │
│ │    480 kg (+5 kg desde último)      │ │
│ │    Por: Juan Pérez                  │ │
│ │                                     │ │
│ │ Mar 1 • 10:00 AM                    │ │
│ │ 💉 Vacunación                       │ │
│ │    Antiaftosa • 2 ml                │ │
│ │    Por: Dr. María González          │ │
│ │                                     │ │
│ │         Ver todo el historial →     │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 📝 NOTAS                            │ │
│ ├─────────────────────────────────────┤ │
│ │                                     │ │
│ │ Animal dócil, fácil de ordeñar.     │ │
│ │ Prefiere pasto en zona norte.       │ │
│ │                                     │ │
│ │                  Editar →           │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
└─────────────────────────────────────────┘
```

**Características:**

✓ **Scroll vertical largo** (toda la info en una página)  
✓ **Sections colapsables** (opcional, para poder contraer)  
✓ **Gráficos inline** (pequeños, glanceables)  
✓ **Navegación a entidades relacionadas** (madre, padre)  
✓ **Timeline de eventos recientes** (últimos 5)  
✓ **Acciones rápidas persistentes** (sticky al scroll)  

**Interacciones:**

- Header con 3 dots (⋮) → Menú (Editar, Mover, Eliminar, Compartir)
- ⚠️ → Ver alertas activas del animal
- 📤 → Compartir ficha (PDF, WhatsApp)
- Tap en sección → Expandir/colapsar (si implementamos colapso)
- Tap en "Ver historial" → Página dedicada con filtros

---

## 3. Dashboard Ideal (Detallado)

### Versión Desktop: Layout de 3 Columnas

```
┌─────────┬─────────────────────────────────────────────────────────────────┬─────────────┐
│  MENU   │                        COLUMNA PRINCIPAL                        │  SIDEBAR    │
│         │                                                                 │   RIGHT     │
│  🏠     │  Buenos días, Carlos 👋                                        │             │
│ Inicio  │  Viernes, 11 marzo 2026 • Finca Norte                          │ 🔔 ALERTAS  │
│         │                                                                 │             │
│  🐄     │  ┌──────────────────────────────────────────────────────────┐  │ 🔴 Críticas │
│Animales │  │ 📊 MÉTRICAS CLAVE                                        │  │             │
│         │  ├──────────────────────────────────────────────────────────┤  │ 10 animales │
│  📅     │  │                                                          │  │ sin vacunar │
│Eventos  │  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐│  │ Ver →       │
│         │  │  │   🐄      │  │   🥛      │  │   🐂      │  │   ⚖️     ││  │             │
│  📊     │  │  │   247     │  │  3,850 L  │  │   89%     │  │  480 kg ││  │ 🟠 Atención │
│Reportes │  │  │  Animales │  │   Leche   │  │  Preñez   │  │   Peso  ││  │             │
│         │  │  │  activos  │  │   semanal │  │    tasa   │  │ promedio││  │ 2 vacas +100│
│  ⋮      │  │  │           │  │           │  │           │  │         ││  │ días abiertos│
│         │  │  │  ↑ 3      │  │  ↑ 5%     │  │  → 0%     │  │  ↑ 2 kg ││  │ Ver →       │
│         │  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘│  │             │
│         │  │                                                          │  │ 🟢 Info     │
│         │  └──────────────────────────────────────────────────────────┘  │             │
│         │                                                                 │ 5 partos    │
│         │  ┌──────────────────────────────────────────────────────────┐  │ estimados   │
│         │  │ 📈 PRODUCCIÓN DE LECHE (30 DÍAS)                         │  │ esta semana │
│         │  ├──────────────────────────────────────────────────────────┤  │ Ver →       │
│         │  │                                                          │  │             │
│         │  │     ╭─╮                                                  │  ├─────────────┤
│         │  │     │ │    ╭─╮                                          │  │             │
│         │  │  ╭─╮│ │╭─╮╭│ │╭─╮                                      │  │ 📅 PRÓXIMO  │
│         │  │  │ ││ ││ ││  ││ │    ╭─╮╭─╮                           │  │             │
│         │  │ ─┴─┴┴─┴┴─┴┴──┴┴─┴────┴─┴┴─┴────────────────           │  │ Miércoles   │
│         │  │                                                          │  │ Vacunación  │
│         │  │  600 L/día promedio    ↑ 8% vs mes anterior            │  │ lote 12     │
│         │  │                                                          │  │             │
│         │  └──────────────────────────────────────────────────────────┘  │ Viernes     │
│         │                                                                 │ Visita      │
│         │  ┌──────────────────────┬────────────────────────────────────┐ │ veterinario │
│         │  │ 🐂 REPRODUCTIVO      │  💉 SANIDAD                        │ │             │
│         │  ├──────────────────────┼────────────────────────────────────┤ └─────────────┘
│         │  │                      │                                    │
│         │  │ Días abiertos prom.  │  Próximas vacunas                 │
│         │  │ 42 días              │  15 animales (3 días)              │
│         │  │                      │                                    │
│         │  │ Partos este mes      │  Tratamientos activos             │
│         │  │ 3 de 5 estimados     │  2 animales                        │
│         │  │                      │                                    │
│         │  │ Tasa de concepción   │  Última desparasitación           │
│         │  │ 89% (último mes)     │  Feb 15 • 247 animales            │
│         │  │                      │                                    │
│         │  └──────────────────────┴────────────────────────────────────┘
│         │                                                                 
└─────────┴─────────────────────────────────────────────────────────────────┴─────────────┘
```

**Características Desktop:**

✓ **Grid de 3 columnas** (sidebar, main, alerts)  
✓ **Cards con hover states** (elevación sutil)  
✓ **Gráficos más grandes** (Recharts o Tremor)  
✓ **Density más alta** (más info en menos scroll)  
✓ **Keyboard shortcuts** (atajos para power users)  

---

## 4. Fichas de Animal (Patrones Avanzados)

### Estado Visual del Animal

**Badges de Estado:**

```
🟢 Activa              → Verde, animal normal
🟡 En tratamiento      → Amarillo, requiere seguimiento
🔴 Crítico             → Rojo, requiere atención urgente
⚫ Baja (vendido)      → Gris, ya no está en la finca
```

**Badges de Clasificación:**

```
🐄 Vaca lechera
🐂 Toro reproductor
👶 Ternero
🥩 Engorde
🚀 Levante
👑 Alto valor genético
```

### Tabs en Ficha de Animal (Desktop)

```
┌─────────────────────────────────────────────────────────┐
│ ← ARG-001 · Margarita                         ⚙️  📤   │
├─────────────────────────────────────────────────────────┤
│                                                         │
│   [ Resumen ] [ Historial ] [ Genealogía ] [ Fotos ]   │ ← Tabs
│   ─────────                                             │
│                                                         │
│   [Contenido según tab seleccionado]                   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**Tab 1: Resumen** → Vista actual (como en mobile)  
**Tab 2: Historial** → Timeline completo filtrable  
**Tab 3: Genealogía** → Árbol genealógico visual  
**Tab 4: Fotos** → Galería de fotos del animal  

---

## 5. Formularios Simples

### Principios de Formularios en Hatomi

1. **Multi-step para formularios largos**
2. **Auto-save en drafts**
3. **Validación inline en tiempo real**
4. **Valores sugeridos inteligentes**
5. **Campos opcionales colapsados**
6. **Submit con confirmación visual clara**

### Ejemplo: Registrar Vacunación (Mobile)

**Step 1: Seleccionar Animal(es)**

```
┌─────────────────────────────────────────┐
│ ← Registrar Vacunación            1/3   │
├─────────────────────────────────────────┤
│                                         │
│  ¿A quién vacunar?                      │
│                                         │
│  ( ) Animal individual                  │ ← Radio button
│  (•) Grupo de animales                  │ ← Seleccionado
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ Seleccionar animales                │ │
│ └─────────────────────────────────────┘ │
│                                         │
│  Filtro rápido:                         │
│  [ Vaquera Norte ]  [ Terneros ]        │ ← Chips filtrables
│                                         │
│  ☑ Seleccionar todos (12 animales)     │
│                                         │
│  ☑ ARG-001 · Margarita                 │
│  ☑ ARG-002 · -                         │
│  ☑ ARG-003 · Reina                     │
│  ☐ ARG-004 · Toro Negro                │
│  ...                                    │
│                                         │
│                                         │
│          [Continuar con 3 →]            │ ← Fat button
│                                         │
└─────────────────────────────────────────┘
```

**Step 2: Detalles del Evento**

```
┌─────────────────────────────────────────┐
│ ← Registrar Vacunación            2/3   │
├─────────────────────────────────────────┤
│                                         │
│  Vacunando a 3 animales                 │
│                                         │
│  Tipo de vacuna *                       │
│ ┌─────────────────────────────────────┐ │
│ │ Buscar vacuna...              🔍    │ │ ← Autocomplete
│ └─────────────────────────────────────┘ │
│                                         │
│  💡 Sugerencias:                        │
│  • Antiaftosa (pendiente 10 animales)   │
│  • Triple bovina                        │
│  • Brucelosis                           │
│                                         │
│  Fecha y hora *                         │
│ ┌─────────────────────────────────────┐ │
│ │ 11 Mar 2026, 10:30 AM       📅      │ │ ← Date/time picker
│ └─────────────────────────────────────┘ │
│  ✓ Usar fecha y hora actual             │
│                                         │
│  Dosis por animal *                     │
│ ┌─────────────────────────────────────┐ │
│ │ 2                           ml      │ │ ← Number input + unit
│ └─────────────────────────────────────┘ │
│                                         │
│  Vía de aplicación *                    │
│ ┌─────────────────────────────────────┐ │
│ │ Subcutánea                  ▼       │ │ ← Dropdown
│ └─────────────────────────────────────┘ │
│                                         │
│  🎯 Campos opcionales                   │ ← Colapsado
│   Mostrar más →                         │
│                                         │
│                                         │
│          [Continuar →]                  │
│                                         │
└─────────────────────────────────────────┘
```

**Step 3: Confirmación**

```
┌─────────────────────────────────────────┐
│ ← Confirmar Vacunación            3/3   │
├─────────────────────────────────────────┤
│                                         │
│  Revisa antes de confirmar              │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 💉 Vacunación                       │ │
│ ├─────────────────────────────────────┤ │
│ │                                     │ │
│ │ Animales:        3 seleccionados    │ │
│ │                  ARG-001, ARG-002,  │ │
│ │                  ARG-003            │ │
│ │                                     │ │
│ │ Vacuna:          Antiaftosa         │ │
│ │ Dosis:           2 ml/animal        │ │
│ │ Vía:             Subcutánea         │ │
│ │ Fecha:           11 Mar, 10:30 AM   │ │
│ │                                     │ │
│ │ Próxima dosis:   11 Jun 2026        │ │
│ │                  (en 90 días)       │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│  Capturar evidencia (opcional)          │
│ ┌───────┐ ┌───────┐ ┌───────┐          │
│ │       │ │       │ │   +   │          │ ← Fotos
│ │ Foto1 │ │ Foto2 │ │ Agregar│          │
│ └───────┘ └───────┘ └───────┘          │
│                                         │
│  Notas (opcional)                       │
│ ┌─────────────────────────────────────┐ │
│ │ Agregar nota...                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│                                         │
│      [← Editar]    [✓ Confirmar]       │ ← Dual actions
│                                         │
└─────────────────────────────────────────┘
```

**Success State:**

```
┌─────────────────────────────────────────┐
│                                         │
│                                         │
│              ✓                          │
│          ┌───────┐                      │
│          │       │                      │
│          │   ✓   │                      │ ← Animated checkmark
│          │       │                      │
│          └───────┘                      │
│                                         │
│       ¡Vacunación registrada!           │
│                                         │
│    3 animales vacunados exitosamente    │
│                                         │
│                                         │
│  [Ver animales]  [Registrar otra]      │
│                                         │
│                                         │
└─────────────────────────────────────────┘
```

**Auto-redirect en 2 segundos** a la página anterior o dashboard.

---

### Campos Inteligentes

**1. Autocomplete con Sugerencias Contextuales**

```typescript
// Ejemplo: Al registrar vacuna, sugerir productos:
// - Del inventario disponible
// - Que se usan frecuentemente
// - Que están pendientes por calendario
```

**2. Date/Time Pickers Nativos**

```html
<!-- Usar inputs nativos del OS -->
<input type="datetime-local" />
```

Beneficio: UX nativa del dispositivo (iOS/Android).

**3. Number Inputs con Steppers**

```
┌──────────────────────┐
│  Dosis:  [-]  2  [+] │  ml
└──────────────────────┘
```

**4. Toggle en vez de Checkbox para Opciones Binarias**

```
Usar fecha actual     [━━━━━●]  SÍ
```

---

## 6. Acciones Rápidas

### FAB (Floating Action Button) Central

En mobile, el tab central (➕) abre un **modal de acciones rápidas**:

```
┌─────────────────────────────────────────┐
│                   ⓧ                     │ ← Cerrar
├─────────────────────────────────────────┤
│                                         │
│        ¿Qué quieres hacer?              │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │                                     │ │
│ │  💉 Registrar vacunación            │ │
│ │  🐂 Registrar servicio              │ │
│ │  🥛 Registrar producción            │ │
│ │  ⚖️ Registrar pesaje                │ │
│ │  🚚 Mover animales                  │ │
│ │  🐄 Agregar animal nuevo            │ │
│ │  📋 Crear tarea                     │ │
│ │  📷 Escanear arete                  │ │ ← Usa cámara
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│                                         │
│  O busca un animal:                     │
│ ┌─────────────────────────────────────┐ │
│ │ 🔍 ARG-001, nombre...        🔎     │ │
│ └─────────────────────────────────────┘ │
│                                         │
└─────────────────────────────────────────┘
```

**Interacciones:**

- **Tap en acción** → Navega a formulario de registro  
- **Tap en "Escanear arete"** → Abre cámara con overlay para detectar código  
- **Escribir en búsqueda** → Muestra resultados en vivo  
- **Swipe down** → Cierra el modal  

---

### Quick Actions en Lista (Swipe)

**Swipe Right en Animal Card:**

```
┌─────────────────────────────────────────┐
│ 💉   🐂   ⚖️                            │ ← Acciones reveladas
│      ARG-001 · Margarita               →│
│      Hembra · 2 años                    │
└─────────────────────────────────────────┘
```

**Tap en ícono:**
- 💉 → Form de vacunación pre-llenado con ese animal
- 🐂 → Form de servicio
- ⚖️ → Form de pesaje

---

### Acciones Contextuales (Long Press)

**Long press en animal card:**

```
┌─────────────────────────────────────────┐
│ ARG-001 · Margarita                     │
└─────────────────────────────────────────┘
            ↓ Long press
┌─────────────────────────────────────────┐
│  📋 Ver ficha                           │
│  ✏️ Editar información                  │
│  💉 Registrar evento sanitario          │
│  🐂 Registrar evento reproductivo       │
│  🥛 Registrar producción                │
│  🚚 Mover a otra vaquera                │
│  📤 Compartir                           │
│  🗑️ Dar de baja                        │
└─────────────────────────────────────────┘
```

**Haptic feedback** al mostrar menú (vibración sutil).

---

## 7. Captura Masiva

### Caso de Uso: Vacunar 50 Terneros

**Problema:** Registrar individualmente cada vacunación toma demasiado tiempo.

**Solución:** Modo de captura batch.

### Flow de Captura Masiva

**1. Selección del Grupo**

```
┌─────────────────────────────────────────┐
│ ← Vacunación Masiva                     │
├─────────────────────────────────────────┤
│                                         │
│  Selecciona grupo a vacunar             │
│                                         │
│  ( ) Vaquera completa                   │
│  (•) Rebaño específico                  │
│  ( ) Selección manual                   │
│                                         │
│  Rebaño seleccionado:                   │
│ ┌─────────────────────────────────────┐ │
│ │ Terneros Lote 12            ▼       │ │
│ └─────────────────────────────────────┘ │
│                                         │
│  50 animales en este rebaño             │
│                                         │
│          [Continuar →]                  │
│                                         │
└─────────────────────────────────────────┘
```

**2. Detalles del Evento (Igual para Todos)**

```
┌─────────────────────────────────────────┐
│ ← Vacunación Masiva               2/3   │
├─────────────────────────────────────────┤
│                                         │
│  Los mismos detalles se aplicarán       │
│  a los 50 animales seleccionados        │
│                                         │
│  Vacuna: [Antiaftosa]                   │
│  Fecha:  [11 Mar, 10:30 AM]             │
│  Dosis:  [2 ml por animal]              │
│  Vía:    [Subcutánea]                   │
│                                         │
│          [Continuar →]                  │
│                                         │
└─────────────────────────────────────────┘
```

**3. Confirmación Masiva**

```
┌─────────────────────────────────────────┐
│ ← Confirmar Vacunación            3/3   │
├─────────────────────────────────────────┤
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 💉 Vacunación Antiaftosa            │ │
│ ├─────────────────────────────────────┤ │
│ │                                     │ │
│ │ Grupo:     Terneros Lote 12         │ │
│ │ Animales:  50 total                 │ │
│ │ Fecha:     11 Mar, 10:30 AM         │ │
│ │ Dosis:     2 ml c/u (100 ml total)  │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│  💡 Se crearán 50 eventos individuales  │
│     para trazabilidad completa          │
│                                         │
│  Actualizar inventario:                 │
│  ☑ Descontar 100 ml de Antiaftosa      │
│                                         │
│                                         │
│          [✓ Confirmar todo]             │
│                                         │
└─────────────────────────────────────────┘
```

**4. Progress Indicator**

```
┌─────────────────────────────────────────┐
│                                         │
│       Registrando vacunación...         │
│                                         │
│  ████████████████░░░░  32/50            │ ← Progress bar
│                                         │
│  Procesando ARG-145...                  │
│                                         │
└─────────────────────────────────────────┘
```

**5. Success con Resumen**

```
┌─────────────────────────────────────────┐
│                                         │
│              ✓                          │
│                                         │
│     ¡50 animales vacunados!             │
│                                         │
│  • 50 eventos creados                   │
│  • 100 ml descontados del inventario    │
│  • Próxima dosis: 11 Jun 2026           │
│                                         │
│                                         │
│  [Ver eventos]  [Listo]                 │
│                                         │
└─────────────────────────────────────────┘
```

---

### Modo Rápido con Escaneo

**Para captura ultra-rápida:**

```
┌─────────────────────────────────────────┐
│ ← Modo Escaneo: Vacunación              │
├─────────────────────────────────────────┤
│                                         │
│  Configuración global:                  │
│  Vacuna: Antiaftosa                     │
│  Dosis: 2 ml                            │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │                                     │ │
│ │        📷 CÁMARA ACTIVADA           │ │
│ │                                     │ │
│ │   [     Escanea arete QR/código  ]  │ │
│ │                                     │ │
│ │   O ingresa manualmente:            │ │
│ │   ┌───────────────────────────────┐│ │
│ │   │ ARG-                          ││ │
│ │   └───────────────────────────────┘│ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│  Animales escaneados: 12                │
│  ✓ ARG-001  ✓ ARG-002  ✓ ARG-003       │
│  ✓ ARG-004  ✓ ARG-005  ...             │
│                                         │
│          [Finalizar lote]               │
│                                         │
└─────────────────────────────────────────┘
```

**Flow:**
1. Configurar evento una vez
2. Escanear aretes secuencialmente
3. BIP sonoro al registrar cada uno
4. Finalizar cuando termine el lote

---

## 8. Alertas y Tareas

### Pantalla de Alertas (Mobile)

```
┌─────────────────────────────────────────┐
│ ← Alertas y Tareas        [🔍] [⋮]     │
├─────────────────────────────────────────┤
│                                         │
│ [ Alertas (5) ] [ Tareas (8) ]         │ ← Tabs
│   ─────────                             │
│                                         │
│ 🔴 CRÍTICAS (2)                         │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 💉 Vacunación urgente        [×]    │ │ ← Swipe to dismiss
│ ├─────────────────────────────────────┤ │
│ │ 10 animales • Antiaftosa             │ │
│ │ Vence en 2 días                     │ │
│ │                                     │ │
│ │ [Ver animales] [Registrar vacuna]   │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 🐂 Días abiertos altos       [×]    │ │
│ ├─────────────────────────────────────┤ │
│ │ 2 vacas con >100 días abiertos      │ │
│ │ Requieren servicio                  │ │
│ │                                     │ │
│ │ [Ver vacas] [Programar servicio]    │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ 🟠 ATENCIÓN (3)                         │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ 📦 Stock bajo: Ivermectina   [×]    │ │
│ ├─────────────────────────────────────┤ │
│ │ Quedan 50 ml (mín: 100 ml)          │ │
│ │                                     │ │
│ │ [Ver inventario] [Reabastecer]      │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ...más alertas...                       │
│                                         │
└─────────────────────────────────────────┘
```

**Características:**

✓ **Agrupadas por severidad** (crítica, atención, info)  
✓ **Actionable** (botones para resolver la alerta)  
✓ **Dismissable** (swipe o tap en [×])  
✓ **Badge count** en tab navigation  
✓ **Push notifications** para alertas críticas  

---

### Pantalla de Tareas (Mobile)

```
┌─────────────────────────────────────────┐
│ ← Tareas                  [+] [⋮]       │
├─────────────────────────────────────────┤
│                                         │
│ [ Pendientes (5) ] [ Hoy (3) ] [ Todas ]│ ← Filtros
│                                         │
│ HOY • Viernes 11 Mar                    │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ ☐ Vacunar lote 12               🔴  │ │ ← Checkbox + prioridad
│ ├─────────────────────────────────────┤ │
│ │ 10:00 AM • Vaquera Norte            │ │
│ │ Asignado a: Juan Pérez              │ │
│ │                                     │ │
│ │ 💉 50 terneros pendientes           │ │
│ │                                     │ │
│ │         [Marcar como hecha]         │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ ☐ Pesar novillas                🟡  │ │
│ ├─────────────────────────────────────┤ │
│ │ 3:00 PM • Potrero Sur               │ │
│ │ Asignado a: Carlos Ruiz             │ │
│ │                                     │ │
│ │ ⚖️ 8 animales                       │ │
│ │                                     │ │
│ │         [Marcar como hecha]         │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ MAÑANA • Sábado 12 Mar                  │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ ☐ Revisión mastitis             🟢  │ │
│ ├─────────────────────────────────────┤ │
│ │ 6:00 AM • Sala de ordeño            │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ...más tareas...                        │
│                                         │
│                  [+]                    │ ← FAB para crear tarea
└─────────────────────────────────────────┘
```

**Interacciones:**

- **Tap en checkbox** → Marcar como completada (con animación)
- **Swipe right** → Completar task
- **Swipe left** → Posponer/Cancelar
- **Tap en tarea** → Ver detalles + registrar evidencia
- **Long press** → Reasignar, editar, eliminar

---

### Widget de Tareas en Dashboard

```
┌─────────────────────────────────────────┐
│ 📋 TAREAS HOY (3 pendientes)            │
├─────────────────────────────────────────┤
│                                         │
│ ☐ Vacunar lote 12           10:00 AM   │
│ ☐ Pesar novillas             3:00 PM   │
│ ☑ Ordeño (completado)        6:00 AM   │
│                                         │
│              Ver todas →                │
│                                         │
└─────────────────────────────────────────┘
```

---

## 9. Patrones UX para Usuarios Poco Técnicos

### 1. Onboarding Guiado (Primera Vez)

**Step 1: Welcome**

```
┌─────────────────────────────────────────┐
│                                         │
│             🐄 Hatomi                   │
│                                         │
│    Bienvenido a tu plataforma           │
│    ganadera moderna                     │
│                                         │
│  Gestiona tu finca desde el móvil       │
│                                         │
│                                         │
│          [Comenzar →]                   │
│                                         │
└─────────────────────────────────────────┘
```

**Step 2: Crear Primera Finca**

```
┌─────────────────────────────────────────┐
│ Paso 1 de 3: Tu primera finca           │
├─────────────────────────────────────────┤
│                                         │
│  ¿Cómo se llama tu finca?               │
│ ┌─────────────────────────────────────┐ │
│ │ Finca Norte                         │ │
│ └─────────────────────────────────────┘ │
│                                         │
│  ¿Dónde está ubicada?                   │
│ ┌─────────────────────────────────────┐ │
│ │ Villavicencio, Meta             📍  │ │
│ └─────────────────────────────────────┘ │
│                                         │
│  ¿Cuántas hectáreas tiene? (opcional)   │
│ ┌─────────────────────────────────────┐ │
│ │ 150                        hectáreas│ │
│ └─────────────────────────────────────┘ │
│                                         │
│                                         │
│      [Omitir]       [Continuar →]      │
│                                         │
└─────────────────────────────────────────┘
```

**Step 3: Agregar Primer Animal**

```
┌─────────────────────────────────────────┐
│ Paso 2 de 3: Tu primer animal           │
├─────────────────────────────────────────┤
│                                         │
│  Empecemos registrando un animal        │
│                                         │
│  Identificador (arete, collar, etc.) *  │
│ ┌─────────────────────────────────────┐ │
│ │ ARG-001                    📷 Scan  │ │
│ └─────────────────────────────────────┘ │
│                                         │
│  Sexo *                                 │
│  ( ) Macho    (•) Hembra                │
│                                         │
│  Fecha de nacimiento *                  │
│ ┌─────────────────────────────────────┐ │
│ │ 15 Enero 2024              📅       │ │
│ └─────────────────────────────────────┘ │
│                                         │
│  💡 Puedes agregar más detalles después │
│                                         │
│      [Omitir]       [Continuar →]      │
│                                         │
└─────────────────────────────────────────┘
```

**Step 4: Explorar**

```
┌─────────────────────────────────────────┐
│ ¡Todo listo! 🎉                         │
├─────────────────────────────────────────┤
│                                         │
│  Ya puedes empezar a usar Hatomi        │
│                                         │
│  Algunas cosas que puedes hacer:        │
│                                         │
│  • Ver tu animal registrado             │
│  • Registrar vacunación o evento        │
│  • Agregar más animales                 │
│  • Explorar el dashboard                │
│                                         │
│  ¿Necesitas ayuda?                      │
│  Tenemos tutoriales en video            │
│                                         │
│                                         │
│      [Ver tutoriales]  [Ir a inicio]   │
│                                         │
└─────────────────────────────────────────┘
```

---

### 2. Empty States Informativos

**Dashboard sin Alertas:**

```
┌─────────────────────────────────────────┐
│ 🚨 ALERTAS                              │
├─────────────────────────────────────────┤
│                                         │
│            🎉                           │
│                                         │
│     ¡Todo bajo control!                 │
│     No hay alertas pendientes           │
│                                         │
└─────────────────────────────────────────┘
```

**Lista de Animales Vacía:**

```
┌─────────────────────────────────────────┐
│ 🐄 Animales                             │
├─────────────────────────────────────────┤
│                                         │
│            🐄                           │
│                                         │
│     Aún no hay animales                 │
│     registrados                         │
│                                         │
│  Agrega tu primer animal para           │
│  comenzar a gestionar tu finca          │
│                                         │
│                                         │
│        [Agregar animal]                 │
│                                         │
└─────────────────────────────────────────┘
```

---

### 3. Tooltips Contextuales

**Primera vez que ve un término técnico:**

```
┌─────────────────────────────────────────┐
│                                         │
│  Días abiertos [?]     45 días          │
│            ↓                            │
│      ┌─────────────────────────────┐    │
│      │ ℹ️ Días Abiertos            │    │
│      │                             │    │
│      │ Días desde el último parto  │    │
│      │ hasta quedar preñada de     │    │
│      │ nuevo.                      │    │
│      │                             │    │
│      │ Ideal: < 90 días            │    │
│      │                             │    │
│      │      [Entendido]            │    │
│      └─────────────────────────────┘    │
│                                         │
└─────────────────────────────────────────┘
```

**Tooltips automáticos en primera interacción**, luego no se muestran más.

---

### 4. Validaciones Amigables

**❌ Malo:**
```
Error: Field 'birthDate' must be in ISO 8601 format
```

**✅ Bueno:**
```
┌─────────────────────────────────────────┐
│                                         │
│  ⚠️ Fecha inválida                      │
│                                         │
│  La fecha de nacimiento no puede ser    │
│  futura. Por favor elige una fecha      │
│  anterior a hoy.                        │
│                                         │
│          [Corregir]                     │
│                                         │
└─────────────────────────────────────────┘
```

---

### 5. Confirmaciones Claras

**Antes de eliminar algo crítico:**

```
┌─────────────────────────────────────────┐
│                                         │
│  ⚠️ ¿Eliminar este animal?              │
│                                         │
│  ARG-001 · Margarita                    │
│  Hembra · 2 años                        │
│                                         │
│  Esta acción no se puede deshacer.      │
│  El animal y todo su historial se       │
│  eliminarán permanentemente.            │
│                                         │
│  💡 Mejor opción: Dar de baja el        │
│     animal (venta o muerte) para        │
│     mantener el historial.              │
│                                         │
│                                         │
│    [Cancelar]  [Dar de baja]  [Eliminar]│
│                                         │
└─────────────────────────────────────────┘
```

---

### 6. Búsqueda Tolerante a Errores

```typescript
// Búsqueda fuzzy que permite:
"arg 001"    → encuentra "ARG-001"
"margarita"  → encuentra animal con nombre "Margarita"
"arg001"     → encuentra "ARG-001"
"ARGO01"     → sugiere "¿Quisiste decir ARG-001?"
```

---

### 7. Modo Offline (Fase 2)

**Sin conexión:**

```
┌─────────────────────────────────────────┐
│ 🏠 Inicio              📡 Sin conexión  │
├─────────────────────────────────────────┤
│                                         │
│  ⚠️ Sin conexión a internet             │
│                                         │
│  Puedes seguir registrando eventos.     │
│  Tus datos se sincronizarán cuando      │
│  recuperes la conexión.                 │
│                                         │
│  [ 3 eventos pendientes de sincronizar ]│
│                                         │
└─────────────────────────────────────────┘
```

**Reconectado:**

```
┌─────────────────────────────────────────┐
│                                         │
│            ✓                            │
│                                         │
│    Conexión recuperada                  │
│    Sincronizando datos...               │
│                                         │
│    ████████████░░░░  3/4                │
│                                         │
└─────────────────────────────────────────┘
```

---

## 10. Cómo Mantener Apariencia Premium

### Sistema de Diseño

#### Tipografía

**Font Stack:**
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
```

**Escala Tipográfica:**
```
Display:    32px / 2rem    (Hero titles)
Heading 1:  28px / 1.75rem (Page titles)
Heading 2:  24px / 1.5rem  (Section titles)
Heading 3:  20px / 1.25rem (Card titles)
Body:       16px / 1rem    (Default, NUNCA menos)
Small:      14px / 0.875rem (Captions, labels)
Tiny:       12px / 0.75rem (Timestamps, solo lectura)
```

**Peso:**
```
Regular: 400 (body text)
Medium:  500 (labels, buttons)
Semibold: 600 (headings)
Bold:    700 (emphasis, números grandes)
```

---

#### Paleta de Colores

**Inspirada en apps premium 2026:**

```css
/* Primary (Verde Ganadero Moderno) */
--primary-50:  #f0fdf4
--primary-100: #dcfce7
--primary-500: #10b981  /* Main brand */
--primary-600: #059669
--primary-700: #047857
--primary-900: #064e3b

/* Neutrals (Grises cálidos) */
--gray-50:  #fafaf9
--gray-100: #f5f5f4
--gray-200: #e7e5e4
--gray-300: #d6d3d1
--gray-400: #a8a29e
--gray-500: #78716c
--gray-600: #57534e
--gray-700: #44403c
--gray-800: #292524
--gray-900: #1c1917

/* Status Colors */
--success: #10b981  /* Verde */
--warning: #f59e0b  /* Ámbar */
--error:   #ef4444  /* Rojo */
--info:    #3b82f6  /* Azul */
```

**Uso:**
- **Botones primarios:** `primary-600` con hover a `primary-700`
- **Texto principal:** `gray-900` en light mode, `gray-100` en dark mode
- **Texto secundario:** `gray-600` / `gray-400`
- **Bordes sutiles:** `gray-200` / `gray-800`
- **Backgrounds:** `white` y `gray-50` alternados

---

#### Espaciado

**Sistema de 4px:**

```css
--space-1:  4px
--space-2:  8px
--space-3:  12px
--space-4:  16px  /* Base unit */
--space-5:  20px
--space-6:  24px
--space-8:  32px
--space-10: 40px
--space-12: 48px
--space-16: 64px
--space-20: 80px
```

**Aplicación:**

```jsx
// Card padding: generous
<Card className="p-6">  {/* 24px padding */}

// Spacing between sections
<div className="space-y-8">  {/* 32px vertical gap */}

// Button height: comfortable for thumb
<Button className="h-12">  {/* 48px height */}
```

---

#### Bordes y Sombras

**Border Radius:**
```css
--radius-sm:  4px   (inputs)
--radius-md:  8px   (buttons)
--radius-lg:  12px  (cards)
--radius-xl:  16px  (modals)
--radius-2xl: 24px  (hero cards)
--radius-full: 9999px (pills, avatars)
```

**Shadows (sutiles):**
```css
--shadow-sm:  0 1px 2px rgba(0,0,0,0.05)
--shadow:     0 1px 3px rgba(0,0,0,0.1)
--shadow-md:  0 4px 6px rgba(0,0,0,0.1)
--shadow-lg:  0 10px 15px rgba(0,0,0,0.1)
--shadow-xl:  0 20px 25px rgba(0,0,0,0.1)
```

**Nunca sombras fuertes** (evitar el look "material design 2014").

---

#### Iconografía

**Librería:** [Lucide Icons](https://lucide.dev/) o [Heroicons](https://heroicons.com/)

**Tamaños:**
```
16px: Inline con texto small
20px: Inline con texto normal
24px: Botones, cards
32px: Hero icons
48px: Empty states
```

**Estilo:**
- Outline (default)
- Solid para estados activos
- Stroke width: 2px (consistente)

---

### Componentes Premium

#### Botones

**Primary Button:**
```jsx
<button className="
  bg-primary-600 hover:bg-primary-700
  text-white font-medium
  px-6 py-3
  rounded-lg
  shadow-sm hover:shadow
  transition-all duration-150
  active:scale-95
">
  Confirmar
</button>
```

**Secondary Button:**
```jsx
<button className="
  bg-gray-100 hover:bg-gray-200
  text-gray-900 font-medium
  px-6 py-3
  rounded-lg
  transition-all duration-150
">
  Cancelar
</button>
```

**Ghost Button:**
```jsx
<button className="
  text-gray-700 hover:bg-gray-100
  font-medium
  px-4 py-2
  rounded-lg
  transition-all duration-150
">
  Ver más
</button>
```

---

#### Cards

**Standard Card:**
```jsx
<div className="
  bg-white
  border border-gray-200
  rounded-lg
  p-6
  shadow-sm hover:shadow-md
  transition-shadow duration-150
">
  {/* Card content */}
</div>
```

**Highlighted Card (Alert):**
```jsx
<div className="
  bg-red-50
  border border-red-200
  rounded-lg
  p-6
">
  {/* Alert content */}
</div>
```

---

#### Inputs

**Text Input:**
```jsx
<input className="
  w-full
  px-4 py-3
  border border-gray-300
  rounded-lg
  focus:outline-none
  focus:ring-2 focus:ring-primary-500
  focus:border-transparent
  transition-all duration-150
  text-base
" />
```

**Input con error:**
```jsx
<input className="
  ...
  border-red-500
  focus:ring-red-500
" />
<p className="text-red-600 text-sm mt-1">
  Este campo es requerido
</p>
```

---

### Animaciones y Micro-interactions

**Principios:**
- **Duración:** 150-300ms (rápido, no lento)
- **Easing:** `ease-out` (natural)
- **Propósito:** Feedback, no decoración

**Ejemplos:**

**1. Button Press:**
```css
.button:active {
  transform: scale(0.95);
  transition: transform 100ms ease-out;
}
```

**2. Card Hover:**
```css
.card {
  transition: box-shadow 150ms ease-out;
}
.card:hover {
  box-shadow: 0 10px 15px rgba(0,0,0,0.1);
}
```

**3. Loading Spinner:**
```jsx
<svg className="animate-spin h-5 w-5 text-primary-600">
  <circle ... />
</svg>
```

**4. Success Checkmark:**
```jsx
// Animación de check al completar tarea
<motion.svg
  initial={{ scale: 0 }}
  animate={{ scale: 1 }}
  transition={{ type: "spring", stiffness: 500 }}
>
  <path d="M5 13l4 4L19 7" />
</motion.svg>
```

**5. Toast Notification:**
```jsx
<Toaster
  position="top-center"
  toastOptions={{
    duration: 3000,
    style: {
      background: '#fff',
      color: '#1c1917',
      padding: '16px',
      borderRadius: '12px',
      boxShadow: '0 10px 15px rgba(0,0,0,0.1)'
    }
  }}
/>
```

---

### Dark Mode (Opcional - Fase 2)

**Toggle en Settings:**

```jsx
<div className="flex items-center justify-between">
  <div>
    <h3>Tema oscuro</h3>
    <p className="text-sm text-gray-600">
      Reduce la fatiga visual en ambientes oscuros
    </p>
  </div>
  <Toggle enabled={darkMode} onChange={setDarkMode} />
</div>
```

**Implementación:**
```css
/* Usar CSS variables que cambian según tema */
:root {
  --bg-primary: #ffffff;
  --text-primary: #1c1917;
}

[data-theme="dark"] {
  --bg-primary: #1c1917;
  --text-primary: #fafaf9;
}
```

---

### Performance Visual

**1. Skeleton Loaders:**

En vez de spinners, usar skeletons que replican la estructura:

```jsx
<div className="animate-pulse space-y-4">
  <div className="h-12 bg-gray-200 rounded-lg" />
  <div className="h-32 bg-gray-200 rounded-lg" />
  <div className="h-24 bg-gray-200 rounded-lg" />
</div>
```

**2. Optimistic Updates:**

Actualizar UI inmediatamente, sincronizar después:

```typescript
// User marca tarea como completada
setTask({ ...task, completed: true }) // UI actualizada YA

// Luego sync con backend
await completeTask(task.id)
```

**3. Image Loading:**

```jsx
<Image
  src={animal.photoUrl}
  alt={animal.identifier}
  placeholder="blur"
  blurDataURL="data:image/..." // Thumbnail base64 tiny
  loading="lazy"
/>
```

---

## Resumen de Decisiones de Diseño

| Aspecto | Decisión | Por qué |
|---------|----------|---------|
| **Navegación Mobile** | Bottom tabs (5) | Ergonomía del pulgar, acceso rápido |
| **Navegación Desktop** | Sidebar left | Estándar en apps modernas |
| **Formularios** | Multi-step con progress | Reduce abrumamiento, mejor tasa de completitud |
| **Acciones rápidas** | FAB central + swipe actions | Máxima velocidad para tareas frecuentes |
| **Captura masiva** | Batch mode con scan | Eficiencia en operaciones de campo |
| **Alertas** | Categorización por severidad + actionable | Priorización clara, usuario sabe qué hacer |
| **Tareas** | Vista de lista con due dates | Familiar, simple, efectivo |
| **Tipografía** | Inter 16px mínimo | Legibilidad en exteriores, diversidad de edades |
| **Colores** | Verde ganadero + neutrales cálidos | Premium sin ser clínico |
| **Espaciado** | Generoso (24px padding en cards) | Sensación de calidad, no apretado |
| **Animaciones** | Sutiles, 150-300ms | Feedback sin ser distractoras |
| **Dark Mode** | Opcional (Fase 2) | Nice-to-have, no esencial para MVP |

---

## Próximos Pasos

Con este diseño UX, los siguientes pasos son:

1. **Crear prototipo interactivo en Figma** (alta fidelidad)
2. **Implementar Design System en código** (Tailwind + shadcn/ui)
3. **Construir componentes base** (Button, Card, Input, etc.)
4. **Implementar pantallas principales** (Dashboard, Animals, Animal Detail)
5. **Testing de usabilidad** con usuarios reales en el campo

---

**¿Qué quieres hacer a continuación?**
1. Crear el prototipo en Figma (wireframes detallados)
2. Implementar el Design System en código
3. Setup del proyecto Next.js + configuración inicial
4. Definir componentes de UI a crear primero
5. Algo más específico?
