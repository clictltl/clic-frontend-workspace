import { docsConfig } from '../../packages/shared/build/docsConfig.ts'

// Só os guias (docs/), sem o app: npm run docs:dev / docs:build
export default docsConfig(new URL('.', import.meta.url))
