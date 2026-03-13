import { defineStorage } from '@aws-amplify/backend'

export const storage = defineStorage({
  name: 'hatomiStorage',
  access: (allow) => ({
    'public/*': [allow.guest.to(['read'])],
    'protected/{entity_id}/*': [
      allow.authenticated.to(['read']),
      allow.entity('identity').to(['read', 'write', 'delete']),
    ],
    'private/{entity_id}/*': [allow.entity('identity').to(['read', 'write', 'delete'])],
  }),
})
