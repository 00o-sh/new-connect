import { playwright } from '@vitest/browser-playwright'
import { loadEnv } from 'vite'
import { configDefaults, defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: [
      {
        extends: './vite.config.ts',
        test: {
          include: ['src/**/*.{test,spec}.ts', 'src/**/*.unit.{test,spec}.ts'],
          exclude: [...configDefaults.exclude, '**/*.browser.{test,spec}.{ts,tsx}'],
          name: 'unit',
          environment: 'node',
          env: loadEnv('development', '.'),
        },
      },
      {
        extends: './vite.config.ts',
        test: {
          include: ['**/*.browser.{test,spec}.{ts,tsx}'],
          name: 'browser',
          includeTaskLocation: true,
          browser: {
            provider: playwright(),
            enabled: true,
            headless: true,
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
})
