# Estrategia de Persistencia DynamoDB - Hatomi
## Single-Table Design para Plataforma Ganadera

**Versión:** 1.0  
**Fecha:** Marzo 11, 2026  
**Base de datos:** Amazon DynamoDB con AWS Amplify Gen 2

---

## Resumen Ejecutivo

Hatomi usa **single-table design** en DynamoDB para optimizar performance, reducir costos y permitir escalabilidad ilimitada. Todas las entidades coexisten en una sola tabla con particionamiento inteligente por `companyId` para multi-tenancy.

### ¿Por Qué Single-Table Design?

**Ventajas:**
✅ **Performance:** Una sola query puede obtener entidades relacionadas (animal + eventos)  
✅ **Costo:** Menos RCU/WCU al obtener datos relacionados en un solo request  
✅ **Transacciones:** Operaciones atómicas entre entidades relacionadas  
✅ **Escalabilidad:** No hay límites de joins como en SQL  
✅ **Amplify-friendly:** Amplify Data genera este patrón automáticamente  

**Desventajas:**
⚠️ **Complejidad inicial:** Requiere pensar en access patterns desde el inicio  
⚠️ **Difícil de consultar ad-hoc:** No es SQL, no hay SELECT * FROM animales WHERE ...  

---

## 1. Estructura de Tablas

### Tabla Principal: `HatomiData`

**Una sola tabla para todas las entidades, con estructura genérica:**

| Atributo | Tipo | Descripción |
|----------|------|-------------|
| **PK** | String | Partition Key (clave de particionamiento) |
| **SK** | String | Sort Key (clave de ordenamiento) |
| **GSI1PK** | String | Global Secondary Index 1 - Partition Key |
| **GSI1SK** | String | Global Secondary Index 1 - Sort Key |
| **GSI2PK** | String | Global Secondary Index 2 - Partition Key |
| **GSI2SK** | String | Global Secondary Index 2 - Sort Key |
| **GSI3PK** | String | Global Secondary Index 3 - Partition Key |
| **GSI3SK** | String | Global Secondary Index 3 - Sort Key |
| **GSI4PK** | String | Global Secondary Index 4 - Partition Key (opcional) |
| **GSI4SK** | String | Global Secondary Index 4 - Sort Key (opcional) |
| **entityType** | String | Tipo de entidad: "Animal", "Event", "Farm", etc. |
| **companyId** | String | ID de la empresa (multi-tenancy) |
| **data** | Map | Atributos específicos de la entidad (JSON) |
| **createdAt** | String | ISO 8601 timestamp |
| **updatedAt** | String | ISO 8601 timestamp |
| **ttl** | Number | Time to Live (epoch) para auto-delete (opcional) |

**Configuración de la tabla:**

```typescript
Table: HatomiData
├─ Partition Key: PK (String)
├─ Sort Key: SK (String)
├─ Billing Mode: PAY_PER_REQUEST (on-demand)
├─ Point-in-time Recovery: Enabled
├─ Encryption: AWS managed key
└─ Stream: New and old images (para triggers/sync)
```

**Índices Secundarios Globales (GSI):**

```
GSI1: GSI1PK (PK) + GSI1SK (SK)
├─ Projection: ALL
└─ Propósito: Búsquedas por identificador, queries cross-entity

GSI2: GSI2PK (PK) + GSI2SK (SK)
├─ Projection: ALL
└─ Propósito: Búsquedas por farm, pasture, status

GSI3: GSI3PK (PK) + GSI3SK (SK)
├─ Projection: ALL
└─ Propósito: Búsquedas por fecha, eventos cronológicos

GSI4: GSI4PK (PK) + GSI4SK (SK) [Opcional]
├─ Projection: KEYS_ONLY (más económico)
└─ Propósito: Alertas, inventory low stock
```

---

## 2. Claves Primarias (PK/SK Patterns)

### Patrón de Nomenclatura

**Formato:** `ENTITY_TYPE#identifier`

**Ejemplos:**
```
COMPANY#c123abc
FARM#f456def
ANIMAL#a789ghi
EVENT#e012jkl
USER#u345mno
```

### Estrategia por Entidad

#### 2.1 Company (Empresa)

```
PK: COMPANY#<companyId>
SK: METADATA

Ejemplo:
PK: COMPANY#c123abc
SK: METADATA
```

**Atributos en `data`:**
```json
{
  "name": "Hacienda El Roble",
  "slug": "hacienda-el-roble",
  "plan": "premium",
  "isActive": true,
  "logoUrl": "s3://...",
  "email": "info@elroble.com"
}
```

---

#### 2.2 Farm (Finca)

```
PK: COMPANY#<companyId>
SK: FARM#<farmId>

Ejemplo:
PK: COMPANY#c123abc
SK: FARM#f456def
```

**Permite query:**
- Todas las fincas de una empresa: `Query(PK = COMPANY#c123abc, SK begins_with FARM#)`

---

#### 2.3 Pasture (Vaquera)

```
PK: FARM#<farmId>
SK: PASTURE#<pastureId>

Ejemplo:
PK: FARM#f456def
SK: PASTURE#p789ghi
```

**Permite query:**
- Todas las vaqueras de una finca: `Query(PK = FARM#f456def, SK begins_with PASTURE#)`

**GSI1 para búsqueda por company:**
```
GSI1PK: COMPANY#<companyId>
GSI1SK: PASTURE#<pastureId>
```

---

#### 2.4 Herd (Rebaño)

```
PK: COMPANY#<companyId>
SK: HERD#<herdId>

Ejemplo:
PK: COMPANY#c123abc
SK: HERD#h012jkl
```

---

#### 2.5 Animal (Estado Actual)

**Opción A: Partition por Company (Recomendado para <1000 animales/empresa)**

```
PK: COMPANY#<companyId>
SK: ANIMAL#<animalId>

Ejemplo:
PK: COMPANY#c123abc
SK: ANIMAL#a345mno
```

**Opción B: Partition por Farm (Recomendado para >1000 animales/empresa)**

```
PK: FARM#<farmId>
SK: ANIMAL#<animalId>

GSI1PK: COMPANY#<companyId>
GSI1SK: ANIMAL#<animalId>

Ejemplo:
PK: FARM#f456def
SK: ANIMAL#a345mno

GSI1PK: COMPANY#c123abc
GSI1SK: ANIMAL#a345mno
```

**Para MVP, usar Opción A** (más simple). Migrar a Opción B si escala.

**Atributos clave en `data`:**
```json
{
  "identifier": "ARG-001",
  "name": "Margarita",
  "species": "bovine",
  "breed": "Holstein",
  "sex": "female",
  "birthDate": "2024-01-15",
  "currentFarmId": "f456def",
  "currentPastureId": "p789ghi",
  "currentHerdId": "h012jkl",
  "status": "active",
  "isPregnant": true,
  "daysOpen": 30,
  "currentWeight": 480,
  "photos": ["s3://..."],
  "totalEvents": 47
}
```

**GSIs para Animal:**

```
GSI1PK: IDENTIFIER#<identifier>
GSI1SK: COMPANY#<companyId>
→ Búsqueda por arete/identificador único

GSI2PK: FARM#<currentFarmId>
GSI2SK: STATUS#<status>#ANIMAL#<animalId>
→ Animales por finca y status

GSI3PK: PASTURE#<currentPastureId>
GSI3SK: ANIMAL#<animalId>
→ Animales por vaquera (ubicación actual)

GSI4PK: HERD#<currentHerdId>
GSI4SK: ANIMAL#<animalId>
→ Animales por rebaño
```

---

#### 2.6 Events (Historial de Eventos)

**Todos los eventos siguen el mismo patrón:**

```
PK: ANIMAL#<animalId>
SK: EVENT#<date>#<eventId>

Ejemplo para evento sanitario:
PK: ANIMAL#a345mno
SK: EVENT#2026-03-11T10:30:00.000Z#e678pqr

Ejemplo para evento reproductivo:
PK: ANIMAL#a345mno
SK: EVENT#2026-03-10T14:00:00.000Z#e901stu
```

**Ventajas:**
- Todos los eventos de un animal en una query
- Ordenados cronológicamente automáticamente por SK
- Trazabilidad completa

**Atributos en `data`:**
```json
{
  "eventType": "sanitary" | "reproductive" | "production" | "movement" | "disposal",
  "subType": "vaccination" | "service" | "weighing" | ...,
  "date": "2026-03-11T10:30:00.000Z",
  "companyId": "c123abc",
  "animalId": "a345mno",
  "farmId": "f456def",
  
  // Detalles específicos del evento
  "details": {
    "productName": "Antiaftosa",
    "dose": 2,
    "doseUnit": "ml",
    "route": "subcutaneous",
    ...
  },
  
  "registeredBy": "u567vwx",
  "notes": "Todo normal"
}
```

**GSIs para Events:**

```
GSI1PK: COMPANY#<companyId>
GSI1SK: EVENT#<eventType>#<date>
→ Todos los eventos de la empresa por tipo y fecha

GSI2PK: FARM#<farmId>
GSI2SK: EVENT#<date>
→ Eventos por finca y fecha

GSI3PK: EVENT_TYPE#<eventType>
GSI3SK: DATE#<date>#COMPANY#<companyId>
→ Todos los eventos del mismo tipo (ej: todas las vacunaciones)
```

---

#### 2.7 InventoryItem

```
PK: COMPANY#<companyId>
SK: INVENTORY#<inventoryItemId>

Ejemplo:
PK: COMPANY#c123abc
SK: INVENTORY#i789xyz
```

**GSI para stock bajo:**
```
GSI4PK: LOW_STOCK#<companyId>
GSI4SK: ITEM#<inventoryItemId>
→ Solo se indexa si currentStock <= minStock (sparse index)
```

---

#### 2.8 InventoryTransaction

```
PK: INVENTORY#<inventoryItemId>
SK: TRANSACTION#<date>#<transactionId>

Ejemplo:
PK: INVENTORY#i789xyz
SK: TRANSACTION#2026-03-11T10:00:00.000Z#t123abc
```

**Permite query:**
- Historial de transacciones de un item ordenado por fecha

---

#### 2.9 Task

```
PK: COMPANY#<companyId>
SK: TASK#<taskId>

Ejemplo:
PK: COMPANY#c123abc
SK: TASK#t456def
```

**GSIs para Tasks:**

```
GSI1PK: ASSIGNED#<userId>
GSI1SK: STATUS#<status>#DUE#<dueDate>
→ Tareas asignadas a un usuario, ordenadas por status y fecha

GSI2PK: STATUS#<status>
GSI2SK: DUE#<dueDate>#COMPANY#<companyId>
→ Todas las tareas pendientes en orden de vencimiento
```

---

#### 2.10 Alert

```
PK: COMPANY#<companyId>
SK: ALERT#<triggeredAt>#<alertId>

Ejemplo:
PK: COMPANY#c123abc
SK: ALERT#2026-03-11T08:00:00.000Z#al789ghi
```

**GSIs para Alerts:**

```
GSI1PK: STATUS#<status>
GSI1SK: SEVERITY#<severity>#DATE#<triggeredAt>
→ Alertas activas por severidad

GSI2PK: USER#<userId>#STATUS#<status>
GSI2SK: DATE#<triggeredAt>
→ Alertas específicas para un usuario
```

---

## 3. Índices Secundarios Globales (GSI)

### GSI1: Búsqueda por Identificador y Queries Cross-Entity

**Configuración:**
```
GSI1PK (Partition Key)
GSI1SK (Sort Key)
Projection: ALL
```

**Casos de uso:**

**1. Buscar animal por identificador único:**
```
GSI1PK: IDENTIFIER#ARG-001
GSI1SK: COMPANY#c123abc

→ Encuentra el animal ARG-001 en la empresa c123abc
```

**2. Listar todos los animales de una empresa:**
```
GSI1PK: COMPANY#c123abc
GSI1SK: begins_with(ANIMAL#)

→ Retorna todos los animales de la empresa
```

**3. Eventos de la empresa por tipo:**
```
GSI1PK: COMPANY#c123abc
GSI1SK: EVENT#vaccination#2026-03

→ Todas las vacunaciones de marzo 2026
```

**4. Usuarios de una empresa:**
```
GSI1PK: COMPANY#c123abc
GSI1SK: USER#<userId>

→ Relación CompanyUser
```

---

### GSI2: Búsqueda por Farm, Pasture, Status

**Configuración:**
```
GSI2PK (Partition Key)
GSI2SK (Sort Key)
Projection: ALL
```

**Casos de uso:**

**1. Animales de una finca:**
```
GSI2PK: FARM#f456def
GSI2SK: STATUS#active#ANIMAL#

→ Animales activos de la finca f456def
```

**2. Animales de una vaquera:**
```
GSI2PK: PASTURE#p789ghi
GSI2SK: ANIMAL#

→ Animales en la vaquera p789ghi
```

**3. Eventos de una finca por fecha:**
```
GSI2PK: FARM#f456def
GSI2SK: EVENT#2026-03

→ Eventos de marzo 2026 en la finca
```

**4. Animales por rebaño:**
```
GSI2PK: HERD#h012jkl
GSI2SK: ANIMAL#

→ Animales del rebaño h012jkl
```

---

### GSI3: Búsqueda Temporal y Eventos Cronológicos

**Configuración:**
```
GSI3PK (Partition Key)
GSI3SK (Sort Key)
Projection: ALL
```

**Casos de uso:**

**1. Eventos globales por tipo y fecha:**
```
GSI3PK: EVENT_TYPE#vaccination
GSI3SK: DATE#2026-03-11#COMPANY#c123abc

→ Todas las vacunaciones del día por empresa
```

**2. Partos estimados próximos:**
```
GSI3PK: EXPECTED_CALVING
GSI3SK: DATE#2026-03-15

→ Animales con parto estimado para el 15 de marzo
```

**3. Animales con tiempo de retiro activo:**
```
GSI3PK: WITHDRAWAL_ACTIVE
GSI3SK: END_DATE#2026-03-20#ANIMAL#a345mno

→ Animales cuyo tiempo de retiro termina el 20 de marzo
```

---

### GSI4: Alertas, Stock Bajo, Queries Especiales (Sparse Index)

**Configuración:**
```
GSI4PK (Partition Key)
GSI4SK (Sort Key)
Projection: KEYS_ONLY (más económico)
```

**Casos de uso:**

**1. Inventario con stock bajo:**
```
GSI4PK: LOW_STOCK#c123abc
GSI4SK: ITEM#i789xyz

→ Solo se indexa si currentStock <= minStock
→ Ahorra en storage del índice
```

**2. Animales con alertas activas:**
```
GSI4PK: HAS_ALERT#c123abc
GSI4SK: ANIMAL#a345mno

→ Solo animales con alertas pendientes
```

**3. Vacas con días abiertos altos:**
```
GSI4PK: HIGH_DAYS_OPEN#c123abc
GSI4SK: DAYS#120#ANIMAL#a345mno

→ Solo hembras con >90 días abiertos
```

**Sparse Index:** Solo se crean entradas cuando se cumple la condición, ahorrando costos.

---

## 4. Modelado Multi-Empresa

### Estrategia: Pool-Based Tenancy

**Todas las empresas comparten la misma tabla**, pero con aislamiento garantizado mediante:

1. **`companyId` en PK o atributos**
2. **Authorization rules en Amplify Data**
3. **GSIs que incluyen companyId**

### Aislamiento a Nivel de Query

```typescript
// Amplify Data aplica filtro automáticamente
const animals = await client.models.Animal.list({
  // companyId se inyecta automáticamente desde el token del usuario
  filter: { companyId: { eq: currentUser.companyId } }
})

// Query interna a DynamoDB:
Query({
  TableName: 'HatomiData',
  KeyConditionExpression: 'PK = :pk AND begins_with(SK, :sk)',
  ExpressionAttributeValues: {
    ':pk': 'COMPANY#c123abc',
    ':sk': 'ANIMAL#'
  }
})
```

### Prevención de Cross-Tenant Access

**1. En Authorization Rules (Amplify Data):**
```typescript
Animal: a.model({ ... })
  .authorization(allow => [
    allow.ownerDefinedIn('companyId') // ← Crucial
  ])
```

**2. En Lambda Functions:**
```typescript
export const handler = async (event) => {
  const { companyId } = event.identity // Extraído del JWT
  
  // SIEMPRE validar companyId
  if (!companyId) {
    throw new Error('Unauthorized: No company access')
  }
  
  // Query solo con companyId del usuario
  const result = await dynamodb.query({
    TableName: 'HatomiData',
    KeyConditionExpression: 'PK = :pk',
    ExpressionAttributeValues: {
      ':pk': `COMPANY#${companyId}`
    }
  })
  
  return result.Items
}
```

**3. Defense in Depth:**
```typescript
// Frontend también valida (aunque backend es la fuente de verdad)
const userCompanyId = useCurrentCompany()

if (!userCompanyId) {
  return <Unauthorized />
}
```

---

## 5. Modelado de Animales por Finca, Rebaño y Estado

### 5.1 Animales por Finca

**Query principal:**
```typescript
// PK directo (si partition por company)
Query({
  KeyConditionExpression: 'PK = :pk AND begins_with(SK, :sk)',
  ExpressionAttributeValues: {
    ':pk': 'COMPANY#c123abc',
    ':sk': 'ANIMAL#'
  },
  FilterExpression: 'data.currentFarmId = :farmId',
  ExpressionAttributeValues: {
    ':farmId': 'f456def'
  }
})
```

**Con GSI2 (más eficiente):**
```typescript
Query({
  IndexName: 'GSI2',
  KeyConditionExpression: 'GSI2PK = :gsi2pk AND begins_with(GSI2SK, :gsi2sk)',
  ExpressionAttributeValues: {
    ':gsi2pk': 'FARM#f456def',
    ':gsi2sk': 'ANIMAL#'
  }
})
```

### 5.2 Animales por Rebaño

**Con GSI2:**
```typescript
Query({
  IndexName: 'GSI2',
  KeyConditionExpression: 'GSI2PK = :gsi2pk AND begins_with(GSI2SK, :gsi2sk)',
  ExpressionAttributeValues: {
    ':gsi2pk': 'HERD#h012jkl',
    ':gsi2sk': 'ANIMAL#'
  }
})
```

### 5.3 Animales por Estado

**Opción A: Filter Expression (scan costoso):**
```typescript
// NO RECOMENDADO para producción
Query({
  KeyConditionExpression: 'PK = :pk AND begins_with(SK, :sk)',
  ExpressionAttributeValues: {
    ':pk': 'COMPANY#c123abc',
    ':sk': 'ANIMAL#'
  },
  FilterExpression: '#status = :status',
  ExpressionAttributeNames: { '#status': 'data.status' },
  ExpressionAttributeValues: { ':status': 'active' }
})
```

**Opción B: GSI2 con status en SK (RECOMENDADO):**
```
GSI2PK: COMPANY#c123abc
GSI2SK: STATUS#active#ANIMAL#a345mno
```

```typescript
Query({
  IndexName: 'GSI2',
  KeyConditionExpression: 'GSI2PK = :gsi2pk AND begins_with(GSI2SK, :gsi2sk)',
  ExpressionAttributeValues: {
    ':gsi2pk': 'COMPANY#c123abc',
    ':gsi2sk': 'STATUS#active#'
  }
})
```

### 5.4 Animales por Múltiples Criterios

**Ejemplo: Animales activos en una finca específica**

```typescript
// Usar GSI2
Query({
  IndexName: 'GSI2',
  KeyConditionExpression: 'GSI2PK = :gsi2pk AND begins_with(GSI2SK, :gsi2sk)',
  ExpressionAttributeValues: {
    ':gsi2pk': 'FARM#f456def',
    ':gsi2sk': 'STATUS#active#'
  }
})

// O con filter
Query({
  IndexName: 'GSI2',
  KeyConditionExpression: 'GSI2PK = :gsi2pk',
  ExpressionAttributeValues: { ':gsi2pk': 'FARM#f456def' },
  FilterExpression: '#status = :status',
  ExpressionAttributeNames: { '#status': 'data.status' },
  ExpressionAttributeValues: { ':status': 'active' }
})
```

---

## 6. Modelado de Historial de Eventos

### Estrategia: Event Sourcing Parcial

**Todos los eventos del animal en una partition:**

```
PK: ANIMAL#a345mno
SK: EVENT#2026-03-11T10:30:00.000Z#e678pqr
SK: EVENT#2026-03-10T14:00:00.000Z#e901stu
SK: EVENT#2026-03-05T09:15:00.000Z#e234vwx
```

### 6.1 Obtener Todo el Historial de un Animal

```typescript
const response = await dynamodb.query({
  TableName: 'HatomiData',
  KeyConditionExpression: 'PK = :pk AND begins_with(SK, :sk)',
  ExpressionAttributeValues: {
    ':pk': 'ANIMAL#a345mno',
    ':sk': 'EVENT#'
  },
  ScanIndexForward: false // Orden descendente (más recientes primero)
})

// Retorna todos los eventos ordenados cronológicamente
```

**Con paginación:**
```typescript
const response = await dynamodb.query({
  TableName: 'HatomiData',
  KeyConditionExpression: 'PK = :pk AND begins_with(SK, :sk)',
  ExpressionAttributeValues: {
    ':pk': 'ANIMAL#a345mno',
    ':sk': 'EVENT#'
  },
  Limit: 20,
  ExclusiveStartKey: lastEvaluatedKey, // Para página siguiente
  ScanIndexForward: false
})
```

### 6.2 Filtrar Eventos por Tipo

**Incluir tipo en SK:**
```
SK: EVENT#vaccination#2026-03-11T10:30:00.000Z#e678pqr
SK: EVENT#reproduction#2026-03-10T14:00:00.000Z#e901stu
```

```typescript
// Obtener solo vacunaciones
const response = await dynamodb.query({
  KeyConditionExpression: 'PK = :pk AND begins_with(SK, :sk)',
  ExpressionAttributeValues: {
    ':pk': 'ANIMAL#a345mno',
    ':sk': 'EVENT#vaccination#'
  }
})
```

**O usar FilterExpression:**
```typescript
const response = await dynamodb.query({
  KeyConditionExpression: 'PK = :pk AND begins_with(SK, :sk)',
  ExpressionAttributeValues: {
    ':pk': 'ANIMAL#a345mno',
    ':sk': 'EVENT#'
  },
  FilterExpression: 'data.eventType = :eventType',
  ExpressionAttributeValues: {
    ':eventType': 'vaccination'
  }
})
```

### 6.3 Eventos por Rango de Fechas

```typescript
const response = await dynamodb.query({
  KeyConditionExpression: 'PK = :pk AND SK BETWEEN :start AND :end',
  ExpressionAttributeValues: {
    ':pk': 'ANIMAL#a345mno',
    ':start': 'EVENT#2026-03-01T00:00:00.000Z',
    ':end': 'EVENT#2026-03-31T23:59:59.999Z'
  }
})
```

### 6.4 Eventos Globales de la Empresa

**Usar GSI1:**
```typescript
// Todos los eventos de vacunación de marzo
const response = await dynamodb.query({
  TableName: 'HatomiData',
  IndexName: 'GSI1',
  KeyConditionExpression: 'GSI1PK = :gsi1pk AND begins_with(GSI1SK, :gsi1sk)',
  ExpressionAttributeValues: {
    ':gsi1pk': 'COMPANY#c123abc',
    ':gsi1sk': 'EVENT#vaccination#2026-03'
  }
})
```

### 6.5 Inmutabilidad de Eventos

**IMPORTANTE:** Los eventos **nunca** se actualizan (`UpdateItem`), solo se crean (`PutItem`).

```typescript
// ✅ CORRECTO: Crear evento
await dynamodb.put({
  TableName: 'HatomiData',
  Item: {
    PK: 'ANIMAL#a345mno',
    SK: `EVENT#${new Date().toISOString()}#${eventId}`,
    entityType: 'Event',
    companyId: 'c123abc',
    data: { ... },
    createdAt: new Date().toISOString()
  }
})

// ❌ INCORRECTO: Actualizar evento existente
await dynamodb.update({
  TableName: 'HatomiData',
  Key: { PK: 'ANIMAL#a345mno', SK: 'EVENT#...' },
  UpdateExpression: 'SET data.#dose = :dose',
  // NO HACER ESTO
})
```

**Si hay un error, crear un evento de corrección:**
```typescript
// Evento original (inmutable)
PK: ANIMAL#a345mno
SK: EVENT#2026-03-11T10:30:00.000Z#e678pqr
data: { dose: 2ml, ... } // Error: debió ser 3ml

// Evento de corrección (nuevo)
PK: ANIMAL#a345mno
SK: EVENT#2026-03-11T10:35:00.000Z#e789stu
data: {
  eventType: 'correction',
  originalEventId: 'e678pqr',
  correction: 'La dosis correcta era 3ml, no 2ml'
}
```

---

## 7. Modelado de Producción de Leche

### Estrategia: Events + Aggregate View

**Cada registro de leche es un evento:**

```
PK: ANIMAL#a345mno
SK: EVENT#production#2026-03-11T06:00:00.000Z#e123abc

data: {
  "eventType": "production",
  "subType": "milk_production",
  "date": "2026-03-11T06:00:00.000Z",
  "milkingSession": "AM",
  "milkVolume": 18,
  "milkUnit": "liters",
  "milkQuality": {
    "fatPercentage": 3.8,
    "proteinPercentage": 3.2
  }
}
```

### 7.1 Producción Diaria de un Animal

```typescript
// Todos los ordeños del día
const today = '2026-03-11'
const response = await dynamodb.query({
  KeyConditionExpression: 'PK = :pk AND begins_with(SK, :sk)',
  ExpressionAttributeValues: {
    ':pk': 'ANIMAL#a345mno',
    ':sk': `EVENT#production#${today}`
  }
})

// Sumar milkVolume de todos los items
const totalMilk = response.Items.reduce((sum, item) => {
  return sum + item.data.milkVolume
}, 0)
```

### 7.2 Producción Semanal/Mensual

```typescript
const startDate = '2026-03-01T00:00:00.000Z'
const endDate = '2026-03-31T23:59:59.999Z'

const response = await dynamodb.query({
  KeyConditionExpression: 'PK = :pk AND SK BETWEEN :start AND :end',
  ExpressionAttributeValues: {
    ':pk': 'ANIMAL#a345mno',
    ':start': `EVENT#production#${startDate}`,
    ':end': `EVENT#production#${endDate}`
  },
  FilterExpression: 'data.subType = :subType',
  ExpressionAttributeValues: {
    ':subType': 'milk_production'
  }
})

// Calcular suma total
const totalMilk = response.Items.reduce((sum, item) => {
  return sum + item.data.milkVolume
}, 0)
```

### 7.3 Producción Total de la Finca

**Opción A: Scan de todos los animales (costoso)**

```typescript
// NO RECOMENDADO para producción
const animals = await getAllAnimals(farmId)

for (const animal of animals) {
  const production = await getAnimalProduction(animal.id, startDate, endDate)
  total += production
}
```

**Opción B: Agregación en Lambda (RECOMENDADO)**

```typescript
// Lambda function que corre periódicamente (ej: nightly)
export const aggregateProduction = async () => {
  const animals = await getAllActiveAnimals(companyId)
  
  let farmProduction = {}
  
  for (const animal of animals) {
    const production = await getAnimalProductionLast7Days(animal.id)
    
    if (!farmProduction[animal.currentFarmId]) {
      farmProduction[animal.currentFarmId] = 0
    }
    farmProduction[animal.currentFarmId] += production
  }
  
  // Guardar agregación en DynamoDB
  await dynamodb.put({
    TableName: 'HatomiData',
    Item: {
      PK: `AGGREGATE#production`,
      SK: `FARM#${farmId}#DATE#${today}`,
      data: {
        farmId,
        date: today,
        totalMilk: farmProduction[farmId],
        animalCount: animals.length
      },
      ttl: getEpochPlus90Days() // Auto-delete después de 90 días
    }
  })
}
```

**Query del agregado:**
```typescript
// Mucho más rápido que calcular en tiempo real
const response = await dynamodb.get({
  TableName: 'HatomiData',
  Key: {
    PK: 'AGGREGATE#production',
    SK: `FARM#f456def#DATE#2026-03-11`
  }
})

return response.Item.data.totalMilk
```

### 7.4 Curva de Lactancia

**Obtener toda la producción desde el parto:**

```typescript
// 1. Obtener fecha del último parto
const lastCalving = await getLastEvent(animalId, 'reproductive', 'calving')
const calvingDate = lastCalving.data.date

// 2. Obtener todos los eventos de producción desde el parto
const response = await dynamodb.query({
  KeyConditionExpression: 'PK = :pk AND SK BETWEEN :start AND :end',
  ExpressionAttributeValues: {
    ':pk': `ANIMAL#${animalId}`,
    ':start': `EVENT#production#${calvingDate}`,
    ':end': `EVENT#production#${new Date().toISOString()}`
  }
})

// 3. Agrupar por día y calcular promedio
const dailyProduction = groupByDay(response.Items)

// 4. Retornar datos para gráfico
return {
  labels: dailyProduction.map(d => d.day),
  data: dailyProduction.map(d => d.avgMilk)
}
```

---

## 8. Consultas Frecuentes del Negocio

### 8.1 Dashboard de Inicio

**Métricas necesarias:**
- Total animales activos
- Alertas críticas
- Producción de leche hoy/semana
- Tareas pendientes
- Próximos eventos (partos, vacunas)

**Queries:**

```typescript
// 1. Total animales activos
const animalsResponse = await dynamodb.query({
  IndexName: 'GSI2',
  KeyConditionExpression: 'GSI2PK = :pk AND begins_with(GSI2SK, :sk)',
  ExpressionAttributeValues: {
    ':pk': 'COMPANY#c123abc',
    ':sk': 'STATUS#active#'
  },
  Select: 'COUNT' // Solo contar, no retornar items (más rápido)
})
const totalAnimals = animalsResponse.Count

// 2. Alertas críticas
const alertsResponse = await dynamodb.query({
  KeyConditionExpression: 'PK = :pk AND begins_with(SK, :sk)',
  ExpressionAttributeValues: {
    ':pk': 'COMPANY#c123abc',
    ':sk': 'ALERT#'
  },
  FilterExpression: 'data.#status = :status AND data.severity = :severity',
  ExpressionAttributeNames: { '#status': 'status' },
  ExpressionAttributeValues: {
    ':status': 'active',
    ':severity': 'critical'
  }
})
const criticalAlerts = alertsResponse.Items

// 3. Producción (desde agregado pre-calculado)
const productionResponse = await dynamodb.query({
  KeyConditionExpression: 'PK = :pk AND begins_with(SK, :sk)',
  ExpressionAttributeValues: {
    ':pk': 'AGGREGATE#production',
    ':sk': `COMPANY#c123abc#DATE#${getLast7Days()}`
  }
})
const weeklyProduction = productionResponse.Items.reduce((sum, item) => 
  sum + item.data.totalMilk, 0
)

// 4. Tareas pendientes
const tasksResponse = await dynamodb.query({
  KeyConditionExpression: 'PK = :pk AND begins_with(SK, :sk)',
  ExpressionAttributeValues: {
    ':pk': 'COMPANY#c123abc',
    ':sk': 'TASK#'
  },
  FilterExpression: 'data.#status = :status',
  ExpressionAttributeNames: { '#status': 'status' },
  ExpressionAttributeValues: { ':status': 'pending' }
})
const pendingTasks = tasksResponse.Items

// 5. Partos próximos (desde GSI3)
const calvingsResponse = await dynamodb.query({
  IndexName: 'GSI3',
  KeyConditionExpression: 'GSI3PK = :pk AND GSI3SK BETWEEN :start AND :end',
  ExpressionAttributeValues: {
    ':pk': 'EXPECTED_CALVING',
    ':start': `DATE#${today}`,
    ':end': `DATE#${sevenDaysFromNow}`
  }
})
const upcomingCalvings = calvingsResponse.Items
```

**Optimización:**
- Ejecutar queries en paralelo con `Promise.all()`
- Cachear resultados en React Query (staleTime: 30s)
- Pre-calcular agregados en Lambda nocturno

---

### 8.2 Lista de Animales con Filtros

**Query:** Animales activos de una finca

```typescript
const response = await dynamodb.query({
  IndexName: 'GSI2',
  KeyConditionExpression: 'GSI2PK = :pk AND begins_with(GSI2SK, :sk)',
  ExpressionAttributeValues: {
    ':pk': 'FARM#f456def',
    ':sk': 'STATUS#active#'
  },
  Limit: 50,
  ExclusiveStartKey: lastEvaluatedKey // Paginación
})
```

**Con búsqueda por identificador:**

```typescript
// Usuario escribe "ARG-001"
const response = await dynamodb.query({
  IndexName: 'GSI1',
  KeyConditionExpression: 'GSI1PK = :pk AND GSI1SK = :sk',
  ExpressionAttributeValues: {
    ':pk': 'IDENTIFIER#ARG-001',
    ':sk': 'COMPANY#c123abc'
  }
})

// Retorna el animal inmediatamente (query exacto, no scan)
```

---

### 8.3 Ficha Completa de Animal

**Single Query para animal + eventos recientes:**

```typescript
// Batch Get para obtener animal + eventos
const response = await dynamodb.batchGet({
  RequestItems: {
    'HatomiData': {
      Keys: [
        // Animal
        { PK: 'COMPANY#c123abc', SK: 'ANIMAL#a345mno' },
        
        // También podemos incluir entidades relacionadas
        { PK: 'FARM#f456def', SK: 'PASTURE#p789ghi' },
        { PK: 'COMPANY#c123abc', SK: 'HERD#h012jkl' }
      ]
    }
  }
})

// Eventos recientes (query separado)
const eventsResponse = await dynamodb.query({
  KeyConditionExpression: 'PK = :pk AND begins_with(SK, :sk)',
  ExpressionAttributeValues: {
    ':pk': 'ANIMAL#a345mno',
    ':sk': 'EVENT#'
  },
  Limit: 10,
  ScanIndexForward: false // Más recientes primero
})
```

**O usar TransactGetItems si necesitas consistencia:**

```typescript
const response = await dynamodb.transactGet({
  TransactItems: [
    { Get: { TableName: 'HatomiData', Key: { PK: 'COMPANY#c123abc', SK: 'ANIMAL#a345mno' } } },
    { Get: { TableName: 'HatomiData', Key: { PK: 'FARM#f456def', SK: 'PASTURE#p789ghi' } } }
  ]
})
```

---

### 8.4 Reportes: Animales Vacunados en un Período

```typescript
// Opción A: Query por empresa y fecha (GSI1)
const response = await dynamodb.query({
  IndexName: 'GSI1',
  KeyConditionExpression: 'GSI1PK = :pk AND begins_with(GSI1SK, :sk)',
  ExpressionAttributeValues: {
    ':pk': 'COMPANY#c123abc',
    ':sk': 'EVENT#vaccination#2026-03'
  }
})

// Opción B: Query por tipo de evento (GSI3)
const response = await dynamodb.query({
  IndexName: 'GSI3',
  KeyConditionExpression: 'GSI3PK = :pk AND begins_with(GSI3SK, :sk)',
  ExpressionAttributeValues: {
    ':pk': 'EVENT_TYPE#vaccination',
    ':sk': 'DATE#2026-03#COMPANY#c123abc'
  }
})

// Procesar resultados
const report = response.Items.map(event => ({
  animalId: event.data.animalId,
  date: event.data.date,
  product: event.data.details.productName,
  dose: event.data.details.dose,
  registeredBy: event.data.registeredBy
}))
```

---

### 8.5 Animales con >90 Días Abiertos

**Opción A: Sparse Index (GSI4)**

```typescript
// Pre-requisito: Actualizar GSI4PK/SK cuando daysOpen > 90
// Esto se hace en Lambda trigger o en update del animal

// Query
const response = await dynamodb.query({
  IndexName: 'GSI4',
  KeyConditionExpression: 'GSI4PK = :pk',
  ExpressionAttributeValues: {
    ':pk': 'HIGH_DAYS_OPEN#c123abc'
  }
})

// Retorna solo animales con >90 días abiertos
```

**Opción B: Filter Expression (menos eficiente)**

```typescript
const response = await dynamodb.query({
  KeyConditionExpression: 'PK = :pk AND begins_with(SK, :sk)',
  ExpressionAttributeValues: {
    ':pk': 'COMPANY#c123abc',
    ':sk': 'ANIMAL#'
  },
  FilterExpression: 'data.daysOpen > :days AND data.sex = :sex',
  ExpressionAttributeValues: {
    ':days': 90,
    ':sex': 'female'
  }
})
```

---

### 8.6 Inventario con Stock Bajo

**Sparse Index en GSI4:**

```typescript
// Query
const response = await dynamodb.query({
  IndexName: 'GSI4',
  KeyConditionExpression: 'GSI4PK = :pk',
  ExpressionAttributeValues: {
    ':pk': 'LOW_STOCK#c123abc'
  }
})

// Retorna solo items con currentStock <= minStock
```

**Update que mantiene el sparse index:**

```typescript
// Cuando stock cambia
const updateExpression = 'SET #data.currentStock = :stock'

// Si stock <= minStock, agregar al índice
let gsi4pk = null
let gsi4sk = null

if (newStock <= minStock) {
  gsi4pk = `LOW_STOCK#${companyId}`
  gsi4sk = `ITEM#${itemId}`
  updateExpression += ', GSI4PK = :gsi4pk, GSI4SK = :gsi4sk'
}

// Si stock > minStock, remover del índice
if (newStock > minStock) {
  updateExpression += ' REMOVE GSI4PK, GSI4SK'
}

await dynamodb.update({
  Key: { PK: `COMPANY#${companyId}`, SK: `INVENTORY#${itemId}` },
  UpdateExpression: updateExpression,
  ExpressionAttributeValues: {
    ':stock': newStock,
    ...(gsi4pk && { ':gsi4pk': gsi4pk }),
    ...(gsi4sk && { ':gsi4sk': gsi4sk })
  }
})
```

---

## 9. Cómo Evitar Problemas Comunes en DynamoDB

### 9.1 Hot Partitions (Particiones Calientes)

**Problema:** Una partition key recibe demasiado tráfico (>1000 WCU o >3000 RCU).

**Ejemplo problemático:**
```
PK: COMPANY#c123abc  ← Todos los animales y eventos en una sola partition
```

Si una empresa tiene 10,000 animales y 100,000 eventos, todos están en una partition.

**Soluciones:**

**A. Shard por Farm en vez de Company (para >1000 animales):**
```
PK: FARM#f456def
SK: ANIMAL#a345mno

GSI1PK: COMPANY#c123abc
GSI1SK: FARM#f456def#ANIMAL#a345mno
```

**B. Shard por Time Bucket para eventos:**
```
PK: EVENTS#c123abc#2026-03  ← Por mes
SK: EVENT#2026-03-11T10:30:00.000Z#e678pqr
```

**C. Write Sharding para agregados:**
```typescript
// En vez de escribir a un solo item:
PK: AGGREGATE#production
SK: FARM#f456def#DATE#2026-03-11

// Usar shards:
PK: AGGREGATE#production#SHARD#1
SK: FARM#f456def#DATE#2026-03-11

PK: AGGREGATE#production#SHARD#2
SK: FARM#f456def#DATE#2026-03-11

// ... hasta 10 shards

// Al leer, query todos los shards y sumar
```

---

### 9.2 Large Items (>400KB)

**Problema:** DynamoDB tiene límite de 400KB por item.

**Causas comunes:**
- Animales con 500+ eventos en una sola partition
- Atributos con arrays grandes

**Soluciones:**

**A. No almacenar todos los eventos en el animal:**
```typescript
// ❌ MAL: Guardar eventos dentro del animal
{
  PK: 'COMPANY#c123abc',
  SK: 'ANIMAL#a345mno',
  data: {
    events: [ /* 500 eventos aquí */ ] // ← Puede exceder 400KB
  }
}

// ✅ BIEN: Eventos separados
{
  PK: 'COMPANY#c123abc',
  SK: 'ANIMAL#a345mno',
  data: { /* solo estado actual */ }
}

{
  PK: 'ANIMAL#a345mno',
  SK: 'EVENT#2026-03-11T10:30:00.000Z#e678pqr',
  data: { /* evento 1 */ }
}

{
  PK: 'ANIMAL#a345mno',
  SK: 'EVENT#2026-03-10T14:00:00.000Z#e901stu',
  data: { /* evento 2 */ }
}
```

**B. Comprimir datos grandes:**
```typescript
import { gzip, gunzip } from 'zlib'

// Antes de guardar
const compressed = await gzip(JSON.stringify(largeData))

await dynamodb.put({
  TableName: 'HatomiData',
  Item: {
    PK: '...',
    SK: '...',
    data: compressed.toString('base64'),
    isCompressed: true
  }
})

// Al leer
if (item.isCompressed) {
  const decompressed = await gunzip(Buffer.from(item.data, 'base64'))
  item.data = JSON.parse(decompressed.toString())
}
```

**C. Offload a S3 para datos muy grandes:**
```typescript
// Guardar en S3
const s3Key = `large-data/${companyId}/${animalId}/genealogy.json`
await s3.upload({
  Bucket: 'hatomi-data',
  Key: s3Key,
  Body: JSON.stringify(genealogyTree)
})

// Guardar referencia en DynamoDB
await dynamodb.put({
  TableName: 'HatomiData',
  Item: {
    PK: 'ANIMAL#a345mno',
    SK: 'GENEALOGY',
    s3Key: s3Key
  }
})
```

---

### 9.3 Scan Ineficientes

**Problema:** `Scan` lee toda la tabla (muy costoso y lento).

**❌ MAL:**
```typescript
// Leer todos los animales (scan completo)
const response = await dynamodb.scan({
  TableName: 'HatomiData',
  FilterExpression: 'entityType = :type',
  ExpressionAttributeValues: {
    ':type': 'Animal'
  }
})
// Esto lee TODOS los items de la tabla, incluso eventos, tareas, etc.
```

**✅ BIEN:**
```typescript
// Query con partition key
const response = await dynamodb.query({
  TableName: 'HatomiData',
  KeyConditionExpression: 'PK = :pk AND begins_with(SK, :sk)',
  ExpressionAttributeValues: {
    ':pk': 'COMPANY#c123abc',
    ':sk': 'ANIMAL#'
  }
})
// Solo lee items de la partition COMPANY#c123abc con SK que empieza con ANIMAL#
```

---

### 9.4 GSI Overload (Sobrecarga de Índices)

**Problema:** Usar GSI para queries que cambian frecuentemente causa writes caros.

**Ejemplo problemático:**
```typescript
// Animal se mueve de vaquera cada día
// GSI3PK: PASTURE#p789ghi

// Cada movimiento requiere:
// 1. UpdateItem en tabla principal (1 WCU)
// 2. DeleteItem en GSI3 (1 WCU)
// 3. PutItem en GSI3 (1 WCU)
// Total: 3 WCU por update
```

**Solución:**
- Usar GSI solo para atributos que cambian raramente
- Usar FilterExpression para atributos que cambian frecuentemente

---

### 9.5 Inconsistencias entre GSIs

**Problema:** Los GSIs son **eventually consistent**, puede haber delay de milisegundos.

**Escenario:**
```typescript
// 1. Usuario crea animal
await dynamodb.put({ PK: 'COMPANY#c123', SK: 'ANIMAL#a123', ... })

// 2. Inmediatamente busca por identificador en GSI1
const result = await dynamodb.query({
  IndexName: 'GSI1',
  KeyConditionExpression: 'GSI1PK = :pk',
  ExpressionAttributeValues: { ':pk': 'IDENTIFIER#ARG-001' }
})

// ⚠️ Puede no encontrar el animal porque GSI1 aún no se actualizó
```

**Soluciones:**

**A. Usar tabla principal cuando sea posible:**
```typescript
// En vez de query por GSI inmediatamente después de create
// Retornar el item creado directamente
const animal = await createAnimal(data)
return animal // No necesitas query
```

**B. Retry logic:**
```typescript
async function queryWithRetry(params, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    const result = await dynamodb.query(params)
    if (result.Items.length > 0) return result
    
    await sleep(100 * (i + 1)) // Exponential backoff
  }
  throw new Error('Item not found after retries')
}
```

**C. Optimistic UI:**
```typescript
// Frontend asume que create fue exitoso
setAnimals(prev => [...prev, newAnimal])

// Backend sync en background
createAnimal(newAnimal)
```

---

### 9.6 Costos Inesperados

**Problema:** No monitorear RCU/WCU puede resultar en facturas altas.

**Mejores prácticas:**

**A. Usar On-Demand para MVP:**
```typescript
BillingMode: 'PAY_PER_REQUEST'
// vs
BillingMode: 'PROVISIONED'
```

**B. Implementar caching agresivo:**
```typescript
// React Query con staleTime largo
const { data } = useQuery(['animals', companyId], fetchAnimals, {
  staleTime: 30000, // 30 segundos
  cacheTime: 300000 // 5 minutos
})
```

**C. Batch operations:**
```typescript
// En vez de 50 PutItem (50 WCU)
for (const animal of animals) {
  await dynamodb.put({ ... })
}

// Usar BatchWriteItem (25 WCU)
await dynamodb.batchWrite({
  RequestItems: {
    'HatomiData': animals.map(animal => ({
      PutRequest: { Item: animal }
    }))
  }
})
```

**D. ProjectionExpression:**
```typescript
// En vez de leer todo el item (1 RCU por 4KB)
const response = await dynamodb.get({
  Key: { PK: '...', SK: '...' }
})

// Leer solo campos necesarios (menos RCU)
const response = await dynamodb.get({
  Key: { PK: '...', SK: '...' },
  ProjectionExpression: 'data.identifier, data.#name, data.#status',
  ExpressionAttributeNames: {
    '#name': 'data.name',
    '#status': 'data.status'
  }
})
```

---

### 9.7 No Usar TTL para Limpieza

**Problema:** Datos antiguos que nunca se eliminan consumen storage.

**Solución: Time To Live (TTL)**

```typescript
// Al crear reportes temporales
await dynamodb.put({
  TableName: 'HatomiData',
  Item: {
    PK: 'REPORT#r123',
    SK: 'METADATA',
    data: { ... },
    ttl: Math.floor(Date.now() / 1000) + (90 * 24 * 60 * 60) // 90 días
  }
})

// DynamoDB auto-elimina después de 90 días (sin costo)
```

**Habilitar TTL en la tabla:**
```typescript
await dynamodb.updateTimeToLive({
  TableName: 'HatomiData',
  TimeToLiveSpecification: {
    Enabled: true,
    AttributeName: 'ttl'
  }
})
```

---

### 9.8 No Validar Duplicados

**Problema:** Crear animales con identificador duplicado.

**Solución: Conditional Put**

```typescript
await dynamodb.put({
  TableName: 'HatomiData',
  Item: {
    PK: 'COMPANY#c123abc',
    SK: 'ANIMAL#a345mno',
    data: { identifier: 'ARG-001', ... }
  },
  ConditionExpression: 'attribute_not_exists(PK)' // ← Falla si ya existe
})

// También validar en GSI1 (identificador único)
await dynamodb.put({
  TableName: 'HatomiData',
  Item: {
    PK: 'IDENTIFIER_UNIQUE#ARG-001#c123abc',
    SK: 'METADATA',
    animalId: 'a345mno'
  },
  ConditionExpression: 'attribute_not_exists(PK)'
})
```

---

## 10. Ejemplos de Queries con Amplify Data

### Amplify Data abstrae DynamoDB

Con Amplify Gen 2, no escribes queries DynamoDB directamente. El schema genera resolvers automáticos:

```typescript
// Frontend - Amplify Data Client
import { generateClient } from 'aws-amplify/data'
import type { Schema } from '@/amplify/data/resource'

const client = generateClient<Schema>()

// Query: Listar animales activos
const { data: animals } = await client.models.Animal.list({
  filter: {
    companyId: { eq: currentUser.companyId },
    status: { eq: 'active' }
  },
  limit: 50
})

// Internamente, Amplify genera:
// Query(PK = COMPANY#c123abc, SK begins_with ANIMAL#)
// + FilterExpression: status = 'active'
```

### Custom Resolvers para Queries Complejas

Si necesitas queries más eficientes:

```typescript
// amplify/data/resource.ts
import { a } from '@aws-amplify/backend'

export const schema = a.schema({
  // ... models
  
  // Custom query
  getAnimalHistory: a
    .query()
    .arguments({
      animalId: a.id().required()
    })
    .returns(a.json())
    .handler(
      a.handler.custom({
        entry: './handlers/get-animal-history.ts'
      })
    )
})
```

```typescript
// amplify/handlers/get-animal-history.ts
import { DynamoDBClient } from '@aws-sdk/client-dynamodb'
import { DynamoDBDocumentClient, QueryCommand } from '@aws-sdk/lib-dynamodb'

const dynamodb = DynamoDBDocumentClient.from(new DynamoDBClient())

export const handler = async (event: any) => {
  const { animalId } = event.arguments
  const { companyId } = event.identity // Auto-inyectado por Amplify
  
  // Query directo a DynamoDB
  const response = await dynamodb.send(new QueryCommand({
    TableName: process.env.TABLE_NAME,
    KeyConditionExpression: 'PK = :pk AND begins_with(SK, :sk)',
    ExpressionAttributeValues: {
      ':pk': `ANIMAL#${animalId}`,
      ':sk': 'EVENT#'
    },
    ScanIndexForward: false,
    Limit: 50
  }))
  
  return {
    animalId,
    events: response.Items
  }
}
```

---

## Resumen de Decisiones

| Aspecto | Decisión | Justificación |
|---------|----------|---------------|
| **Design** | Single-table | Performance, costos, Amplify-friendly |
| **Partitioning** | Por `COMPANY#` (MVP) | Multi-tenancy, <1000 animales/empresa |
| **Events** | `ANIMAL#` partition | Trazabilidad completa, queries eficientes |
| **GSIs** | 4 índices | Balance entre flexibilidad y costo |
| **Multi-tenancy** | `companyId` en PK/atributos | Aislamiento garantizado |
| **Producción** | Events + aggregations | Real-time events, reportes pre-calculados |
| **Billing** | On-demand (MVP) | Predecible, sin sobre-provisión |
| **TTL** | Habilitado | Auto-cleanup de datos temporales |

---

## Próximos Pasos

1. **Implementar schema en Amplify Data** (`amplify/data/resource.ts`)
2. **Configurar GSIs** según access patterns
3. **Crear Lambda functions** para agregaciones
4. **Setup DynamoDB Streams** para triggers
5. **Implementar caching** con React Query
6. **Monitorear costos** con CloudWatch

---

¿Quieres que ahora:
1. **Implemente el schema completo en código Amplify**?
2. **Cree queries de ejemplo TypeScript** para cada caso de uso?
3. **Diseñe el sistema de agregaciones** (Lambda functions)?
4. **Setup inicial del proyecto** Next.js + Amplify?
5. Algo más específico?
