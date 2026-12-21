import type { PaperModule } from '@/data/paperTypes'
import { FNQS_META } from './data/fnqsData'

export const paperModule: PaperModule = {
  meta: FNQS_META,
  loadPage: () =>
    import('./components/FnqsPage').then((m) => ({
      default: m.FnqsPage,
    })),
}

export default paperModule
