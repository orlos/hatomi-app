# Módulo de Leche - Análisis de Implementación

**Fecha**: Marzo 12, 2026  
**Versión**: 1.0  
**Plataforma**: Hatomi App - Sistema de Gestión Ganadera

---

## 1. Objetivo del Módulo

### Objetivo Principal
Gestionar de forma integral la producción lechera de cada animal, permitiendo el registro diario de ordeños, análisis de rendimiento, detección temprana de problemas de salud y optimización de la productividad del hato lechero.

### Objetivos Específicos

1. **Registro Simplificado**: Capturar producción de leche en 3 toques (animal → cantidad → guardar)
2. **Análisis en Tiempo Real**: Mostrar tendencias, promedios y alertas automáticas
3. **Detección de Anomalías**: Identificar caídas de producción que indiquen mastitis, enfermedad o problemas nutricionales
4. **Optimización Económica**: Calcular ingresos, costos por litro, rentabilidad por animal
5. **Trazabilidad**: Historial completo de producción para auditorías y certificaciones

### Indicadores de Éxito

- ✅ Registro de ordeño en < 10 segundos por animal
- ✅ Reducir subregistro de producción de 40% a < 5%
- ✅ Detectar caídas de producción en < 24 horas
- ✅ Aumentar producción promedio del hato en 15% (mejor gestión)
- ✅ Reducir casos de mastitis crónica en 30% (detección temprana)

---

## 2. Problema que Resuelve

### Problemática Actual

#### En Fincas Pequeñas/Medianas (5-50 vacas)
- **Registro manual en cuadernos**: Se pierden datos, difícil de consultar histórico
- **Cálculos mentales**: Difícil saber si una vaca está produciendo bien o mal
- **Detección tardía**: Mastitis o enfermedades se detectan cuando ya hay pérdida significativa
- **Sin proyecciones**: No saben cuánto leche van a producir el mes siguiente
- **Decisiones empíricas**: No hay datos para decidir qué vacas desechar o mejorar

#### En Fincas Grandes (50+ vacas)
- **Sistemas costosos**: Software ERP ganadero cuesta $200-500/mes
- **Interfaces complejas**: Requieren capacitación, los ordeñadores no las usan
- **Datos fragmentados**: Producción en un sistema, salud en otro, reproducción en otro
- **Sin alertas inteligentes**: Tienen datos pero no actúan a tiempo

### Impacto Económico del Problema

**Ejemplo: Finca con 20 vacas en ordeño**
- Producción promedio mal gestionada: 10 litros/vaca/día = 200 L/día
- Precio leche: $0.40/litro
- Ingresos mensuales: 200 L × 30 días × $0.40 = **$2,400/mes**

**Con gestión optimizada:**
- Producción con mejor manejo: 12 litros/vaca/día = 240 L/día (+20%)
- Detección temprana de problemas: -5% pérdidas (antes -15%)
- Nuevos ingresos: 240 L × 30 días × $0.40 = **$2,880/mes**
- **Ganancia adicional: $480/mes = $5,760/año**

### Costos de No Resolver

1. **Pérdida de producción**: 10-20% por mal manejo
2. **Mastitis crónica**: $50-100 por vaca tratada + pérdida de leche
3. **Decisiones incorrectas**: Mantener vacas improductivas (costo oportunidad)
4. **Multas por trazabilidad**: Algunos compradores exigen registros digitales
5. **Estrés del operador**: Frustración por no tener claridad

---

## 3. Alcance MVP (Mínimo Producto Viable)

### Features Incluidas en MVP ✅

#### 3.1 Registro de Ordeños
- ✅ Registro rápido: Animal + Litros + Hora
- ✅ Soporte para 2-3 ordeños diarios (mañana, tarde, noche)
- ✅ Registro masivo: Capturar varios animales en secuencia sin salir de la pantalla
- ✅ Corrección de errores: Editar/eliminar registro del mismo día

#### 3.2 Dashboard de Producción
- ✅ Total producción del día/semana/mes
- ✅ Promedio por animal
- ✅ Top 5 mejores productoras
- ✅ Alertas automáticas (caídas de producción > 20%)
- ✅ Gráfica de tendencia (últimos 30 días)

#### 3.3 Perfil de Animal Lechero
- ✅ Historial de producción (últimos 3 meses visible)
- ✅ Promedio de lactancia actual
- ✅ Días en lactancia
- ✅ Pico de producción
- ✅ Proyección de secado (280 días post-parto)

#### 3.4 Análisis y Reportes
- ✅ Producción total por período
- ✅ Ingresos proyectados (precio por litro configurable)
- ✅ Ranking de animales
- ✅ Detección de anomalías (caídas > 20% en 3 días consecutivos)

### Features Excluidas del MVP ❌ (Fase 2)

- ❌ Análisis de calidad de leche (grasa, proteína, células somáticas)
- ❌ Integración con equipos de ordeño automático
- ❌ Predicción con IA de producción futura
- ❌ Comparación con benchmarks regionales
- ❌ Gestión de entrega a compradores/plantas
- ❌ Control de inventario de tanques de enfriamiento
- ❌ Análisis de rentabilidad por animal (costos de alimentación)

---

## 4. Entidades Involucradas

### 4.1 MilkRecord (Registro de Ordeño)

**Propósito**: Registro individual de cada ordeño

```typescript
interface MilkRecord {
  id: string                    // UUID del registro
  companyId: string             // Empresa
  
  // Animal
  animalId: string              // Animal que produjo
  
  // Ordeño
  milkingSession: 'morning' | 'afternoon' | 'night'  // Sesión
  eventDate: string             // Fecha (YYYY-MM-DD)
  eventTime: string             // Hora (HH:mm)
  
  // Producción
  liters: number                // Litros producidos
  
  // Calidad (opcional en MVP)
  quality?: 'good' | 'regular' | 'poor'  // Calidad visual
  abnormalities?: string[]      // Flags: watery, bloody, clots, mastitis_suspected
  
  // Metadata
  recordedBy: string            // Usuario que registró
  recordedAt: string            // Timestamp de registro
  notes?: string                // Observaciones
  createdAt: string
  updatedAt: string
}
```

### 4.2 LactationCycle (Ciclo de Lactancia)

**Propósito**: Agregación de datos de un ciclo completo de lactancia (desde parto hasta secado)

```typescript
interface LactationCycle {
  id: string
  companyId: string
  animalId: string
  
  // Período
  startDate: string             // Fecha de parto
  endDate?: string              // Fecha de secado (null si está activa)
  status: 'active' | 'completed'
  
  // Estadísticas
  totalProduction: number       // Total litros producidos en el ciclo
  averageDaily: number          // Promedio diario
  peakProduction: number        // Pico de producción (max litros/día)
  peakDay: number               // Día en que alcanzó el pico
  daysInMilk: number           // Días en lactancia (DIM)
  
  // Proyecciones
  expectedDryDate: string       // Fecha esperada de secado (280 días post-parto)
  projectedTotal: number        // Proyección total del ciclo
  
  // Calidad
  averageQuality?: number       // Score promedio de calidad
  mastitis: boolean            // Tuvo mastitis en este ciclo
  mastitisDate?: string        // Fecha de diagnóstico de mastitis
  
  createdAt: string
  updatedAt: string
}
```

### 4.3 DailyProduction (Producción Diaria Agregada)

**Propósito**: Resumen diario por animal para análisis rápido

```typescript
interface DailyProduction {
  id: string
  companyId: string
  animalId: string
  
  date: string                  // YYYY-MM-DD
  
  // Producción
  morningLiters: number
  afternoonLiters: number
  nightLiters?: number
  totalLiters: number           // Suma de todas las sesiones
  
  // Sesiones registradas
  sessionsCount: number         // 1, 2 o 3
  
  // Flags
  hasAbnormalities: boolean
  qualityIssue: boolean
  
  createdAt: string
  updatedAt: string
}
```

### 4.4 MilkingAnimal (Extensión de Animal)

**Propósito**: Datos específicos de animales en producción lechera

```typescript
interface MilkingAnimal {
  animalId: string
  
  // Estado de lactancia
  lactationStatus: 'dry' | 'lactating' | 'fresh' // Seca, Lactando, Recién parida
  currentLactationId?: string   // ID del ciclo actual
  lactationNumber: number       // Número de lactancia (1, 2, 3...)
  
  // Producción actual
  daysInMilk: number           // Días desde el parto
  currentDailyAverage: number  // Promedio últimos 7 días
  last30DaysAverage: number    // Promedio últimos 30 días
  
  // Histórico
  lifetimeProduction: number   // Total litros producidos en toda su vida
  lifetimeLactations: number   // Total de lactancias completadas
  
  // Alertas
  productionAlert: boolean     // Alerta por caída de producción
  healthConcern: boolean       // Preocupación por salud (mastitis sospechada)
  
  // Proyecciones
  expectedDryDate?: string     // Fecha esperada de secado
  daysUntilDry?: number        // Días restantes hasta secar
}
```

### 4.5 ProductionGoal (Meta de Producción)

**Propósito**: Metas configurables para alertas y benchmarking

```typescript
interface ProductionGoal {
  id: string
  companyId: string
  
  // Meta general del hato
  dailyTargetTotal: number      // Litros totales objetivo/día
  
  // Meta por animal
  targetPerAnimal: number       // Litros objetivo/animal/día
  
  // Umbrales de alerta
  dropThreshold: number         // % caída para alertar (default: 20%)
  minAcceptable: number         // Mínimo aceptable (litros/día)
  
  // Económico
  pricePerLiter: number         // Precio de venta por litro
  currency: string              // Moneda
  
  createdAt: string
  updatedAt: string
}
```

---

## 5. Estados y Reglas de Negocio

### 5.1 Estados de Lactancia

```
DRY (Seca)
  ↓ [Parto]
FRESH (Recién parida - primeros 7 días)
  ↓
LACTATING (Lactando - día 8 a 280)
  ↓ [Secado natural o manual]
DRY (Seca - preparación para siguiente parto)
```

### 5.2 Reglas de Negocio (RN)

#### RN-01: Registro de Ordeño
- Un animal solo puede tener 1 registro por sesión (morning/afternoon/night) por día
- Si se registra duplicado en misma sesión, se actualiza el existente
- Litros deben estar entre 0.1 y 50 litros (validación de errores)

#### RN-02: Cálculo de Días en Lactancia (DIM)
```
DIM = Días transcurridos desde el último parto
DIM = Hoy - Fecha de último parto
```

#### RN-03: Detección de Caída de Producción (Alerta Automática)
```
Alerta SI:
  Producción de hoy < (Promedio últimos 7 días × 0.8)

Ejemplo:
  Promedio 7 días: 15 litros/día
  Hoy: 11 litros
  11 < (15 × 0.8 = 12) → ALERTA
```

#### RN-04: Fecha de Secado Esperada
```
Fecha Secado = Fecha de Parto + 280 días

Alertar cuando:
  - Faltan 30 días para secar (planificar reducción de ordeños)
  - Faltan 7 días para secar (iniciar protocolo de secado)
```

#### RN-05: Cálculo de Promedio Diario
```
Promedio = Suma(litros últimos N días) / N días con registro

Importante: Solo contar días donde hubo registro
(No contar días sin registro como 0, solo omitir)
```

#### RN-06: Validación de Sesión de Ordeño
```
Regla: Una sesión no puede registrarse en el futuro
Regla: No se puede registrar una sesión de más de 7 días atrás (evitar data histórica incorrecta)
```

#### RN-07: Identificación de Mastitis Sospechada
```
Sospechar mastitis SI:
  - Calidad = 'poor'
  - Abnormalities incluye 'watery', 'bloody' o 'clots'
  - Caída de producción > 30% en 2 días consecutivos

Acción: Marcar animal para revisión veterinaria
```

#### RN-08: Proyección de Producción del Ciclo
```
Lactancia típica: 305 días (10 meses)
Curva de lactancia estándar:
  - Pico en día 60-80
  - Declive gradual hasta el día 280
  - Secado en día 280-305

Proyección total = Suma actual + (Promedio actual × Días restantes × Factor declive)
Factor declive = 0.85 (asume 15% reducción en segunda mitad)
```

### 5.3 Reglas de UX

#### RUX-01: Registro Ultra-Rápido
- Pantalla de registro debe auto-seleccionar sesión basada en hora del día:
  - 04:00-11:00 → morning
  - 11:00-17:00 → afternoon
  - 17:00-04:00 → night
- Al guardar, auto-limpiar input de litros y saltar al siguiente animal
- Mostrar confirmación visual (checkmark verde) por 0.5 segundos

#### RUX-02: Feedback Visual Instantáneo
- Color verde: Producción normal/buena (≥ promedio)
- Color amarillo: Bajo promedio (-10% a -20%)
- Color rojo: Alerta crítica (-20% o más)
- Iconos: Gota de leche con color correspondiente

#### RUX-03: Navegación Minimalista
- Máximo 2 tabs en pantalla principal: "Hoy" y "Historial"
- Botón flotante (+) para registro rápido
- Swipe horizontal para cambiar de animal en detalle

---

## 6. Diseño UX Mobile-First

### 6.1 Flujo Principal: Registro de Ordeño

```
┌─────────────────────────────┐
│  🥛 Ordeño de Hoy           │
│  Mañana | 127 litros         │  ← Auto-selecciona sesión
├─────────────────────────────┤
│  🔍 [Buscar animal...]      │  ← Input con autocomplete
│                             │
│  ┌───────────────────────┐ │
│  │ 🐄 #1024 - Manuela    │ │  ← Card de animal
│  │ Ayer: 14.5L  Prom: 15L│ │
│  │                       │ │
│  │ [____18____] litros   │ │  ← Input numérico grande
│  │      ▲ ▼             │ │  ← Botones +/- para ajuste fino
│  │                       │ │
│  │ [✓ Guardar]           │ │  ← Botón verde grande
│  └───────────────────────┘ │
│                             │
│  ✓ #1018 - Luciana  16L    │  ← Registros de hoy (confirmados)
│  ✓ #1032 - Valentina 12L   │
│  ✓ #1045 - Rosa     19L    │
│                             │
│  [+ Registrar Otro]         │  ← Botón secundario
└─────────────────────────────┘
```

### 6.2 Dashboard Principal

```
┌─────────────────────────────┐
│  📊 Producción Lechera      │
├─────────────────────────────┤
│  Hoy │ Semana │ Mes │ Año   │  ← Tabs para período
├─────────────────────────────┤
│                             │
│  📈 127 litros              │  ← Número grande y visible
│     Producción Total        │
│                             │
│  🐄 18 vacas ordeñadas      │
│     📦 21 vacas totales     │
│                             │
│  💧 7.05 L/vaca promedio    │
│                             │
│  ⚠️ 2 alertas activas       │  ← Color rojo si hay alertas
├─────────────────────────────┤
│  🏆 Top Productoras         │
│                             │
│  1. 🥇 Manuela      18L     │
│  2. 🥈 Rosa         19L     │
│  3. 🥉 Valentina    16L     │
├─────────────────────────────┤
│  📉 Gráfica de Tendencia    │
│  [Gráfica de línea simple]  │
│  Últimos 30 días            │
├─────────────────────────────┤
│  [🔔 Ver Alertas]           │
│  [+ Registrar Ordeño]       │
└─────────────────────────────┘
```

### 6.3 Detalle de Animal

```
┌─────────────────────────────┐
│  ← 🐄 #1024 - Manuela       │
├─────────────────────────────┤
│  Estado: 🟢 Lactando         │
│                             │
│  ┌─────────────────────┐   │
│  │  Lactancia Actual   │   │
│  │  📅 145 días        │   │
│  │  💧 15.2 L/día prom │   │
│  │  📈 2,208 L total   │   │
│  │  🔝 21L pico (día 67)│  │
│  └─────────────────────┘   │
│                             │
│  ┌─────────────────────┐   │
│  │  Próxima Acción     │   │
│  │  🚫 Secar en 135 días│  │
│  │  📅 Ago 25, 2026     │   │
│  └─────────────────────┘   │
│                             │
│  📊 Últimos 7 días          │
│  [Mini gráfica]             │
│                             │
│  🗓️ Historial              │
│  Hoy (Mar 12)      18L     │
│  Ayer (Mar 11)     14L ⚠️  │  ← Flag si hay caída
│  Mar 10            16L     │
│  Mar 9             15L     │
│  ...más                    │
│                             │
│  [📋 Ver Historial Completo]│
│  [+ Registrar Ordeño]       │
└─────────────────────────────┘
```

### 6.4 Pantalla de Alertas

```
┌─────────────────────────────┐
│  🔔 Alertas Activas (2)     │
├─────────────────────────────┤
│  ⚠️ Caída de Producción     │
│                             │
│  🐄 #1018 - Luciana         │
│  📉 12L (hoy) vs 15L (prom) │
│  Caída: -20%                │
│  [Ver Detalles] [✓ Revisado]│
│                             │
├─────────────────────────────┤
│  🩺 Mastitis Sospechada     │
│                             │
│  🐄 #1032 - Valentina       │
│  🚩 Leche con grumos        │
│  Registrado: Hace 2 horas   │
│  [Ver Animal] [🏥 Tratar]   │
└─────────────────────────────┘
```

---

## 7. Estructura Visual Premium

### 7.1 Paleta de Colores Específica

```css
/* Colores Primarios - Tema Leche */
--milk-primary: #4F46E5      /* Índigo moderno - acciones principales */
--milk-secondary: #10B981    /* Verde - éxito, buena producción */
--milk-accent: #F59E0B       /* Ámbar - advertencias */
--milk-danger: #EF4444       /* Rojo - alertas */

/* Colores de Fondo */
--bg-primary: #FFFFFF        /* Blanco puro - fondo principal */
--bg-secondary: #F9FAFB      /* Gris muy claro - cards */
--bg-tertiary: #F3F4F6       /* Gris más oscuro - secciones */

/* Colores de Leche (Temático) */
--milk-white: #FFFBF5        /* Fondo suave lechoso */
--milk-cream: #FEF7ED        /* Crema - para highlights */
--milk-blue: #EFF6FF         /* Azul muy claro - información */

/* Texto */
--text-primary: #111827      /* Negro casi - títulos */
--text-secondary: #6B7280    /* Gris medio - descripción */
--text-tertiary: #9CA3AF     /* Gris claro - metadata */
```

### 7.2 Componentes Visuales

#### Card de Métrica
```tsx
<MetricCard>
  <IconCircle color="blue" size="lg">💧</IconCircle>
  <Value size="2xl" weight="bold">127</Value>
  <Label color="secondary">Litros Hoy</Label>
  <Trend direction="up" value="+12%">vs ayer</Trend>
</MetricCard>
```

Estilo:
- Fondo: Blanco
- Border: 1px sólido gris-200
- Border-radius: 16px (esquinas muy redondeadas)
- Shadow: Sutil (0 1px 3px rgba(0,0,0,0.1))
- Hover: Shadow más pronunciada + escala 1.02
- Padding: 24px

#### Botón Primario (Registrar)
- Background: Gradient azul-500 → azul-600
- Texto: Blanco, font-weight 600
- Height: 48px (muy clickeable)
- Border-radius: 12px
- Shadow: Media al hover
- Icono: Siempre visible (+ o ✓)

#### Input de Litros
- Font-size: 32px (muy legible)
- Text-align: center
- Border: 2px sólido cuando focused
- Border-radius: 12px
- Background: Gris-50
- Botones +/-: Circulares, a los lados

#### Lista de Animales
- Cada item: Card horizontal con foto/icono
- Separator: Línea gris-200 muy sutil
- Swipe actions: Deslizar para editar/eliminar
- Pull to refresh: Actualizar producción

### 7.3 Animaciones y Micro-interacciones

1. **Registro Exitoso**
   - Checkmark verde animado (scale + fade)
   - Haptic feedback en móvil
   - Sonido sutil (opcional)

2. **Cambio de Número**
   - Transición suave del valor anterior al nuevo
   - Counter animation cuando cambia total diario

3. **Gráficas**
   - Animación de entrada: Las líneas/barras crecen desde 0
   - Duración: 800ms con ease-out

4. **Cards**
   - Hover: Elevación suave (100ms)
   - Active: Ligera escala down (scale 0.98)

5. **Alertas**
   - Aparición: Slide in desde la derecha
   - Icono de alerta: Pulso sutil infinito

---

## 8. Riesgos Técnicos

### 8.1 Rendimiento

#### Riesgo: Cargar miles de registros ralentiza la app
**Probabilidad**: Alta (fincas grandes tienen 365 registros/animal/año)

**Impacto**: Alto (UX horrible si tarda 3+ segundos)

**Mitigación**:
- ✅ Paginación virtual en listas largas (react-window)
- ✅ Lazy loading: Solo cargar últimos 90 días por defecto
- ✅ Agregación en backend: Cálculos pesados en GraphQL/Lambda
- ✅ Cache agresivo: React Query con staleTime de 5 minutos
- ✅ Índices en DynamoDB: Por animalId + date (query eficiente)

#### Riesgo: Gráficas complejas bloquean el thread principal
**Mitigación**:
- ✅ Usar librería optimizada (recharts con memoization)
- ✅ Simplificar datos antes de renderizar (agregar por día/semana)
- ✅ Limitar puntos visibles a máximo 90

### 8.2 Sincronización

#### Riesgo: Registrar sin internet en campo
**Probabilidad**: Media-Alta (zonas rurales tienen mala cobertura)

**Impacto**: Crítico (perder registro de ordeño es inaceptable)

**Mitigación**:
- ✅ Offline-first: Guardar en localStorage/IndexedDB
- ✅ Queue de sincronización: Enviar cuando vuelva internet
- ✅ Indicador visual claro: "Pendiente de sincronizar (3)"
- ✅ Retry automático: Cada 30 segundos si hay conexión
- ✅ Optimistic updates: Mostrar inmediatamente en UI

### 8.3 Validación de Datos

#### Riesgo: Registros erróneos (ej: 1000 litros en vez de 10)
**Mitigación**:
- ✅ Validación dual: Frontend (inmediata) + Backend (segura)
- ✅ Límites razonables: 0.1L min, 50L max por sesión
- ✅ Confirmación visual: Mostrar grandes y resaltado si > 30L
- ✅ Histórico de ediciones: Auditoría de cambios

#### Riesgo: Registros duplicados por multiple submit
**Mitigación**:
- ✅ Debounce en botón de guardar (500ms)
- ✅ Deshabilitar botón después del primer click
- ✅ Validación en backend: Unique constraint (animalId + date + session)

### 8.4 UX en Producción Real

#### Riesgo: Ordeñadores con poca experiencia tecnológica
**Mitigación**:
- ✅ Onboarding interactivo: Tutorial primer uso
- ✅ Modo simplificado: Solo mostrar lo esencial
- ✅ Feedback visual constante: Colores, iconos grandes
- ✅ Modo "voz": Dictar número en vez de escribir (Fase 2)

#### Riesgo: Pantalla mojada/sucia en sala de ordeño
**Mitigación**:
- ✅ Botones muy grandes (min 48×48px)
- ✅ Contraste alto: Visible con brillo bajo
- ✅ Input numérico con teclado grande
- ✅ Modo "guantes": Botones extra grandes (toggle en settings)

### 8.5 Escalabilidad

#### Riesgo: Consultas lentas cuando hay 100+ animales
**Mitigación**:
- ✅ Índices compuestos en DynamoDB
- ✅ Queries optimizados: Solo traer campos necesarios
- ✅ Paginación en todos los listados
- ✅ Cálculos pre-computados: Guardar DailyProduction agregado

### 8.6 Seguridad

#### Riesgo: Modificación de registros históricos
**Mitigación**:
- ✅ Audit log: Registrar quién editó qué y cuándo
- ✅ Permisos granulares: Solo admin puede editar > 7 días atrás
- ✅ Validación de timestamps: No permitir fechas futuras

---

## Conclusión del Análisis

### Prioridad de Desarrollo

**Fase 1 - MVP Core (2-3 semanas)**
1. Registro de ordeño básico
2. Dashboard con métricas del día
3. Detalle de animal con historial
4. Alertas automáticas por caída de producción

**Fase 2 - Análisis (1-2 semanas)**
5. Gráficas de tendencia
6. Ranking de animales
7. Proyecciones de producción
8. Reporte semanal/mensual

**Fase 3 - Optimización (1 semana)**
9. Offline-first completo
10. Sincronización robusta
11. Optimización de rendimiento
12. Pulido de UX

### Métricas de Éxito

- ✅ Time to Record: < 10 segundos por animal
- ✅ Adopción: > 80% de ordeños registrados digitalmente en 1 mes
- ✅ Retención: > 90% de usuarios activos después de 3 meses
- ✅ Satisfacción: NPS > 50
- ✅ Impacto: Aumento de producción promedio del hato en 10-15%

---

**Siguiente Paso**: Implementar tipos TypeScript, servicios, hooks, componentes y pantallas con el diseño premium definido.
