import type { PaperModule } from '@/data/paperTypes'
import { meta } from './data/study'

export const paperModule: PaperModule = {
  meta,
  loadPage: () => import('./components/BandGapPage'),
}

export default paperModule
