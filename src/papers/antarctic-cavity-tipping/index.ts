import type { PaperModule } from '@/data/paperTypes'
import { meta } from './data/paper'
export const paperModule: PaperModule = { meta, loadPage: () => import('./components/Page') }
export default paperModule
