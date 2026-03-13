# Backlog Técnico - Hatomi MVP
## Product Backlog Priorizado

**Versión:** 1.0  
**Fecha:** Marzo 11, 2026  
**Metodología:** Scrum  
**Duración Sprint:** 2 semanas  
**Equipo:** 2-3 desarrolladores full-stack

---

## Leyenda

**Prioridad:**
- **P0:** Crítico - MVP Blocker (no se puede lanzar sin esto)
- **P1:** Alta - MVP Core (funcionalidad esencial)
- **P2:** Media - MVP Nice-to-have (mejora la experiencia)
- **P3:** Baja - Post-MVP (Phase 2+)

**Estimación:**
- **XS:** 1-2 días
- **S:** 3-5 días
- **M:** 1 semana
- **L:** 2 semanas
- **XL:** 3-4 semanas

**Estado:**
- ⬜ Not Started
- 🟡 In Progress
- ✅ Done
- 🔴 Blocked

---

## Roadmap de Sprints

```
Sprint 0 (1 semana):  Setup + Infraestructura
Sprint 1 (2 semanas): Autenticación + Multi-tenancy
Sprint 2 (2 semanas): Entidades Core (Empresas, Fincas, Animales)
Sprint 3 (2 semanas): Módulo de Animales + Movimientos
Sprint 4 (2 semanas): Eventos Sanitarios + Reproductivos
Sprint 5 (2 semanas): Dashboard + Búsquedas
Sprint 6 (2 semanas): Producción de Leche + Alertas (MVP)
Sprint 7 (1 semana):  Testing + Bug Fixes + Deploy
```

**Total MVP:** ~13 semanas (3 meses)

---

## ÉPICA 1: Setup e Infraestructura
**Prioridad:** P0 | **Duración:** 1 semana | **Sprint:** 0

### Historia 1.1: Setup del Proyecto Base
**Como** desarrollador  
**Quiero** tener un proyecto Next.js configurado  
**Para** poder empezar a desarrollar features

**Criterios de aceptación:**
- ✅ Proyecto Next.js 14+ con App Router
- ✅ TypeScript en modo strict
- ✅ ESLint + Prettier configurados
- ✅ TailwindCSS instalado y configurado
- ✅ Git configurado con .gitignore apropiado
- ✅ README con instrucciones de setup

**Tareas técnicas:**
- [ ] `T1.1.1` Crear proyecto con `create-next-app` (XS)
- [ ] `T1.1.2` Configurar TypeScript con strict mode (XS)
- [ ] `T1.1.3` Instalar y configurar ESLint + Prettier (XS)
- [ ] `T1.1.4` Configurar TailwindCSS con tema base (S)
- [ ] `T1.1.5` Crear estructura de carpetas según PROJECT_STRUCTURE.md (S)
- [ ] `T1.1.6` Setup scripts de npm (dev, build, lint, test) (XS)
- [ ] `T1.1.7` Configurar variables de entorno (.env.example) (XS)

**Estimación total:** 3-4 días

---

### Historia 1.2: Configuración de AWS Amplify Gen 2
**Como** desarrollador  
**Quiero** tener Amplify Gen 2 configurado  
**Para** poder usar autenticación, API y storage

**Criterios de aceptación:**
- ✅ Amplify CLI instalado y configurado
- ✅ Sandbox de desarrollo funcionando
- ✅ amplify/ folder con estructura correcta
- ✅ amplify_outputs.json generándose correctamente

**Tareas técnicas:**
- [ ] `T1.2.1` Instalar @aws-amplify/backend y CLI (XS)
- [ ] `T1.2.2` Crear estructura amplify/ (auth, data, storage) (S)
- [ ] `T1.2.3` Configurar backend.ts con recursos básicos (S)
- [ ] `T1.2.4` Iniciar sandbox con `npx ampx sandbox` (XS)
- [ ] `T1.2.5` Verificar deployment en AWS (XS)
- [ ] `T1.2.6` Documentar comandos de Amplify en README (XS)

**Estimación total:** 3 días

---

### Historia 1.3: Design System Base (shadcn/ui)
**Como** desarrollador  
**Quiero** tener componentes UI reutilizables  
**Para** construir interfaces consistentes rápidamente

**Criterios de aceptación:**
- ✅ shadcn/ui instalado y configurado
- ✅ Componentes base instalados (button, input, card, etc.)
- ✅ Tema personalizado con colores de Hatomi
- ✅ Documentación de componentes disponibles

**Tareas técnicas:**
- [ ] `T1.3.1` Instalar shadcn/ui con `npx shadcn-ui@latest init` (XS)
- [ ] `T1.3.2` Configurar theme en tailwind.config.ts (S)
- [ ] `T1.3.3` Instalar componentes: button, input, card, badge, dialog (S)
- [ ] `T1.3.4` Instalar componentes: select, table, tabs, skeleton, toast (S)
- [ ] `T1.3.5` Crear componentes custom de forms/ (S)
- [ ] `T1.3.6` Crear componentes custom de layout/ (M)
- [ ] `T1.3.7` Crear página de Storybook/showcase (opcional) (M)

**Estimación total:** 4-5 días

---

### Historia 1.4: Configuración de React Query
**Como** desarrollador  
**Quiero** tener React Query configurado  
**Para** manejar cache y estado del servidor

**Criterios de aceptación:**
- ✅ React Query instalado
- ✅ QueryClientProvider configurado
- ✅ DevTools habilitadas en desarrollo

**Tareas técnicas:**
- [ ] `T1.4.1` Instalar @tanstack/react-query (XS)
- [ ] `T1.4.2` Crear lib/query-client.ts con configuración (XS)
- [ ] `T1.4.3` Crear providers/query-provider.tsx (XS)
- [ ] `T1.4.4` Integrar en app/layout.tsx (XS)
- [ ] `T1.4.5` Configurar React Query DevTools (XS)

**Estimación total:** 1 día

---

### Historia 1.5: CI/CD Pipeline
**Como** equipo  
**Quiero** CI/CD automatizado  
**Para** hacer deployments seguros y rápidos

**Criterios de aceptación:**
- ✅ GitHub Actions configurado
- ✅ Tests corren en PRs
- ✅ Linting corre en PRs
- ✅ Deploy automático a Amplify Hosting en merge a main

**Tareas técnicas:**
- [ ] `T1.5.1` Crear .github/workflows/ci.yml (S)
- [ ] `T1.5.2` Configurar job de tests (S)
- [ ] `T1.5.3` Configurar job de linting (XS)
- [ ] `T1.5.4` Conectar repo con Amplify Hosting (S)
- [ ] `T1.5.5` Configurar deploy automático (S)
- [ ] `T1.5.6` Configurar preview deployments para PRs (S)

**Estimación total:** 3-4 días

---

## ÉPICA 2: Autenticación y Autorización
**Prioridad:** P0 | **Duración:** 2 semanas | **Sprint:** 1

### Historia 2.1: Configuración de Cognito
**Como** desarrollador  
**Quiero** tener Cognito configurado  
**Para** manejar autenticación de usuarios

**Criterios de aceptación:**
- ✅ User Pool creado con email como username
- ✅ User attributes: name, custom:companyId, custom:role
- ✅ Password policy configurada
- ✅ Cognito Groups creados (owners, admins, supervisors, operators)

**Tareas técnicas:**
- [ ] `T2.1.1` Crear amplify/auth/resource.ts (S)
- [ ] `T2.1.2` Configurar loginWith email (XS)
- [ ] `T2.1.3` Definir user attributes (name, companyId, role) (S)
- [ ] `T2.1.4` Configurar password policy (min 8 chars, etc) (XS)
- [ ] `T2.1.5` Crear Cognito Groups en post-confirmation trigger (M)
- [ ] `T2.1.6` Deploy y verificar en AWS Console (XS)

**Estimación total:** 4 días

---

### Historia 2.2: Pantallas de Autenticación
**Como** usuario  
**Quiero** poder registrarme e iniciar sesión  
**Para** acceder a la plataforma

**Criterios de aceptación:**
- ✅ Página de login funcional
- ✅ Página de registro funcional
- ✅ Página de forgot password funcional
- ✅ Validación de forms con mensajes en español
- ✅ Redirección automática después de login
- ✅ Tokens almacenados de forma segura

**Tareas técnicas:**
- [ ] `T2.2.1` Crear feature auth/ con estructura (XS)
- [ ] `T2.2.2` Crear auth.service.ts con métodos Amplify (S)
- [ ] `T2.2.3` Crear hooks: useAuth, useLogin, useRegister, useLogout (M)
- [ ] `T2.2.4` Crear components/login-form.tsx (M)
- [ ] `T2.2.5` Crear components/register-form.tsx (M)
- [ ] `T2.2.6` Crear components/forgot-password-form.tsx (S)
- [ ] `T2.2.7` Crear app/(auth)/login/page.tsx (S)
- [ ] `T2.2.8` Crear app/(auth)/register/page.tsx (S)
- [ ] `T2.2.9` Crear app/(auth)/forgot-password/page.tsx (S)
- [ ] `T2.2.10` Crear app/(auth)/layout.tsx (diseño sin navbar) (S)

**Estimación total:** 5-6 días

---

### Historia 2.3: Sistema de Roles y Permisos
**Como** administrador  
**Quiero** que los usuarios tengan roles  
**Para** controlar acceso a funcionalidades

**Criterios de aceptación:**
- ✅ 4 roles definidos: owner, admin, supervisor, operator
- ✅ Permisos por rol documentados
- ✅ Middleware de Next.js valida autenticación
- ✅ Hooks para validar permisos en UI

**Tareas técnicas:**
- [ ] `T2.3.1` Crear shared/constants/roles.ts (XS)
- [ ] `T2.3.2` Crear shared/constants/permissions.ts (S)
- [ ] `T2.3.3` Crear middleware.ts para proteger rutas (M)
- [ ] `T2.3.4` Crear hook useCurrentUser() (S)
- [ ] `T2.3.5` Crear hook useHasPermission(permission) (S)
- [ ] `T2.3.6` Crear HOC withRole() para componentes (S)
- [ ] `T2.3.7` Crear types/auth.types.ts (XS)

**Estimación total:** 3-4 días

---

### Historia 2.4: Context de Usuario Actual
**Como** desarrollador  
**Quiero** acceder fácilmente al usuario actual  
**Para** personalizar la experiencia

**Criterios de aceptación:**
- ✅ Hook useCurrentUser() retorna usuario con companyId y role
- ✅ Hook useCurrentCompany() retorna empresa actual
- ✅ Datos se cachean con React Query
- ✅ Se actualiza automáticamente al login/logout

**Tareas técnicas:**
- [ ] `T2.4.1` Crear providers/auth-provider.tsx (M)
- [ ] `T2.4.2` Crear hook useCurrentUser() (S)
- [ ] `T2.4.3` Crear hook useCurrentCompany() (S)
- [ ] `T2.4.4` Integrar provider en app/layout.tsx (XS)
- [ ] `T2.4.5` Crear loading states para auth (S)

**Estimación total:** 3 días

---

## ÉPICA 3: Multi-tenancy (Empresas)
**Prioridad:** P0 | **Duración:** 1 semana | **Sprint:** 2

### Historia 3.1: Modelo de Empresa en DynamoDB
**Como** sistema  
**Quiero** almacenar empresas en DynamoDB  
**Para** implementar multi-tenancy

**Criterios de aceptación:**
- ✅ Model Company en Amplify Data schema
- ✅ Authorization rules configuradas (ownerDefinedIn)
- ✅ Índices para búsqueda por slug
- ✅ Validación de slug único

**Tareas técnicas:**
- [ ] `T3.1.1` Crear amplify/data/resource.ts (S)
- [ ] `T3.1.2` Definir model Company con campos (S)
- [ ] `T3.1.3` Configurar authorization rules (S)
- [ ] `T3.1.4` Crear secondary index por slug (XS)
- [ ] `T3.1.5` Deploy schema y verificar en DynamoDB (XS)

**Estimación total:** 3 días

---

### Historia 3.2: Registro de Empresa durante Sign Up
**Como** nuevo usuario  
**Quiero** crear mi empresa al registrarme  
**Para** empezar a usar la plataforma

**Criterios de aceptación:**
- ✅ Form de registro incluye nombre de empresa
- ✅ Slug se genera automáticamente del nombre
- ✅ Se valida que slug sea único
- ✅ Se crea Company y se asocia al user en Cognito
- ✅ User se agrega a Cognito Group owner

**Tareas técnicas:**
- [ ] `T3.2.1` Extender register-form.tsx con campo company (S)
- [ ] `T3.2.2` Crear Lambda post-confirmation trigger (M)
- [ ] `T3.2.3` Lambda crea Company en DynamoDB (S)
- [ ] `T3.2.4` Lambda asigna companyId a custom attribute (S)
- [ ] `T3.2.5` Lambda agrega user a Cognito Group (S)
- [ ] `T3.2.6` Crear utility generateSlug() (XS)
- [ ] `T3.2.7` Validar slug único antes de crear (S)

**Estimación total:** 4-5 días

---

### Historia 3.3: Gestión de Empresa (Settings)
**Como** owner  
**Quiero** editar datos de mi empresa  
**Para** mantener información actualizada

**Criterios de aceptación:**
- ✅ Página /settings/company funcional
- ✅ Form con nombre, logo, email, teléfono
- ✅ Upload de logo a S3
- ✅ Solo owner puede editar

**Tareas técnicas:**
- [ ] `T3.3.1` Crear features/company/ con estructura (XS)
- [ ] `T3.3.2` Crear company.service.ts (S)
- [ ] `T3.3.3` Crear hooks: useCompany, useUpdateCompany (S)
- [ ] `T3.3.4` Crear components/company-form.tsx (M)
- [ ] `T3.3.5` Crear app/(dashboard)/settings/company/page.tsx (S)
- [ ] `T3.3.6` Configurar S3 storage en amplify/storage/resource.ts (S)
- [ ] `T3.3.7` Implementar upload de logo a S3 (M)

**Estimación total:** 4 días

---

## ÉPICA 4: Fincas y Ubicaciones
**Prioridad:** P0 | **Duración:** 1 semana | **Sprint:** 2

### Historia 4.1: CRUD de Fincas
**Como** administrador  
**Quiero** gestionar fincas  
**Para** organizar mis animales por ubicación

**Criterios de aceptación:**
- ✅ Listar fincas de la empresa
- ✅ Crear nueva finca con nombre, código, dirección
- ✅ Editar finca existente
- ✅ Eliminar finca (soft delete si tiene animales)
- ✅ Búsqueda por nombre

**Tareas técnicas:**
- [ ] `T4.1.1` Crear model Farm en schema (S)
- [ ] `T4.1.2` Crear features/farms/ estructura (XS)
- [ ] `T4.1.3` Crear farm.service.ts (S)
- [ ] `T4.1.4` Crear hooks: useFarms, useFarm, useCreateFarm, etc (M)
- [ ] `T4.1.5` Crear components/farm-list.tsx (M)
- [ ] `T4.1.6` Crear components/farm-card.tsx (S)
- [ ] `T4.1.7` Crear components/farm-form.tsx (M)
- [ ] `T4.1.8` Crear app/(dashboard)/farms/page.tsx (S)
- [ ] `T4.1.9` Crear app/(dashboard)/farms/[id]/page.tsx (S)
- [ ] `T4.1.10` Crear app/(dashboard)/farms/new/page.tsx (S)

**Estimación total:** 5 días

---

### Historia 4.2: CRUD de Vaqueras (Pastures)
**Como** supervisor  
**Quiero** gestionar vaqueras dentro de fincas  
**Para** saber exactamente dónde está cada animal

**Criterios de aceptación:**
- ✅ Listar vaqueras de una finca
- ✅ Crear vaquera con nombre, área, capacidad
- ✅ Editar vaquera
- ✅ Eliminar vaquera (soft delete si tiene animales)

**Tareas técnicas:**
- [ ] `T4.2.1` Crear model Pasture en schema (S)
- [ ] `T4.2.2` Crear pasture.service.ts en features/farms/ (S)
- [ ] `T4.2.3` Crear hooks: usePastures, useCreatePasture (S)
- [ ] `T4.2.4` Crear components/pasture-list.tsx (M)
- [ ] `T4.2.5` Crear components/pasture-form.tsx (M)
- [ ] `T4.2.6` Crear app/(dashboard)/farms/[id]/pastures/page.tsx (S)

**Estimación total:** 3 días

---

### Historia 4.3: CRUD de Rebaños (Herds)
**Como** supervisor  
**Quiero** gestionar rebaños  
**Para** agrupar animales por categoría de manejo

**Criterios de aceptación:**
- ✅ Listar rebaños de la empresa
- ✅ Crear rebaño con nombre, tipo
- ✅ Editar rebaño
- ✅ Ver animales del rebaño

**Tareas técnicas:**
- [ ] `T4.3.1` Crear model Herd en schema (S)
- [ ] `T4.3.2` Crear features/herds/ estructura (XS)
- [ ] `T4.3.3` Crear herd.service.ts (S)
- [ ] `T4.3.4` Crear hooks: useHerds, useCreateHerd (S)
- [ ] `T4.3.5` Crear components/herd-list.tsx (S)
- [ ] `T4.3.6` Crear components/herd-form.tsx (S)
- [ ] `T4.3.7` Crear página /herds (opcional, puede ser modal) (S)

**Estimación total:** 3 días

---

### Historia 4.4: Catálogo de Hierros (Brands)
**Como** administrador  
**Quiero** gestionar hierros/marcas  
**Para** identificar origen de los animales

**Criterios de aceptación:**
- ✅ Listar hierros de la empresa
- ✅ Crear hierro con código, descripción, imagen
- ✅ Upload de imagen del hierro a S3

**Tareas técnicas:**
- [ ] `T4.4.1` Crear model Brand en schema (S)
- [ ] `T4.4.2` Crear features/brands/ estructura (XS)
- [ ] `T4.4.3` Crear brand.service.ts (S)
- [ ] `T4.4.4` Crear hooks: useBrands, useCreateBrand (S)
- [ ] `T4.4.5` Crear components/brand-list.tsx (S)
- [ ] `T4.4.6` Crear components/brand-form.tsx con upload (M)

**Estimación total:** 3 días

---

## ÉPICA 5: Módulo de Animales
**Prioridad:** P0 | **Duración:** 2 semanas | **Sprint:** 3

### Historia 5.1: Modelo de Animal en DynamoDB
**Como** sistema  
**Quiero** almacenar animales en DynamoDB  
**Para** gestionar el inventario ganadero

**Criterios de aceptación:**
- ✅ Model Animal con 50+ atributos según DOMAIN_MODEL.md
- ✅ Solo bovine species en MVP
- ✅ Relationship con Farm, Pasture, Herd
- ✅ Authorization rules por companyId
- ✅ Secondary indexes: by farm, by identifier, by status

**Tareas técnicas:**
- [ ] `T5.1.1` Crear model Animal completo en schema (M)
- [ ] `T5.1.2` Definir todos los campos según domain model (M)
- [ ] `T5.1.3` Configurar relationships (belongsTo, hasMany) (S)
- [ ] `T5.1.4` Crear secondary indexes (S)
- [ ] `T5.1.5` Deploy y verificar en DynamoDB (XS)

**Estimación total:** 4-5 días

---

### Historia 5.2: Lista de Animales con Filtros
**Como** usuario  
**Quiero** ver lista de animales con filtros  
**Para** encontrar animales rápidamente

**Criterios de aceptación:**
- ✅ Lista paginada (50 items por página)
- ✅ Filtros: finca, vaquera, rebaño, estado, sexo
- ✅ Búsqueda por identificador (arete)
- ✅ Ordenamiento por fecha, identificador
- ✅ Ver foto, identificador, nombre, edad, ubicación
- ✅ Touch-friendly en mobile

**Tareas técnicas:**
- [ ] `T5.2.1` Crear features/animals/ estructura (XS)
- [ ] `T5.2.2` Crear animal.service.ts con métodos (M)
- [ ] `T5.2.3` Crear hooks: useAnimals, useInfiniteAnimals (M)
- [ ] `T5.2.4` Crear components/animal-list.tsx (M)
- [ ] `T5.2.5` Crear components/animal-card.tsx (M)
- [ ] `T5.2.6` Crear components/animal-filters.tsx (M)
- [ ] `T5.2.7` Crear app/(dashboard)/animals/page.tsx (S)
- [ ] `T5.2.8` Implementar paginación con React Query (S)
- [ ] `T5.2.9` Implementar búsqueda con debounce (S)

**Estimación total:** 6 días

---

### Historia 5.3: Ficha Completa de Animal
**Como** usuario  
**Quiero** ver ficha completa de un animal  
**Para** revisar toda su información y trazabilidad

**Criterios de aceptación:**
- ✅ Secciones: Info general, Ubicación, Reproductivo, Producción, Eventos
- ✅ Ver fotos en galería
- ✅ Ver pedigree (madre, padre si existen)
- ✅ Ver historial de eventos (últimos 10)
- ✅ Ver métricas: edad, días abiertos, peso actual
- ✅ Botones de acción: editar, crear evento

**Tareas técnicas:**
- [ ] `T5.3.1` Crear hooks: useAnimal(id), useAnimalEvents(id) (S)
- [ ] `T5.3.2` Crear components/animal-detail.tsx (L)
- [ ] `T5.3.3` Crear components/animal-stats.tsx (M)
- [ ] `T5.3.4` Crear components/animal-timeline.tsx (M)
- [ ] `T5.3.5` Crear components/animal-photo-gallery.tsx (S)
- [ ] `T5.3.6` Crear app/(dashboard)/animals/[id]/page.tsx (S)
- [ ] `T5.3.7` Implementar tabs para secciones (S)

**Estimación total:** 5-6 días

---

### Historia 5.4: Crear/Editar Animal
**Como** operador  
**Quiero** registrar nuevos animales  
**Para** mantener inventario actualizado

**Criterios de aceptación:**
- ✅ Form con campos obligatorios: identificador, sexo, fecha nacimiento, finca
- ✅ Campos opcionales: nombre, raza, peso, fotos, pedigree
- ✅ Validación de identificador único
- ✅ Upload de hasta 5 fotos
- ✅ Selects con data de fincas/vaqueras/rebaños
- ✅ Mensajes de error en español

**Tareas técnicas:**
- [ ] `T5.4.1` Crear hooks: useCreateAnimal, useUpdateAnimal (S)
- [ ] `T5.4.2` Crear components/animal-form.tsx (L)
- [ ] `T5.4.3` Crear validadores en animal-validators.ts (S)
- [ ] `T5.4.4` Implementar upload múltiple de fotos (M)
- [ ] `T5.4.5` Crear app/(dashboard)/animals/new/page.tsx (S)
- [ ] `T5.4.6` Integrar form con React Hook Form (S)
- [ ] `T5.4.7` Implementar optimistic updates (S)

**Estimación total:** 5 días

---

### Historia 5.5: Calculadores de Animal
**Como** sistema  
**Quiero** calcular métricas automáticamente  
**Para** mostrar datos útiles al usuario

**Criterios de aceptación:**
- ✅ Calcular edad en días/meses/años
- ✅ Calcular días abiertos (desde último servicio)
- ✅ Calcular días de lactancia
- ✅ Determinar estado reproductivo (open, bred, pregnant, dry)

**Tareas técnicas:**
- [ ] `T5.5.1` Crear animal-calculator.ts con métodos (M)
- [ ] `T5.5.2` calculateAge(birthDate) (XS)
- [ ] `T5.5.3` calculateDaysOpen(lastServiceDate) (XS)
- [ ] `T5.5.4` calculateDaysInMilk(lastCalvingDate) (XS)
- [ ] `T5.5.5` getReproductiveStatus(animal) (S)
- [ ] `T5.5.6` Tests unitarios para calculators (S)

**Estimación total:** 2-3 días

---

## ÉPICA 6: Movimientos de Animales
**Prioridad:** P0 | **Duración:** 1 semana | **Sprint:** 3

### Historia 6.1: Registrar Movimiento Individual
**Como** supervisor  
**Quiero** mover un animal entre vaqueras  
**Para** actualizar su ubicación

**Criterios de aceptación:**
- ✅ Seleccionar animal, finca destino, vaquera destino
- ✅ Se crea Event de tipo movement
- ✅ Se actualiza currentFarmId, currentPastureId en Animal
- ✅ Se registra fecha y hora del movimiento
- ✅ Campo de notas opcional

**Tareas técnicas:**
- [ ] `T6.1.1` Crear model Event con type=movement en schema (S)
- [ ] `T6.1.2` Crear features/movements/ estructura (XS)
- [ ] `T6.1.3` Crear movement.service.ts (S)
- [ ] `T6.1.4` Crear hook useCreateMovement() (S)
- [ ] `T6.1.5` Crear components/movement-form.tsx (M)
- [ ] `T6.1.6` Integrar en ficha de animal (botón "Mover") (S)
- [ ] `T6.1.7` Actualizar animal tras movimiento (transaction) (M)

**Estimación total:** 4 días

---

### Historia 6.2: Movimiento Masivo
**Como** supervisor  
**Quiero** mover varios animales a la vez  
**Para** ser más eficiente

**Criterios de aceptación:**
- ✅ Seleccionar múltiples animales (checkbox)
- ✅ Seleccionar finca/vaquera destino común
- ✅ Se crean N eventos de movimiento
- ✅ Se actualizan N animales
- ✅ Feedback de progreso (ej: 15/30 movidos)

**Tareas técnicas:**
- [ ] `T6.2.1` Crear hook useCreateBulkMovements() (S)
- [ ] `T6.2.2` Actualizar animal-list para multi-select (M)
- [ ] `T6.2.3` Crear components/bulk-movement-dialog.tsx (M)
- [ ] `T6.2.4` Implementar batch writes a DynamoDB (M)
- [ ] `T6.2.5` Progress bar durante operación (S)

**Estimación total:** 4 días

---

## ÉPICA 7: Eventos Sanitarios
**Prioridad:** P1 | **Duración:** 1 semana | **Sprint:** 4

### Historia 7.1: Modelo de Eventos Sanitarios
**Como** sistema  
**Quiero** almacenar eventos sanitarios  
**Para** registrar vacunas, desparasitaciones, tratamientos

**Criterios de aceptación:**
- ✅ Event con eventType=sanitary
- ✅ subType: vaccination, deworming, treatment, mineral
- ✅ Campos: productName, dose, doseUnit, route, withdrawalPeriod
- ✅ Inmutable (no se puede editar, solo corregir con nuevo evento)

**Tareas técnicas:**
- [ ] `T7.1.1` Extender model Event con sanitary fields (S)
- [ ] `T7.1.2` Crear types en features/events/types/ (S)
- [ ] `T7.1.3` Crear event.service.ts (S)

**Estimación total:** 2 días

---

### Historia 7.2: Registrar Vacunación
**Como** operador  
**Quiero** registrar vacunaciones  
**Para** cumplir con plan sanitario

**Criterios de aceptación:**
- ✅ Form: animal, fecha, producto, dosis, vía aplicación
- ✅ Tiempo de retiro (días)
- ✅ Notas opcionales
- ✅ Upload de foto opcional (certificado)

**Tareas técnicas:**
- [ ] `T7.2.1` Crear hook useCreateVaccination() (S)
- [ ] `T7.2.2` Crear components/vaccination-form.tsx (M)
- [ ] `T7.2.3` Crear app/(dashboard)/events/new/vaccination/page.tsx (S)
- [ ] `T7.2.4` Autocomplete de productos comunes (S)
- [ ] `T7.2.5` Calcular withdrawal end date automáticamente (XS)

**Estimación total:** 3 días

---

### Historia 7.3: Registrar Desparasitación
**Como** operador  
**Quiero** registrar desparasitaciones  
**Para** control de parásitos

**Criterios de aceptación:**
- ✅ Similar a vacunación pero subType=deworming
- ✅ Productos específicos de desparasitación

**Tareas técnicas:**
- [ ] `T7.3.1` Crear hook useCreateDeworming() (S)
- [ ] `T7.3.2` Crear components/deworming-form.tsx (M)
- [ ] `T7.3.3` Crear app/(dashboard)/events/new/deworming/page.tsx (S)

**Estimación total:** 2 días

---

### Historia 7.4: Registrar Tratamiento
**Como** operador  
**Quiero** registrar tratamientos médicos  
**Para** documentar enfermedades

**Criterios de aceptación:**
- ✅ Form: animal, fecha, diagnóstico, tratamiento, medicamento
- ✅ Veterinario responsable
- ✅ Tiempo de retiro
- ✅ Seguimiento (recovered, ongoing, dead)

**Tareas técnicas:**
- [ ] `T7.4.1` Crear hook useCreateTreatment() (S)
- [ ] `T7.4.2` Crear components/treatment-form.tsx (M)
- [ ] `T7.4.3` Crear app/(dashboard)/events/new/treatment/page.tsx (S)

**Estimación total:** 3 días

---

### Historia 7.5: Vacunación Masiva
**Como** operador  
**Quiero** registrar vacunación de varios animales  
**Para** optimizar tiempo de captura

**Criterios de aceptación:**
- ✅ Seleccionar múltiples animales
- ✅ Un solo form con datos comunes
- ✅ Se crean N eventos
- ✅ Progress feedback

**Tareas técnicas:**
- [ ] `T7.5.1` Crear hook useCreateBulkVaccinations() (S)
- [ ] `T7.5.2` Crear components/bulk-vaccination-form.tsx (M)
- [ ] `T7.5.3` Crear app/(dashboard)/events/bulk/page.tsx (S)
- [ ] `T7.5.4` Implementar batch writes (S)

**Estimación total:** 3 días

---

## ÉPICA 8: Eventos Reproductivos
**Prioridad:** P1 | **Duración:** 1 semana | **Sprint:** 4

### Historia 8.1: Registrar Servicio (Monta/IA)
**Como** operador  
**Quiero** registrar servicios reproductivos  
**Para** calcular fechas de parto

**Criterios de aceptación:**
- ✅ Form: hembra, fecha, tipo (natural/IA), toro/semen
- ✅ Calcular expected calving date (+280 días para bovinos)
- ✅ Se actualiza lastServiceDate en animal
- ✅ Se actualiza isPregnant = false (hasta confirmar)

**Tareas técnicas:**
- [ ] `T8.1.1` Crear model Event con eventType=reproductive (S)
- [ ] `T8.1.2` Crear hook useCreateService() (S)
- [ ] `T8.1.3` Crear components/service-form.tsx (M)
- [ ] `T8.1.4` Crear app/(dashboard)/events/new/service/page.tsx (S)
- [ ] `T8.1.5` Calcular expected calving date (XS)
- [ ] `T8.1.6` Actualizar animal tras servicio (S)

**Estimación total:** 3-4 días

---

### Historia 8.2: Registrar Diagnóstico de Preñez
**Como** operador  
**Quiero** registrar diagnósticos de preñez  
**Para** confirmar gestaciones

**Criterios de aceptación:**
- ✅ Form: hembra, fecha, resultado (positive/negative), método
- ✅ Si positivo: actualizar isPregnant = true
- ✅ Si negativo: actualizar isPregnant = false, recalcular días abiertos

**Tareas técnicas:**
- [ ] `T8.2.1` Crear hook useCreatePregnancyCheck() (S)
- [ ] `T8.2.2` Crear components/pregnancy-check-form.tsx (M)
- [ ] `T8.2.3` Actualizar animal según resultado (S)

**Estimación total:** 2-3 días

---

### Historia 8.3: Registrar Parto
**Como** operador  
**Quiero** registrar partos  
**Para** crear cría y actualizar madre

**Criterios de aceptación:**
- ✅ Form: madre, fecha, facilidad de parto, cría viva/muerta
- ✅ Si cría viva: crear nuevo animal automáticamente
- ✅ Vincular madre e hijo (motherId, fatherId)
- ✅ Actualizar madre: isPregnant = false, lastCalvingDate
- ✅ Calcular intervalo entre partos

**Tareas técnicas:**
- [ ] `T8.3.1` Crear hook useCreateCalving() (M)
- [ ] `T8.3.2` Crear components/calving-form.tsx (M)
- [ ] `T8.3.3` Lógica para crear cría automáticamente (M)
- [ ] `T8.3.4` Actualizar madre tras parto (S)
- [ ] `T8.3.5` Vincular pedigree (motherId, fatherId) (S)

**Estimación total:** 4 días

---

### Historia 8.4: Registrar Secado
**Como** operador  
**Quiero** registrar secados  
**Para** parar producción antes del parto

**Criterios de aceptación:**
- ✅ Form: hembra, fecha
- ✅ Actualizar isDry = true
- ✅ Dejar de registrar producción de leche

**Tareas técnicas:**
- [ ] `T8.4.1` Crear hook useCreateDrying() (S)
- [ ] `T8.4.2` Crear components/drying-form.tsx (S)
- [ ] `T8.4.3` Actualizar animal: isDry = true (XS)

**Estimación total:** 1-2 días

---

## ÉPICA 9: Pesajes
**Prioridad:** P1 | **Duración:** 3 días | **Sprint:** 4

### Historia 9.1: Registrar Pesaje
**Como** operador  
**Quiero** registrar pesos  
**Para** monitorear crecimiento

**Criterios de aceptación:**
- ✅ Form: animal, fecha, peso (kg)
- ✅ Se actualiza currentWeight en animal
- ✅ Se crea Event de tipo weighing
- ✅ Calcular ganancia diaria de peso

**Tareas técnicas:**
- [ ] `T9.1.1` Crear hook useCreateWeighing() (S)
- [ ] `T9.1.2` Crear components/weighing-form.tsx (S)
- [ ] `T9.1.3` Actualizar animal: currentWeight (XS)
- [ ] `T9.1.4` Calcular daily weight gain (S)

**Estimación total:** 2 días

---

### Historia 9.2: Curva de Crecimiento
**Como** usuario  
**Quiero** ver gráfico de peso  
**Para** evaluar desarrollo

**Criterios de aceptación:**
- ✅ Gráfico de línea con histórico de pesos
- ✅ Eje X: fechas, Eje Y: peso (kg)
- ✅ Mostrar en ficha de animal

**Tareas técnicas:**
- [ ] `T9.2.1` Instalar library de charts (recharts) (XS)
- [ ] `T9.2.2` Crear components/weight-chart.tsx (M)
- [ ] `T9.2.3` Integrar en animal detail (XS)

**Estimación total:** 1-2 días

---

## ÉPICA 10: Producción de Leche
**Prioridad:** P2 | **Duración:** 1 semana | **Sprint:** 6

### Historia 10.1: Registrar Producción Diaria
**Como** operador  
**Quiero** registrar litros de leche por animal  
**Para** calcular producción total

**Criterios de aceptación:**
- ✅ Form: animal, fecha, sesión (AM/PM), litros
- ✅ Se crea Event con eventType=production
- ✅ Validar que animal sea hembra lactante

**Tareas técnicas:**
- [ ] `T10.1.1` Crear features/production/ estructura (XS)
- [ ] `T10.1.2` Crear production.service.ts (S)
- [ ] `T10.1.3` Crear hook useCreateProduction() (S)
- [ ] `T10.1.4` Crear components/milk-entry-form.tsx (M)
- [ ] `T10.1.5` Crear app/(dashboard)/production/page.tsx (S)

**Estimación total:** 3 días

---

### Historia 10.2: Curva de Lactancia
**Como** usuario  
**Quiero** ver curva de lactancia  
**Para** evaluar producción

**Criterios de aceptación:**
- ✅ Gráfico con producción diaria desde último parto
- ✅ Eje X: días en lactancia, Eje Y: litros
- ✅ Mostrar en ficha de animal

**Tareas técnicas:**
- [ ] `T10.2.1` Crear production-calculator.ts (S)
- [ ] `T10.2.2` Crear components/lactation-curve.tsx (M)
- [ ] `T10.2.3` Integrar en animal detail (XS)

**Estimación total:** 2 días

---

### Historia 10.3: Agregación Nocturna de Producción
**Como** sistema  
**Quiero** pre-calcular producción por finca  
**Para** mostrar métricas rápidas

**Criterios de aceptación:**
- ✅ Lambda que corre diariamente a las 2 AM
- ✅ Agrega producción del día anterior por finca
- ✅ Guarda en DynamoDB con TTL de 90 días

**Tareas técnicas:**
- [ ] `T10.3.1` Crear Lambda aggregate-production (M)
- [ ] `T10.3.2` Query eventos de producción del día (S)
- [ ] `T10.3.3` Agrupar por companyId y farmId (S)
- [ ] `T10.3.4` Guardar agregados con TTL (S)
- [ ] `T10.3.5` Configurar schedule en resource.ts (XS)

**Estimación total:** 3 días

---

## ÉPICA 11: Dashboard
**Prioridad:** P1 | **Duración:** 1 semana | **Sprint:** 5

### Historia 11.1: Dashboard Overview
**Como** usuario  
**Quiero** ver resumen de métricas  
**Para** tomar decisiones rápidas

**Criterios de aceptación:**
- ✅ Cards con: total animales, alertas críticas, tareas pendientes
- ✅ Producción de leche semanal (si habilitada)
- ✅ Eventos recientes (últimos 5)
- ✅ Próximos partos (7 días)
- ✅ Se actualiza cada vez que entra

**Tareas técnicas:**
- [ ] `T11.1.1` Crear features/dashboard/ estructura (XS)
- [ ] `T11.1.2` Crear dashboard.service.ts (M)
- [ ] `T11.1.3` Crear hook useDashboardStats() (S)
- [ ] `T11.1.4` Crear components/stats-card.tsx (S)
- [ ] `T11.1.5` Crear components/recent-events.tsx (M)
- [ ] `T11.1.6` Crear components/upcoming-calvings.tsx (M)
- [ ] `T11.1.7` Crear app/(dashboard)/dashboard/page.tsx (M)

**Estimación total:** 5 días

---

### Historia 11.2: Quick Actions
**Como** usuario  
**Quiero** accesos rápidos a acciones comunes  
**Para** ser más eficiente

**Criterios de aceptación:**
- ✅ Botones flotantes o grid: Registrar animal, Crear evento, Ver alertas
- ✅ Acceso directo desde dashboard

**Tareas técnicas:**
- [ ] `T11.2.1` Crear components/quick-actions.tsx (S)
- [ ] `T11.2.2` Integrar en dashboard (XS)

**Estimación total:** 1 día

---

### Historia 11.3: Búsqueda Global
**Como** usuario  
**Quiero** buscar animales desde cualquier página  
**Para** navegar rápidamente

**Criterios de aceptación:**
- ✅ Input en header que busca por identificador
- ✅ Autocomplete con resultados
- ✅ Click lleva a ficha del animal
- ✅ Debounce para no sobrecargar

**Tareas técnicas:**
- [ ] `T11.3.1` Crear hook useGlobalSearch() (S)
- [ ] `T11.3.2` Crear components/global-search.tsx (M)
- [ ] `T11.3.3` Integrar en layout header (S)
- [ ] `T11.3.4` Implementar debounce (XS)

**Estimación total:** 2 días

---

## ÉPICA 12: Alertas
**Prioridad:** P2 | **Duración:** 1 semana | **Sprint:** 6

### Historia 12.1: Sistema de Alertas Base
**Como** sistema  
**Quiero** generar alertas automáticas  
**Para** notificar situaciones importantes

**Criterios de aceptación:**
- ✅ Model Alert en DynamoDB
- ✅ Estados: active, dismissed, resolved
- ✅ Severidad: info, warning, critical
- ✅ Tipos: próximo parto, días abiertos altos, tiempo retiro

**Tareas técnicas:**
- [ ] `T12.1.1` Crear model Alert en schema (S)
- [ ] `T12.1.2` Crear features/alerts/ estructura (XS)
- [ ] `T12.1.3` Crear alert.service.ts (S)
- [ ] `T12.1.4` Crear hooks: useAlerts, useDismissAlert (S)

**Estimación total:** 2 días

---

### Historia 12.2: Generación de Alertas (Lambda)
**Como** sistema  
**Quiero** generar alertas diariamente  
**Para** mantener usuarios informados

**Criterios de aceptación:**
- ✅ Lambda que corre diariamente
- ✅ Detecta: partos próximos (<7 días), días abiertos >90, retiro activo
- ✅ Crea alertas en DynamoDB
- ✅ No duplica alertas existentes

**Tareas técnicas:**
- [ ] `T12.2.1` Crear Lambda generate-alerts (M)
- [ ] `T12.2.2` Lógica para detectar partos próximos (S)
- [ ] `T12.2.3` Lógica para detectar días abiertos altos (S)
- [ ] `T12.2.4` Lógica para detectar tiempo de retiro (S)
- [ ] `T12.2.5` Guardar alertas sin duplicar (S)
- [ ] `T12.2.6` Configurar schedule (XS)

**Estimación total:** 4 días

---

### Historia 12.3: UI de Alertas
**Como** usuario  
**Quiero** ver alertas activas  
**Para** actuar sobre ellas

**Criterios de aceptación:**
- ✅ Badge en header con contador
- ✅ Lista de alertas en /alerts
- ✅ Filtros por severidad
- ✅ Botón para marcar como visto
- ✅ Link directo al animal afectado

**Tareas técnicas:**
- [ ] `T12.3.1` Crear components/alert-badge.tsx (S)
- [ ] `T12.3.2` Crear components/alert-list.tsx (M)
- [ ] `T12.3.3` Crear components/alert-card.tsx (S)
- [ ] `T12.3.4` Crear app/(dashboard)/alerts/page.tsx (S)
- [ ] `T12.3.5` Integrar badge en header (XS)

**Estimación total:** 3 días

---

## ÉPICA 13: Reportes Básicos
**Prioridad:** P2 | **Duración:** 1 semana | **Sprint:** 6

### Historia 13.1: Reporte de Vacunaciones
**Como** administrador  
**Quiero** reporte de vacunaciones por período  
**Para** cumplir con auditorías

**Criterios de aceptación:**
- ✅ Filtros: fecha inicio, fecha fin, finca, producto
- ✅ Tabla con: animal, fecha, producto, dosis, operador
- ✅ Export a Excel
- ✅ Export a PDF

**Tareas técnicas:**
- [ ] `T13.1.1` Crear features/reports/ estructura (XS)
- [ ] `T13.1.2` Crear report.service.ts (S)
- [ ] `T13.1.3` Crear hook useVaccinationReport() (S)
- [ ] `T13.1.4` Crear components/vaccination-report.tsx (M)
- [ ] `T13.1.5` Implementar export to Excel (M)
- [ ] `T13.1.6` Implementar export to PDF (M)
- [ ] `T13.1.7` Crear app/(dashboard)/reports/vaccinations/page.tsx (S)

**Estimación total:** 4 días

---

### Historia 13.2: Reporte de Producción
**Como** administrador  
**Quiero** reporte de producción por período  
**Para** evaluar desempeño

**Criterios de aceptación:**
- ✅ Filtros: fecha inicio, fecha fin, finca
- ✅ Tabla con: fecha, animal, litros AM, litros PM, total
- ✅ Totales por día y por animal
- ✅ Export a Excel

**Tareas técnicas:**
- [ ] `T13.2.1` Crear hook useProductionReport() (S)
- [ ] `T13.2.2` Crear components/production-report.tsx (M)
- [ ] `T13.2.3` Implementar export to Excel (M)
- [ ] `T13.2.4` Crear app/(dashboard)/reports/production/page.tsx (S)

**Estimación total:** 3 días

---

### Historia 13.3: Reporte de Inventario
**Como** administrador  
**Quiero** reporte de animales por categoría  
**Para** conocer composición del hato

**Criterios de aceptación:**
- ✅ Agrupación por: finca, sexo, estado, rango de edad
- ✅ Contador de animales por categoría
- ✅ Export a Excel

**Tareas técnicas:**
- [ ] `T13.3.1` Crear hook useInventoryReport() (S)
- [ ] `T13.3.2` Crear components/inventory-report.tsx (M)
- [ ] `T13.3.3` Implementar export to Excel (M)
- [ ] `T13.3.4` Crear app/(dashboard)/reports/inventory/page.tsx (S)

**Estimación total:** 3 días

---

## ÉPICA 14: UI/UX Polish
**Prioridad:** P1 | **Duración:** 1 semana | **Sprint:** 5

### Historia 14.1: Layouts Responsivos
**Como** usuario móvil  
**Quiero** UI optimizada para mobile  
**Para** trabajar desde el campo

**Criterios de aceptación:**
- ✅ Bottom navigation en mobile (<768px)
- ✅ Sidebar colapsable en tablet/desktop
- ✅ Todas las páginas responsive
- ✅ Touch targets mínimo 44px
- ✅ Formularios se adaptan a pantalla pequeña

**Tareas técnicas:**
- [ ] `T14.1.1` Crear shared/components/layout/bottom-nav.tsx (M)
- [ ] `T14.1.2` Crear shared/components/layout/sidebar.tsx (M)
- [ ] `T14.1.3` Crear app/(dashboard)/layout.tsx con responsive (M)
- [ ] `T14.1.4` Revisar touch targets en mobile (S)
- [ ] `T14.1.5` Testing en devices reales (S)

**Estimación total:** 4 días

---

### Historia 14.2: Loading States y Skeletons
**Como** usuario  
**Quiero** ver feedback mientras carga  
**Para** saber que algo está pasando

**Criterios de aceptación:**
- ✅ Skeleton loaders en listas
- ✅ Spinners en botones de submit
- ✅ Suspense boundaries en pages

**Tareas técnicas:**
- [ ] `T14.2.1` Crear shared/components/ui/skeleton.tsx (XS)
- [ ] `T14.2.2` Crear loading.tsx en cada route (S)
- [ ] `T14.2.3` Agregar isPending states en mutations (S)

**Estimación total:** 2 días

---

### Historia 14.3: Error Handling y Empty States
**Como** usuario  
**Quiero** mensajes claros cuando no hay datos  
**Para** saber qué hacer

**Criterios de aceptación:**
- ✅ Empty states con ilustraciones y CTA
- ✅ Error boundaries en routes
- ✅ Mensajes de error amigables
- ✅ Retry buttons

**Tareas técnicas:**
- [ ] `T14.3.1` Crear shared/components/data-display/empty-state.tsx (S)
- [ ] `T14.3.2` Crear shared/components/data-display/error-state.tsx (S)
- [ ] `T14.3.3` Crear error.tsx en cada route (S)
- [ ] `T14.3.4` Integrar error tracking (Sentry) (S)

**Estimación total:** 2 días

---

### Historia 14.4: Confirmaciones y Feedback
**Como** usuario  
**Quiero** confirmaciones antes de acciones destructivas  
**Para** evitar errores

**Criterios de aceptación:**
- ✅ Dialogs de confirmación para delete
- ✅ Toasts de success/error
- ✅ Optimistic updates con rollback

**Tareas técnicas:**
- [ ] `T14.4.1` Crear shared/components/feedback/confirmation-dialog.tsx (S)
- [ ] `T14.4.2` Configurar sonner/toast (XS)
- [ ] `T14.4.3` Implementar optimistic updates en mutations (M)

**Estimación total:** 2 días

---

## ÉPICA 15: Testing y Quality Assurance
**Prioridad:** P1 | **Duración:** 1 semana | **Sprint:** 7

### Historia 15.1: Unit Tests
**Como** desarrollador  
**Quiero** tests unitarios  
**Para** evitar regresiones

**Criterios de aceptación:**
- ✅ Tests para services (80% coverage)
- ✅ Tests para calculators (100% coverage)
- ✅ Tests para utilities (80% coverage)

**Tareas técnicas:**
- [ ] `T15.1.1` Configurar Vitest (S)
- [ ] `T15.1.2` Tests para animal.service.ts (M)
- [ ] `T15.1.3` Tests para animal-calculator.ts (M)
- [ ] `T15.1.4` Tests para validadores (S)
- [ ] `T15.1.5` Tests para formatters (S)

**Estimación total:** 4 días

---

### Historia 15.2: E2E Tests
**Como** equipo  
**Quiero** tests end-to-end  
**Para** validar flujos críticos

**Criterios de aceptación:**
- ✅ Test: Login → Ver animales → Crear animal
- ✅ Test: Crear evento sanitario
- ✅ Test: Movimiento de animal
- ✅ Tests corren en CI

**Tareas técnicas:**
- [ ] `T15.2.1` Configurar Playwright (S)
- [ ] `T15.2.2` Test: Auth flow completo (M)
- [ ] `T15.2.3` Test: CRUD de animales (M)
- [ ] `T15.2.4` Test: Registro de evento (M)
- [ ] `T15.2.5` Integrar en CI (S)

**Estimación total:** 4 días

---

### Historia 15.3: Manual Testing y Bug Bash
**Como** equipo  
**Quiero** sesión de testing manual  
**Para** encontrar bugs antes del lanzamiento

**Criterios de aceptación:**
- ✅ Checklist de testing completo
- ✅ Testing en múltiples devices
- ✅ Testing en múltiples browsers
- ✅ Todos los bugs P0/P1 resueltos

**Tareas técnicas:**
- [ ] `T15.3.1` Crear checklist de testing (S)
- [ ] `T15.3.2` Testing en mobile (iOS + Android) (M)
- [ ] `T15.3.3` Testing en browsers (Chrome, Safari, Firefox) (S)
- [ ] `T15.3.4` Documentar bugs encontrados (M)
- [ ] `T15.3.5` Fix de bugs críticos (L)

**Estimación total:** 1 semana

---

## ÉPICA 16: Deployment y Go-Live
**Prioridad:** P0 | **Duración:** 3 días | **Sprint:** 7

### Historia 16.1: Configuración de Producción
**Como** DevOps  
**Quiero** environment de producción configurado  
**Para** lanzar la aplicación

**Criterios de aceptación:**
- ✅ Branch main apunta a producción
- ✅ Variables de entorno configuradas
- ✅ Custom domain configurado
- ✅ SSL habilitado
- ✅ Monitoring habilitado

**Tareas técnicas:**
- [ ] `T16.1.1` Configurar Amplify Hosting para main branch (S)
- [ ] `T16.1.2` Configurar variables de entorno de producción (S)
- [ ] `T16.1.3` Configurar custom domain (ej: app.hatomi.com) (S)
- [ ] `T16.1.4` Verificar SSL certificate (XS)
- [ ] `T16.1.5` Configurar CloudWatch alarms (S)
- [ ] `T16.1.6` Configurar error tracking (Sentry) (S)

**Estimación total:** 3 días

---

### Historia 16.2: Datos de Demo
**Como** usuario nuevo  
**Quiero** ver datos de ejemplo  
**Para** entender cómo funciona

**Criterios de aceptación:**
- ✅ Script de seed con datos realistas
- ✅ 3 fincas, 50 animales, 200 eventos
- ✅ Opcional: activar automáticamente para nuevas empresas

**Tareas técnicas:**
- [ ] `T16.2.1` Crear script seed-demo-data.ts (M)
- [ ] `T16.2.2` Generar 50 animales con datos realistas (S)
- [ ] `T16.2.3` Generar eventos históricos (S)
- [ ] `T16.2.4` Documentar cómo ejecutar seed (XS)

**Estimación total:** 2 días

---

### Historia 16.3: Documentación
**Como** usuario  
**Quiero** documentación de uso  
**Para** aprender a usar la plataforma

**Criterios de aceptación:**
- ✅ README actualizado
- ✅ Guía de inicio rápido
- ✅ FAQs
- ✅ Video tutorial (opcional)

**Tareas técnicas:**
- [ ] `T16.3.1` Actualizar README.md (S)
- [ ] `T16.3.2` Crear docs/quick-start.md (S)
- [ ] `T16.3.3` Crear docs/faq.md (S)
- [ ] `T16.3.4` Screenshots de principales pantallas (S)

**Estimación total:** 2 días

---

## Resumen de Estimaciones

| Épica | Duración | Sprint | Prioridad |
|-------|----------|--------|-----------|
| 1. Setup e Infraestructura | 1 semana | Sprint 0 | P0 |
| 2. Autenticación y Autorización | 2 semanas | Sprint 1 | P0 |
| 3. Multi-tenancy (Empresas) | 1 semana | Sprint 2 | P0 |
| 4. Fincas y Ubicaciones | 1 semana | Sprint 2 | P0 |
| 5. Módulo de Animales | 2 semanas | Sprint 3 | P0 |
| 6. Movimientos de Animales | 1 semana | Sprint 3 | P0 |
| 7. Eventos Sanitarios | 1 semana | Sprint 4 | P1 |
| 8. Eventos Reproductivos | 1 semana | Sprint 4 | P1 |
| 9. Pesajes | 3 días | Sprint 4 | P1 |
| 10. Producción de Leche | 1 semana | Sprint 6 | P2 |
| 11. Dashboard | 1 semana | Sprint 5 | P1 |
| 12. Alertas | 1 semana | Sprint 6 | P2 |
| 13. Reportes Básicos | 1 semana | Sprint 6 | P2 |
| 14. UI/UX Polish | 1 semana | Sprint 5 | P1 |
| 15. Testing y QA | 1 semana | Sprint 7 | P1 |
| 16. Deployment | 3 días | Sprint 7 | P0 |

**Total:** ~13 semanas (3 meses) con equipo de 2-3 desarrolladores

---

## MVP Mínimo (si hay que reducir scope)

Si el tiempo/presupuesto es limitado, el **MVP mínimo viable** incluiría:

**Debe tener (P0):**
1. ✅ Setup + Infraestructura
2. ✅ Autenticación básica (sin roles complejos)
3. ✅ Empresas (multi-tenancy básico)
4. ✅ Fincas
5. ✅ Animales (CRUD básico)
6. ✅ Eventos Sanitarios (solo vacunación)
7. ✅ Movimientos simples
8. ✅ Dashboard básico

**Puede postponerse (P2-P3):**
- ❌ Vaqueras (usar solo finca)
- ❌ Rebaños
- ❌ Hierros
- ❌ Eventos reproductivos complejos
- ❌ Producción de leche
- ❌ Alertas automáticas
- ❌ Reportes avanzados
- ❌ Pesajes con gráficos

**MVP Reducido:** ~7 semanas (1.5 meses)

---

## Próximos Pasos

**Fase de Planificación:**
1. ✅ Revisar y aprobar este backlog
2. ⬜ Asignar desarrolladores a épicas
3. ⬜ Setup de herramientas (Jira, GitHub Projects, etc)
4. ⬜ Kickoff meeting

**Sprint 0 (esta semana):**
1. ⬜ Ejecutar todas las historias de Épica 1
2. ⬜ Daily standups
3. ⬜ Demo al final del sprint

¿Quieres que ahora:
1. **Comience a implementar Sprint 0** (setup del proyecto)?
2. **Cree un GitHub Project** con este backlog?
3. **Refine alguna épica específica** con más detalle?
4. **Genere estimaciones en story points** en vez de días?
