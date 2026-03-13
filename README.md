# Hatomi - Plataforma de Gestión Ganadera Premium

Plataforma moderna de gestión ganadera con enfoque mobile-first. Trazabilidad completa, gestión de eventos sanitarios y reproductivos, producción de leche y alertas inteligentes.

## 🚀 Stack Tecnológico

- **Frontend:** Next.js 14 (App Router) + TypeScript
- **Backend:** AWS Amplify Gen 2
- **Database:** DynamoDB
- **Auth:** AWS Cognito
- **Storage:** AWS S3
- **UI:** TailwindCSS + shadcn/ui
- **State:** React Query + Zustand
- **Deployment:** AWS Amplify Hosting

## 📋 Requisitos Previos

- Node.js 18+ y npm 9+
- AWS Account
- Git

## 🛠️ Instalación

```bash
# Clonar repositorio
git clone https://github.com/orlos/hatomi-app.git
cd hatomi-app

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env.local

# Iniciar sandbox de Amplify
npm run ampx:sandbox

# En otra terminal, iniciar desarrollo
npm run dev
```

La aplicación estará disponible en [http://localhost:3000](http://localhost:3000)

## 📁 Estructura del Proyecto

```
hatomi-app/
├── amplify/              # Backend Amplify Gen 2
│   ├── auth/            # Configuración de Cognito
│   ├── data/            # GraphQL schema (DynamoDB)
│   ├── storage/         # S3 buckets
│   └── backend.ts       # Backend definition
├── src/
│   ├── app/             # Next.js App Router
│   │   ├── (auth)/     # Páginas de autenticación
│   │   └── (dashboard)/ # Páginas de la aplicación
│   ├── features/        # Módulos por dominio
│   ├── shared/          # Código compartido
│   │   ├── components/ # UI components
│   │   ├── hooks/      # Custom hooks
│   │   └── utils/      # Utilidades
│   ├── lib/            # Configuración de librerías
│   └── providers/      # React Context Providers
└── public/             # Assets estáticos
```

## 🎯 Características Principales

### MVP (Fase 1)
- ✅ Autenticación con Cognito
- ✅ Multi-tenancy (empresas)
- ✅ Gestión de fincas y vaqueras
- ✅ CRUD de animales (bovinos)
- ✅ Registro de eventos sanitarios
- ✅ Registro de eventos reproductivos
- ✅ Dashboard con métricas
- ✅ Navegación mobile-first

### Roadmap
- 🔄 Producción de leche
- 🔄 Sistema de alertas
- 🔄 Reportes avanzados
- 🔄 Multi-especie (búfalos, cabras, equinos)
- 🔄 Aplicación móvil nativa

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Type checking
npm run type-check
```

## 📦 Build y Deploy

```bash
# Build de producción
npm run build

# Deploy a Amplify (automático en merge a main)
git push origin main
```

## 📖 Documentación Adicional

- [PRD.md](./PRD.md) - Product Requirements Document
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Arquitectura técnica
- [DOMAIN_MODEL.md](./DOMAIN_MODEL.md) - Modelo de datos
- [UX_DESIGN.md](./UX_DESIGN.md) - Diseño de UX
- [DYNAMODB_STRATEGY.md](./DYNAMODB_STRATEGY.md) - Estrategia de persistencia
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Estructura del proyecto
- [BACKLOG.md](./BACKLOG.md) - Backlog técnico

## 🤝 Contribución

Este proyecto sigue la metodología Scrum con sprints de 2 semanas. Ver [BACKLOG.md](./BACKLOG.md) para el plan de trabajo.

## 📄 Licencia

Propietario - Todos los derechos reservados

## 👥 Equipo

Desarrollado por el equipo de Hatomi

---

**Versión:** 0.1.0  
**Última actualización:** Marzo 11, 2026
