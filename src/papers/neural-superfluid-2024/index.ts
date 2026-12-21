import type { PaperModule } from '@/data/paperTypes'
import { SUPERFLUID_META } from './data/superfluidData'

export const paperModule: PaperModule = {
  meta: SUPERFLUID_META,
  loadPage: () =>
    import('./components/SuperfluidPage').then((m) => ({
      default: m.SuperfluidPage,
    })),
}

export default paperModule
