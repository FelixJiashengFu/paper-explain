import type { PaperModule } from '@/data/paperTypes'
import { QIANKUN_META } from './data/qiankunData'

export const paperModule: PaperModule = {
  meta: QIANKUN_META,
  loadPage: () =>
    import('./components/QiankunPage').then((m) => ({
      default: m.QiankunPage,
    })),
}

export default paperModule
