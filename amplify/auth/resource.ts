import { defineAuth } from '@aws-amplify/backend'

/**
 * Define and configure your auth resource
 * @see https://docs.amplify.aws/gen2/build-a-backend/auth
 */
export const auth = defineAuth({
  loginWith: {
    email: true,
  },
  userAttributes: {
    name: {
      mutable: true,
      required: true,
    },
    // Custom attributes para multi-tenancy
    'custom:companyId': {
      mutable: false,
      dataType: 'String',
    },
    'custom:role': {
      mutable: true,
      dataType: 'String',
    },
  },
  groups: ['owners', 'admins', 'supervisors', 'operators'],
})
