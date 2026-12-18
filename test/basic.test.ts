import { fileURLToPath } from 'node:url'
import { describe, it, expect } from 'vitest'
import { setup, $fetch } from '@nuxt/test-utils/e2e'

describe('ssr', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('./fixtures/basic', import.meta.url)),
  })

  it('resolves the registered component but leaves its DOM to the client', async () => {
    const html = await $fetch('/')
    expect(html).toContain('<h1>Cropper fixture</h1>')
    expect(html).not.toContain('modern-cropper__wrapper')
    expect(html).not.toContain('<cropper-canvas')
  })
})
