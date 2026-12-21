import type { PaperModule } from '@/data/paperTypes'
import { meta } from './data/collection'

export const paperModule: PaperModule = {
  meta,
  loadPage: () => import('./components/SkalaCollection'),
}

export default paperModule
