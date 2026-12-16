import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  // Plugin do Vue: testes que montam componentes .vue (ex.: replay/__tests__)
  plugins: [vue()],
  test: {
    environment: 'happy-dom',
    globals: true,
    include: ['src/**/__tests__/**/*.test.ts', 'build/**/__tests__/**/*.test.ts'],
  }
});
