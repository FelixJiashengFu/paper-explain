import type { PaperModule } from '@/data/paperTypes'
import { NQS_META } from './data/nqsData'

export const paperModule: PaperModule = {
  meta: NQS_META,
  loadPage: () =>
    import('./components/NqsPage').then((m) => ({
      default: m.NqsPage,
    })),
}

export default paperModule
