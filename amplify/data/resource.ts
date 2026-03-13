import { a, defineData, type ClientSchema } from '@aws-amplify/backend'

/*
 * Este schema es el foundation para el MVP.
 * Iremos expandiendo los modelos conforme avancemos en el backlog.
 * 
 * Por ahora definimos las entidades base:
 * - Company (multi-tenancy)
 * - Farm
 * - Pasture
 * - Herd
 * - Animal
 * - Event
 */

const schema = a.schema({
  // ============================================
  // Company Model (Multi-tenancy)
  // ============================================
  Company: a
    .model({
      name: a.string().required(),
      slug: a.string().required(),
      logoUrl: a.url(),
      email: a.email(),
      phone: a.phone(),
      plan: a.enum(['free', 'standard', 'premium']),
      isActive: a.boolean().default(true),
    })
    .authorization((allow) => [
      allow.owner(),
      allow.authenticated().to(['read']),
    ]),

  // ============================================
  // Farm Model
  // ============================================
  Farm: a
    .model({
      name: a.string().required(),
      code: a.string(),
      address: a.string(),
      totalArea: a.float(),
      companyId: a.id().required(),
    })
    .authorization((allow) => [allow.ownerDefinedIn('companyId')]),

  // ============================================
  // Pasture Model (Vaquera)
  // ============================================
  Pasture: a
    .model({
      name: a.string().required(),
      area: a.float(),
      capacity: a.integer(),
      farmId: a.id().required(),
      companyId: a.id().required(),
    })
    .authorization((allow) => [allow.ownerDefinedIn('companyId')]),

  // ============================================
  // Herd Model (Rebaño)
  // ============================================
  Herd: a
    .model({
      name: a.string().required(),
      type: a.string(),
      companyId: a.id().required(),
    })
    .authorization((allow) => [allow.ownerDefinedIn('companyId')]),

  // ============================================
  // Animal Model (MVP - solo bovinos)
  // ============================================
  Animal: a
    .model({
      // Identificación
      identifier: a.string().required(),
      name: a.string(),
      species: a.enum(['bovine']).default('bovine'),
      breed: a.string(),
      sex: a.enum(['male', 'female']).required(),

      // Fechas
      birthDate: a.date().required(),
      status: a.enum(['active', 'sold', 'dead', 'culled']).default('active'),

      // Ubicación
      currentFarmId: a.id().required(),
      currentPastureId: a.id(),
      currentHerdId: a.id(),

      // Metadata
      companyId: a.id().required(),
    })
    .authorization((allow) => [allow.ownerDefinedIn('companyId')]),

  // ============================================
  // Event Model (placeholder - expandir después)
  // ============================================
  Event: a
    .model({
      eventType: a.enum(['sanitary', 'reproductive', 'movement', 'weighing']),
      date: a.datetime().required(),
      animalId: a.id().required(),
      companyId: a.id().required(),
      notes: a.string(),
    })
    .authorization((allow) => [allow.ownerDefinedIn('companyId')]),
})

export type Schema = ClientSchema<typeof schema>

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
  },
})
