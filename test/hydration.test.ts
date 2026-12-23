import { fileURLToPath } from 'node:url'
import { describe, it, expect } from 'vitest'
import { setup, createPage, url } from '@nuxt/test-utils/e2e'

// Nuxt renders client components differently while hydrating, so only a full page load
// in a real browser covers it: SSR output and client-side navigation both look fine.
describe('hydration', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('./fixtures/basic', import.meta.url)),
    browser: true,
    browserOptions: { type: 'chromium' },
  })

  it('starts the cropper on an initial page load', async () => {
    const page = await createPage()
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    await page.goto(url('/'), { waitUntil: 'hydration' })

    await expect.poll(() => page.locator('.modern-cropper__wrapper cropper-canvas').count()).toBe(1)
    expect(await page.locator('h1').textContent()).toBe('Cropper fixture')
    expect(errors).toEqual([])
  })
})
