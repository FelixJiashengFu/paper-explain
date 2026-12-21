import type { PaperModule } from '@/data/paperTypes'
import { METADESIGN_META } from './data/metadesignData'

export const paperModule: PaperModule = {
  meta: METADESIGN_META,
  loadPage: () =>
    import('./components/MetadesignPage').then((m) => ({
      default: m.MetadesignPage,
    })),
}

export default paperModule
