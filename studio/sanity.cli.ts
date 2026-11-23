import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '35bcy8l2',
    dataset: 'production'
  },
  deployment: {
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  },
  schemaExtraction: {
    enabled: true,
    enforceRequiredFields: true,
    path: 'schema.json',
  },
  typegen: {
    enabled: true,
    path: '../lib/**/*.{ts,tsx}',
    schema: 'schema.json',
    generates: '../sanity.types.ts',
  },
})
