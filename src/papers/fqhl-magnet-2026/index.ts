import type { PaperModule } from '@/data/paperTypes'
import { FQHL_META } from './data/fqhlData'

export const paperModule: PaperModule = {
  meta: FQHL_META,
  loadPage: () =>
    import('./components/FqhlPage').then((m) => ({
      default: m.FqhlPage,
    })),
}

export default paperModule
