import type { PaperModule } from '@/data/paperTypes'
import { meta } from './data/collection'

export const paperModule: PaperModule = {
  meta,
  loadPage: () =>
    import('./components/AiQuantumCollection').then((m) => ({
      default: m.AiQuantumCollection,
    })),
}

export default paperModule
