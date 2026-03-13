# Product Requirements Document (PRD)
## Hatomi - Plataforma Ganadera Premium

**Versión:** 1.0  
**Fecha:** Marzo 11, 2026  
**Estado:** Draft inicial

---

## 1. Visión del Producto

Hatomi es la primera plataforma ganadera **premium y mobile-first** que permite a empresas agropecuarias gestionar múltiples fincas, animales y operaciones completas desde dispositivos móviles, con trazabilidad total y una experiencia moderna de SaaS profesional.

### Problema Principal

Los ganaderos y administradores enfrentan:
- **Decisiones lentas**: La información está fragmentada en papel, hojas de cálculo o apps antiguas
- **Falta de movilidad**: Necesitan estar en el campo pero las herramientas no están diseñadas para móviles
- **Complejidad operativa**: Los ERPs ganaderos existentes son pesados, difíciles de usar y requieren capacitación extensa
- **Sin trazabilidad**: Difícil seguir la historia completa de cada animal
- **No escalables**: No permiten gestionar múltiples empresas o fincas eficientemente

### Solución

Una plataforma **web mobile-first** que:
- Se siente como un SaaS premium de 2026
- Permite tomar decisiones informadas desde el móvil en segundos
- Ofrece trazabilidad completa de animales y eventos
- Es extremadamente fácil de usar sin capacitación
- Escala de una finca a múltiples empresas

---

## 2. Usuarios Objetivo

### Usuario Primario: Dueño de Empresa Agropecuaria
- **Perfil**: Empresario con 1-10 fincas, busca eficiencia y control
- **Trabajo principal**: Tomar decisiones estratégicas basadas en datos
- **Dispositivo**: iPhone/iPad principalmente, ocasionalmente laptop
- **Frecuencia de uso**: Diaria (consulta), semanal (análisis profundo)
- **Dolor principal**: Falta de visibilidad consolidada de todas sus operaciones

### Usuario Secundario: Administrador de Finca
- **Perfil**: Profesional agropecuario a cargo de operaciones diarias
- **Trabajo principal**: Supervisar personal, planificar operaciones, reportar al dueño
- **Dispositivo**: Android/iPhone, ocasionalmente tablet
- **Frecuencia de uso**: Múltiple veces al día
- **Dolor principal**: Coordinación manual, falta de herramientas móviles confiables

### Usuario Terciario: Supervisor/Mayordomo
- **Perfil**: Personal de campo con conocimiento técnico
- **Trabajo principal**: Ejecutar y registrar eventos (vacunación, partos, movimientos)
- **Dispositivo**: Android principalmente, conexión irregular
- **Frecuencia de uso**: Diaria, durante jornada laboral
- **Dolor principal**: Procesos engorrosos, doble registro (papel → digital)

### Usuario Ocasional: Personal Operativo
- **Perfil**: Trabajadores de finca con nivel educativo variable
- **Trabajo principal**: Registrar eventos básicos bajo supervisión
- **Dispositivo**: Android de gama media/baja
- **Frecuencia de uso**: Según tareas asignadas
- **Dolor principal**: Apps complejas, interfaces confusas

---

## 3. Jobs to Be Done (JTBD)

### Cuando soy un **dueño de empresa**, necesito:

**Decisiones Estratégicas**
- Ver el estado consolidado de todas mis fincas en un dashboard
- Identificar animales de alto valor y su ubicación
- Evaluar productividad por finca, rebaño o vaquera
- Detectar problemas sanitarios o reproductivos temprano
- Acceder a reportes financieros/productivos en tiempo real

**Control y Supervisión**
- Saber qué está pasando en cada finca sin estar presente
- Recibir alertas de eventos críticos (partos, muertes, tratamientos urgentes)
- Auditar qué usuario hizo qué y cuándo
- Comparar rendimiento entre fincas

### Cuando soy un **administrador**, necesito:

**Operación Diaria**
- Registrar eventos sanitarios, reproductivos y productivos rápidamente desde el móvil
- Mover animales entre vaqueras o rebaños sin errores
- Asignar tareas al personal y dar seguimiento
- Consultar historial completo de un animal en segundos
- Planificar próximas vacunaciones, desparasitaciones o servicios

**Reporteo**
- Generar reportes para el dueño sin trabajo manual
- Exportar planillas para veterinarios o autoridades
- Documentar bajas (ventas, muertes) con evidencia

### Cuando soy un **supervisor de campo**, necesito:

**Ejecución Rápida**
- Registrar un evento (vacuna, parto, tratamiento) en menos de 30 segundos
- Escanear o buscar un animal por identificador visual
- Ver tareas asignadas del día
- Marcar tareas como completadas con evidencia (foto opcional)
- Funcionar con conexión intermitente (offline-first)

### Cuando soy un **inversionista o stakeholder**, necesito:

**Visibilidad del Negocio**
- Acceso de solo lectura a dashboards clave
- Reportes automáticos periódicos
- Indicadores financieros y productivos consolidados

---

## 4. Propuesta de Valor

### Para Dueños de Empresas
> "Controla todas tus fincas desde tu iPhone como si tuvieras un asistente virtual experto en ganadería"

- Dashboard ejecutivo con información accionable
- Alertas inteligentes priorizadas
- Acceso desde cualquier lugar, cualquier momento
- Apariencia profesional para mostrar a inversionistas o socios

### Para Administradores
> "Gestiona tu finca como un profesional moderno, no como hace 30 años"

- Herramienta mobile-first diseñada para el campo
- Elimina papel y hojas de cálculo
- Reduce errores humanos con validaciones inteligentes
- Ahorra horas de trabajo administrativo semanal

### Para Supervisores
> "Registra eventos en segundos, no en minutos. Sin complicaciones."

- Interfaz ultra-simple, diseñada para uso rápido
- Funciona offline (sincroniza cuando hay señal)
- Sin curva de aprendizaje

### Diferenciadores Clave vs. Competencia

| Aspecto | Hatomi | Competencia |
|---------|--------|-------------|
| **Diseño** | Mobile-first premium, SaaS 2026 | Desktop-first, interfaces antiguas |
| **Experiencia** | Extremadamente fácil, sin capacitación | Complejo, requiere entrenamiento |
| **Escalabilidad** | Multi-empresa desde día 1 | Limitado a una empresa |
| **Trazabilidad** | Completa, cada evento registrado | Parcial o manual |
| **Decisiones** | Dashboard accionable, alertas inteligentes | Reportes estáticos, sin contexto |
| **Performance** | Ligero, rápido, offline-capable | Lento, requiere conexión constante |

---

## 5. Casos de Uso Principales

### CU-001: Registro de Nuevo Animal
**Actor:** Administrador o Supervisor  
**Flujo:**
1. Usuario abre app móvil → "Animales" → "Agregar"
2. Escanea arete/collar o ingresa identificador manual
3. Completa datos mínimos (tipo, sexo, fecha nacimiento, madre si aplica)
4. Captura foto (opcional)
5. Asigna a vaquera y rebaño
6. Sistema genera perfil del animal con trazabilidad desde día 1

**Resultado:** Animal registrado en <60 segundos, disponible de inmediato en toda la empresa

---

### CU-002: Registro de Evento Sanitario (Vacunación)
**Actor:** Supervisor  
**Flujo:**
1. Usuario selecciona tarea del día "Vacunación antiaftosa - Vaquera Norte"
2. Escanea o selecciona animales del grupo
3. Confirma producto aplicado y dosis
4. Registra evento con timestamp y geolocalización
5. Sistema actualiza historial del animal y programa próxima dosis si aplica

**Resultado:** Evento registrado en <30 segundos por animal, con trazabilidad completa

---

### CU-003: Movimiento de Animales entre Vaqueras
**Actor:** Administrador  
**Flujo:**
1. Usuario selecciona grupo de animales (filtro por vaquera actual)
2. Indica vaquera destino
3. Agrega motivo (opcional: destete, rotación de pastos, etc.)
4. Confirma movimiento
5. Sistema actualiza ubicación y genera historial de movimientos

**Resultado:** Administrador siempre sabe dónde está cada animal en tiempo real

---

### CU-004: Consulta Rápida desde el Campo
**Actor:** Dueño o Administrador  
**Flujo:**
1. Usuario está en el campo y ve un animal
2. Busca por identificador visual (arete, tatuaje)
3. Ve perfil completo: edad, peso estimado, última vacuna, días abiertos, producción
4. Revisa historial de eventos (cronológico)
5. Toma decisión informada (ej: "Debe entrar en servicio esta semana")

**Resultado:** Decisión tomada en <2 minutos con información completa

---

### CU-005: Registro de Parto
**Actor:** Supervisor o Administrador  
**Flujo:**
1. Usuario registra evento "Parto"
2. Selecciona madre
3. Registra datos de cría (sexo, peso nacimiento, facilidad parto, vitalidad)
4. Sistema crea perfil automático de cría
5. Sistema actualiza días abiertos de la madre a 0
6. Sistema calcula intervalo entre partos si aplica

**Resultado:** Registro genealógico automático, indicadores reproductivos actualizados

---

### CU-006: Dashboard de Decisiones (Dueño)
**Actor:** Dueño de Empresa  
**Flujo:**
1. Usuario abre app desde cualquier dispositivo
2. Ve dashboard consolidado:
   - Total animales por finca y tipo
   - Alertas críticas (tratamientos pendientes, vacas con >90 días abiertos)
   - Producción de leche última semana (gráfico)
   - Próximos eventos programados
   - Indicadores financieros clave
3. Hace drill-down en cualquier métrica
4. Exporta reporte o comparte con equipo

**Resultado:** Visibilidad completa del negocio en <30 segundos

---

### CU-007: Gestión de Inventario de Recursos
**Actor:** Administrador  
**Flujo:**
1. Usuario accede a "Inventario"
2. Ve stock de medicamentos, vacunas, suplementos, equipos
3. Registra uso de producto (ej: 10 dosis de vacuna antiaftosa)
4. Sistema actualiza inventario y alerta si stock bajo
5. Usuario puede crear orden de compra o nota para reabastecimiento

**Resultado:** Control de inventario sin hojas de cálculo, reducción de pérdidas

---

### CU-008: Generación de Reporte para Autoridades
**Actor:** Administrador  
**Flujo:**
1. Usuario selecciona "Reportes" → "Sanitario"
2. Filtra por fecha, tipo de evento, producto
3. Sistema genera planilla con todos los animales tratados
4. Exporta PDF o Excel con formato oficial
5. Firma digital o impresión física

**Resultado:** Reporte generado en minutos vs. horas de trabajo manual

---

## 6. Funcionalidades Clave

### 🏢 Gestión de Empresas y Usuarios
- Multi-tenant: cada empresa es independiente
- Roles y permisos granulares (Dueño, Admin, Supervisor, Operador, Solo Lectura)
- Invitación de usuarios por email
- Gestión de múltiples fincas por empresa
- Branding opcional por empresa (logo, colores)

### 🏞️ Gestión de Fincas y Estructura
- Registro de fincas con ubicación geográfica
- Subdivisiones/vaqueras/potreros dentro de cada finca
- Capacidad y características de cada subdivisión
- Mapa visual de finca (opcional)

### 🐄 Gestión de Animales
- Soporte multi-especie: bovinos, búfalos, caprinos, equinos, otros
- Registro individual con identificador único
- Genealogía (padre, madre)
- Fotografías del animal
- Trazabilidad completa: nacimiento → baja
- Historial cronológico de todos los eventos
- Estados: activo, vendido, muerto, descartado, en matadero

### 🔖 Gestión de Rebaños y Hierros
- Rebaños con características y categorías (cría, levante, vaca lechera, carne)
- Hierros/marcas de ganado con imagen y metadatos
- Asociación de animales a rebaños
- Movimientos entre rebaños con historial

### 🚚 Movimientos de Animales
- Movimientos entre vaqueras dentro de la misma finca
- Transferencias entre fincas de la misma empresa
- Historial completo de movimientos con fechas, usuarios y motivos
- Alertas de capacidad de vaquera

### 💉 Control Sanitario
- Registro de vacunaciones con producto, dosis, vía, responsable
- Desparasitaciones
- Tratamientos veterinarios (medicamentos, diagnóstico, observaciones)
- Suministro de minerales/vitaminas
- Calendario automático de próximas dosis
- Alertas de eventos pendientes

### 🐂 Control Reproductivo
- Registro de servicios/montas (fecha, tipo: natural/IA, toro/pajilla)
- Diagnóstico de preñez (positivo/negativo, fecha estimada parto)
- Registro de partos con datos de cría
- Cálculo automático de días abiertos
- Cálculo de intervalo entre partos
- Secado de vacas lecheras
- Alertas reproductivas (vacas con >90 días abiertos, partos próximos)

### 🥛 Control de Producción
- Registro de producción de leche (diaria, por ordeño)
- Asociación a vaca o grupo
- Gráficos de producción por animal, rebaño o finca
- Cálculos de lactancia (días en leche, total producido, promedio)
- Producción estimada vs. real

### 📉 Gestión de Bajas
- Registro de ventas (comprador, precio, peso, fecha)
- Muertes (causa, fecha, pérdida económica estimada)
- Envío a matadero (destino, precio)
- Descartes (motivo)
- Reportes de bajas por período

### 📦 Inventario de Recursos
- Medicamentos y vacunas (stock, vencimientos)
- Suplementos y alimentos
- Equipos e infraestructura
- Alertas de stock bajo o productos próximos a vencer
- Registro de compras y usos

### ✅ Tareas Operativas
- Creación de tareas con asignación a usuarios
- Tareas recurrentes (vacunación mensual, etc.)
- Estados: pendiente, en progreso, completada, cancelada
- Notificaciones push de tareas asignadas
- Evidencia de completitud (fotos, notas)

### 🔔 Alertas y Notificaciones
- Alertas sanitarias (vacunas pendientes, tratamientos)
- Alertas reproductivas (partos próximos, días abiertos altos)
- Alertas de inventario (stock bajo)
- Alertas operativas (tareas vencidas)
- Notificaciones push configurables por usuario

### 📊 Dashboard y Reportes
- Dashboard ejecutivo multi-finca
- Dashboard por finca
- Indicadores clave (KPIs):
  - Total animales por categoría
  - Tasa de natalidad
  - Tasa de mortalidad
  - Días abiertos promedio
  - Intervalo entre partos
  - Producción de leche (total y promedio)
  - Animales con tratamiento activo
- Reportes configurables:
  - Sanitarios (vacunaciones, tratamientos)
  - Reproductivos (servicios, partos, preñez)
  - Productivos (leche, pesos)
  - Inventario
  - Bajas
- Exportación a PDF y Excel

### 🔍 Búsqueda y Filtros
- Búsqueda global por identificador, arete, nombre
- Filtros combinados: finca, vaquera, rebaño, edad, sexo, estado
- Búsqueda predictiva/autocompletado
- Historial de búsquedas recientes

---

## 7. Alcance del MVP (Fase 1)

**Objetivo:** Plataforma funcional que permita a una empresa gestionar 1-3 fincas con trazabilidad básica de animales y eventos principales.

### ✅ Incluido en MVP

**Autenticación y Usuarios**
- Registro de empresa (onboarding simple)
- Login con email/password (AWS Cognito)
- Roles básicos: Dueño, Administrador, Operador
- Invitación de usuarios por email

**Estructura Base**
- Registro de fincas
- Registro de vaqueras/subdivisiones
- Registro de rebaños básicos

**Animales**
- Registro de animales (bovinos únicamente en MVP)
- Identificador único (arete manual)
- Datos básicos: sexo, fecha nacimiento, madre
- Perfil de animal con historial
- Búsqueda por identificador

**Eventos Principales**
- Vacunación (producto, fecha)
- Desparasitación (producto, fecha)
- Tratamiento veterinario básico
- Registro de parto (madre → crea cría automáticamente)
- Servicio/monta (fecha, tipo)

**Movimientos**
- Mover animal entre vaqueras
- Historial de movimientos

**Bajas Básicas**
- Registro de venta
- Registro de muerte

**Dashboard Básico**
- Total animales por finca
- Animales por categoría (machos, hembras, terneros)
- Listado de últimos eventos
- Búsqueda de animales

**UI/UX**
- Diseño mobile-first responsivo
- Navegación simple
- Formularios optimizados para móvil
- Modo claro (modo oscuro en fase 2)

**Infraestructura**
- Next.js + TypeScript
- AWS Amplify Gen 2
- Cognito para autenticación
- DynamoDB (single-table design)
- Lambdas para lógica de negocio
- S3 para fotos (opcional en MVP)
- CI/CD con GitHub → Amplify

### ❌ NO Incluido en MVP (Pospuesto a Fase 2/3)

- Multi-especie (solo bovinos en MVP)
- Producción de leche
- Inventario de recursos
- Tareas operativas
- Alertas automatizadas
- Reportes avanzados/exportación
- Fotos de animales
- Hierros/marcas
- Geolocalización de eventos
- Modo offline
- Análisis reproductivos avanzados (días abiertos, IEP)
- Dashboard avanzado con gráficos
- Multi-idioma (solo español en MVP)

### Métricas de Éxito del MVP

**Técnicas**
- ✅ Tiempo de carga inicial <2 segundos en 4G
- ✅ Registro de evento <30 segundos
- ✅ Búsqueda de animal <3 segundos
- ✅ 99.9% uptime

**Producto**
- ✅ 5 empresas beta activas en primer mes
- ✅ 500+ animales registrados en total
- ✅ 1000+ eventos registrados
- ✅ 3+ sesiones por usuario/semana
- ✅ >70% de usuarios acceden desde móvil

**Negocio**
- ✅ NPS >50 en primeros usuarios
- ✅ 80% de usuarios completan onboarding
- ✅ <5 minutos para registrar primer animal

---

## 8. Funcionalidades Fase 2

**Objetivo:** Agregar capacidades avanzadas de análisis, producción y colaboración.

### 🚀 Incorporar en Fase 2 (Post-MVP, ~3-6 meses)

**Multi-Especie**
- Soporte para búfalos, caprinos, equinos
- Campos específicos por especie

**Producción de Leche**
- Registro de ordeños (AM/PM)
- Asociación a vacas
- Gráficos de producción
- Lactancia calculada (días en leche, total producido)

**Inventario de Recursos**
- Medicamentos, vacunas, suplementos
- Control de stock y vencimientos
- Registro de uso por evento
- Alertas de stock bajo

**Tareas Operativas**
- Creación y asignación de tareas
- Calendario de tareas
- Notificaciones push
- Evidencia de completitud

**Alertas Automatizadas**
- Vacunas próximas
- Partos estimados
- Días abiertos >90
- Stock bajo de inventario

**Análisis Reproductivos**
- Días abiertos calculados
- Intervalo entre partos (IEP)
- Tasa de preñez
- Dashboard reproductivo

**Reportes y Exportación**
- Reportes sanitarios (PDF/Excel)
- Reportes reproductivos
- Reportes de producción
- Planillas para autoridades

**Fotografías**
- Captura de fotos de animales
- Storage en S3
- Múltiples fotos por animal
- Compresión y optimización

**Hierros y Marcas**
- Registro de hierros con imagen
- Asociación a rebaños/empresas

**Mejoras de UX**
- Modo oscuro
- Onboarding mejorado con tooltips
- Tutorial interactivo

**Performance**
- Modo offline básico (service workers)
- Caché optimizada

---

## 9. Funcionalidades Fase 3

**Objetivo:** Transformar en plataforma completa con IA, integraciones y monetización avanzada.

### 🎯 Incorporar en Fase 3 (12+ meses)

**Inteligencia Artificial**
- Predicción de partos con ML
- Detección de anomalías sanitarias
- Recomendaciones de manejo (ej: "3 vacas deberían entrar en servicio esta semana")
- Reconocimiento visual de animales por foto

**Geolocalización Avanzada**
- GPS tracking de eventos
- Mapa de finca con animales en tiempo real (integración con collares GPS)
- Análisis de movimiento de ganado

**Integraciones Externas**
- Exportación a sistemas contables (QuickBooks, etc.)
- APIs para veterinarios y proveedores
- Integración con básculas digitales
- Integración con sistemas de ordeño automático

**Análisis Financiero**
- Costos por animal (alimentación, tratamientos)
- ROI por rebaño
- Proyecciones de ingresos
- Presupuestos y control de gastos

**Colaboración Avanzada**
- Chat interno entre usuarios
- Compartir reportes con stakeholders externos
- Rol de "Veterinario externo" con acceso limitado
- Auditoría completa de acciones

**Marketplace**
- Compra/venta de animales entre usuarios
- Compra de insumos con descuentos por volumen

**Multi-idioma**
- Inglés, portugués (Brasil), francés

**Apps Nativas**
- iOS (Swift)
- Android (Kotlin)
- Con soporte offline completo

**Escalabilidad Extrema**
- Soporte para 10,000+ animales por empresa
- Optimizaciones de performance
- Búsqueda con Elasticsearch

---

## 10. Métricas de Éxito

### Métricas de Adopción

**Primeros 3 meses (MVP)**
- [ ] 10 empresas activas
- [ ] 2,000+ animales registrados
- [ ] 5,000+ eventos registrados
- [ ] 200+ usuarios activos

**Primeros 6 meses (Fase 2)**
- [ ] 50 empresas activas
- [ ] 10,000+ animales registrados
- [ ] 50,000+ eventos registrados
- [ ] 500+ usuarios activos

**Primer año (Fase 3)**
- [ ] 200 empresas activas
- [ ] 100,000+ animales registrados
- [ ] 500,000+ eventos registrados
- [ ] 2,000+ usuarios activos

### Métricas de Engagement

- **Frecuencia de uso:** 4+ sesiones por usuario/semana
- **Retención:** >70% usuarios activos mes a mes
- **Tiempo promedio de sesión:** 5-10 minutos (usuarios móviles)
- **Feature adoption:**
  - 90% de usuarios registran animales
  - 70% de usuarios registran eventos sanitarios
  - 50% de usuarios usan dashboard semanalmente

### Métricas de Satisfacción

- **NPS (Net Promoter Score):** >60
- **CSAT (Customer Satisfaction):** >4.5/5
- **Tasa de churn:** <5% mensual
- **Tiempo de onboarding:** <10 minutos para registrar primera finca y animal

### Métricas Técnicas

- **Performance:**
  - Lighthouse score >90 (mobile)
  - Time to Interactive <2.5s
  - First Contentful Paint <1.5s
- **Uptime:** 99.9%
- **Error rate:** <0.1% de requests
- **Mobile vs. Desktop:** >80% accesos desde móvil

### Métricas de Negocio

**Fase MVP (freemium o trial gratuito)**
- Validar product-market fit
- Feedback cualitativo de primeros usuarios
- Costo de adquisición <$100 USD por empresa

**Fase 2 (monetización)**
- Conversion rate trial → pago: >30%
- LTV/CAC ratio: >3
- MRR (Monthly Recurring Revenue): $10k+ en 6 meses
- Churn mensual: <5%

**Fase 3 (escala)**
- ARR (Annual Recurring Revenue): $500k+ primer año completo
- NPS: >70
- Expansion revenue: >20% de MRR
- Referral rate: >25%

---

## Estrategia de Go-to-Market

### Fase Beta Cerrada (MVP)
- 5-10 empresas invitadas personalmente
- Soporte directo vía WhatsApp/email
- Co-creación de features con usuarios beta
- Sin cobro (validación)

### Fase Beta Abierta (Post-MVP)
- Landing page con waitlist
- Invitaciones graduales (10-20 empresas/mes)
- Primeros casos de éxito documentados
- Content marketing (blog, redes sociales)

### Lanzamiento Público (Fase 2)
- Pricing claro (freemium o planes por finca)
- Self-service onboarding
- Estrategia de inbound marketing
- Alianzas con veterinarios, proveedores de insumos
- Eventos agropecuarios (demos en vivo)

---

## Principios de Diseño

### 1. Mobile-First Always
Cada pantalla se diseña primero para móvil (320px), luego se expande a tablet y desktop.

### 2. Máximo 3 Taps para Cualquier Acción
No más de 3 niveles de navegación para llegar a cualquier funcionalidad.

### 3. Información Escaneable
Evitar párrafos largos. Usar íconos, etiquetas, métricas visuales.

### 4. Feedback Inmediato
Cada acción debe tener confirmación visual en <100ms.

### 5. Progressive Disclosure
Mostrar solo lo necesario inicialmente, permitir drill-down para más detalles.

### 6. Zero Training Required
Si un usuario necesita un manual, fallamos.

### 7. Optimismo por Defecto
Asumir que las operaciones tendrán éxito, permitir deshacer si es necesario.

### 8. Offline-Capable (Fase 2+)
El usuario no debe perder trabajo si pierde conexión.

---

## Stack Técnico (Confirmado)

### Frontend
- **Framework:** Next.js 14+ (App Router)
- **Lenguaje:** TypeScript estricto
- **UI Framework:** TailwindCSS + shadcn/ui (componentes premium)
- **Estado:** Zustand + React Query
- **Forms:** React Hook Form + Zod
- **Gráficos:** Recharts o Tremor

### Backend & Infraestructura
- **Hosting:** AWS Amplify Gen 2
- **Autenticación:** AWS Cognito
- **Base de datos:** DynamoDB (single-table design)
- **Funciones:** AWS Lambda (TypeScript)
- **Storage:** S3 (fotos)
- **CI/CD:** GitHub → Amplify

### Observabilidad
- **Logs:** CloudWatch
- **Errors:** Sentry (opcional)
- **Analytics:** PostHog o Plausible (privacy-first)

### Desarrollo
- **Monorepo:** Turborepo (opcional si múltiples apps)
- **Testing:** Vitest + React Testing Library
- **E2E:** Playwright
- **Linting:** ESLint + Prettier
- **Git:** Conventional Commits

---

## Riesgos y Mitigaciones

### Riesgo 1: Usuarios no adoptan el móvil
**Mitigación:**
- Onboarding guiado mobile-first
- Videos tutoriales cortos (<2 min)
- Soporte proactivo en primeras semanas

### Riesgo 2: Complejidad del modelo de datos single-table
**Mitigación:**
- Documentación exhaustiva de access patterns
- Testing riguroso de queries
- Considerar DynamoDB Streams para eventos

### Riesgo 3: Offline no funciona bien
**Mitigación:**
- Priorizar features que funcionen sin offline en MVP
- Implementar offline en Fase 2 con service workers robustos

### Riesgo 4: Costos de AWS escalan rápido
**Mitigación:**
- Monitorear costos semanalmente
- Optimizar queries DynamoDB
- Usar caching agresivo (CloudFront, React Query)

### Riesgo 5: Competencia de incumbentes con más recursos
**Mitigación:**
- Foco en UX superior (no en features)
- Velocidad de iteración alta
- Nicho inicial: empresas medianas (5-20 fincas) no atendidas

---

## Próximos Pasos Inmediatos

### Semana 1-2: Diseño y Arquitectura
- [ ] Diseñar modelo de datos DynamoDB (single-table)
- [ ] Definir access patterns principales
- [ ] Crear diseño de UI mobile-first (Figma)
- [ ] Setup de proyecto Next.js + Amplify Gen 2

### Semana 3-4: MVP Core
- [ ] Autenticación (Cognito)
- [ ] CRUD de empresas, fincas, vaqueras
- [ ] CRUD de animales (bovinos)
- [ ] Registro de eventos básicos (vacuna, parto)

### Semana 5-6: Dashboard y UX
- [ ] Dashboard básico
- [ ] Búsqueda de animales
- [ ] Perfil de animal con historial
- [ ] Movimientos entre vaqueras

### Semana 7-8: Testing y Beta
- [ ] Testing E2E crítico
- [ ] Deploy a producción
- [ ] Onboarding de 3-5 empresas beta
- [ ] Recolección de feedback

---

## Aprobaciones

**Product Owner:**  
**Tech Lead:**  
**Fecha Aprobación:**

---

**Versionamiento:**
- v1.0 (Marzo 11, 2026): Draft inicial completo
