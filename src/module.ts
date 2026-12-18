import type { NuxtModule } from '@nuxt/schema'
import { defineNuxtModule, addComponent } from '@nuxt/kit'

// Module options TypeScript interface definition
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ModuleOptions {}

const modernCropper: NuxtModule<ModuleOptions> = defineNuxtModule<ModuleOptions>({
  meta: {
    name: 'nuxt-modern-cropper',
    configKey: 'modernCropper',
  },
  defaults: {},
  setup() {
    addComponent({
      name: 'ModernCropper',
      filePath: 'vue-modern-cropper',
      mode: 'client',
    })
  },
})

export default modernCropper
