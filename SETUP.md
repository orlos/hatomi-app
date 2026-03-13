# 🚀 Guía de Setup - Hatomi

Esta guía te llevará paso a paso para tener el proyecto corriendo localmente.

## ✅ Pre-requisitos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js 18+** - [Descargar aquí](https://nodejs.org/)
- **npm 9+** (viene con Node.js)
- **Git** - [Descargar aquí](https://git-scm.com/)
- **Cuenta de AWS** - [Crear cuenta gratuita](https://aws.amazon.com/free/)

## 📦 Paso 1: Instalar Dependencias

```bash
# Instalar todas las dependencias del proyecto
npm install
```

Esto instalará:
- Next.js 14 con App Router
- React 18
- TypeScript
- TailwindCSS + shadcn/ui
- AWS Amplify Gen 2
- React Query
- Y todas las demás dependencias

⏱️ **Tiempo estimado:** 2-3 minutos

## 🔧 Paso 2: Configurar Variables de Entorno

```bash
# Copiar el archivo de ejemplo
cp .env.example .env.local
```

El archivo `.env.local` contendrá las variables de entorno. Por ahora no necesitas modificar nada, Amplify generará automáticamente la configuración.

## ☁️ Paso 3: Iniciar Amplify Sandbox

El sandbox de Amplify crea un entorno de desarrollo personal en AWS:

```bash
# Iniciar el sandbox (mantener esta terminal abierta)
npm run ampx:sandbox
```

La primera vez que ejecutes esto:
1. Te pedirá autenticarte con AWS
2. Creará los recursos en tu cuenta (Cognito, DynamoDB, S3)
3. Generará el archivo `amplify_outputs.json` con la configuración

⏱️ **Tiempo estimado:** 5-10 minutos la primera vez

**⚠️ Importante:** Mantén esta terminal abierta. El sandbox se ejecuta en tiempo real y sincroniza cambios automáticamente.

## 🎨 Paso 4: Instalar shadcn/ui Components

Abre una **nueva terminal** (la anterior debe seguir corriendo) y ejecuta:

```bash
# Instalar los componentes UI que ya usamos
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
npx shadcn-ui@latest add badge

# Cuando te pregunte, acepta los defaults (Enter)
```

⏱️ **Tiempo estimado:** 1 minuto

## 🚀 Paso 5: Iniciar el Servidor de Desarrollo

En la misma terminal del paso anterior:

```bash
npm run dev
```

Esto iniciará Next.js en modo desarrollo.

⏱️ **Tiempo estimado:** 30 segundos

## ✨ Paso 6: Abrir la Aplicación

Abre tu navegador y ve a:

```
http://localhost:3000
```

Deberías ver la pantalla de login de Hatomi.

## 🧪 Paso 7: Verificar que Todo Funciona

### Opción A: Registro Manual
1. Haz clic en "Regístrate"
2. Completa el formulario
3. Verifica tu email
4. Inicia sesión

### Opción B: Crear Usuario Directamente en Cognito

```bash
# En otra terminal, ejecuta:
aws cognito-idp admin-create-user \
  --user-pool-id <TU_USER_POOL_ID> \
  --username test@hatomi.com \
  --user-attributes Name=email,Value=test@hatomi.com Name=email_verified,Value=true \
  --temporary-password TempPass123! \
  --message-action SUPPRESS
```

Reemplaza `<TU_USER_POOL_ID>` con el ID que aparece en `amplify_outputs.json`.

## 📱 Paso 8: Probar en Móvil

Para probar en tu teléfono:

1. **Encuentra tu IP local:**
   ```bash
   # En Mac/Linux:
   ifconfig | grep "inet " | grep -v 127.0.0.1
   
   # En Windows:
   ipconfig
   ```

2. **Actualiza Next.js para permitir conexiones externas:**
   ```json
   // En package.json, cambia:
   "dev": "next dev -H 0.0.0.0"
   ```

3. **Reinicia el servidor** (`npm run dev`)

4. **Abre en tu móvil:**
   ```
   http://<TU_IP>:3000
   ```

   Ejemplo: `http://192.168.1.100:3000`

5. Ambos dispositivos deben estar en la **misma red WiFi**

## 🐛 Troubleshooting

### Error: "Module not found: Can't resolve '@aws-amplify/backend'"

```bash
npm install --save-dev @aws-amplify/backend @aws-amplify/backend-cli
```

### Error: "Amplify configuration not found"

Asegúrate de que el sandbox esté corriendo (`npm run ampx:sandbox`) y que se haya generado `amplify_outputs.json`.

### Error: "Port 3000 already in use"

```bash
# Matar el proceso en el puerto 3000
npx kill-port 3000

# O usar otro puerto
npm run dev -- -p 3001
```

### La aplicación se ve sin estilos

```bash
# Reinstalar TailwindCSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### El sandbox no arranca

```bash
# Verificar que estás autenticado en AWS
aws configure

# O usar el CLI de Amplify
npx amplify configure
```

## 📚 Siguientes Pasos

Una vez que tengas todo corriendo:

1. **Revisa el código:**
   - `src/app/(dashboard)/dashboard/page.tsx` - Dashboard principal
   - `src/app/(dashboard)/animals/page.tsx` - Lista de animales
   - `src/shared/components/layout/navigation.tsx` - Navegación

2. **Prueba la navegación:**
   - Dashboard (home)
   - Animales
   - Eventos
   - Fincas
   - Configuración

3. **Explora Amplify Studio:**
   ```bash
   npx amplify console
   ```

4. **Revisa los documentos:**
   - [BACKLOG.md](./BACKLOG.md) - Próximas tareas
   - [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Estructura del código
   - [DYNAMODB_STRATEGY.md](./DYNAMODB_STRATEGY.md) - Base de datos

## 🎓 Recursos de Aprendizaje

- **Next.js:** https://nextjs.org/docs
- **Amplify Gen 2:** https://docs.amplify.aws/gen2/
- **React Query:** https://tanstack.com/query/latest
- **TailwindCSS:** https://tailwindcss.com/docs
- **shadcn/ui:** https://ui.shadcn.com/

## ❓ ¿Necesitas Ayuda?

Si tienes problemas, revisa:
1. Los logs en la terminal donde corre `npm run dev`
2. Los logs en la terminal donde corre `npm run ampx:sandbox`
3. La consola del navegador (F12 → Console)

---

**¡Listo!** 🎉 Ahora tienes Hatomi corriendo localmente.
