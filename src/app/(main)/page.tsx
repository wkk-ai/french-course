import { homeCatalogFromPathway } from '@/lib/home-catalog'
import { unitMinutesById, unreviewableLemmaIds } from '@/lib/home-lesson-meta'
import HomeClient from './HomeClient'

export default function HomePage() {
  const { modules } = homeCatalogFromPathway()
  return <HomeClient modules={modules} unitMinutes={unitMinutesById()} unreviewableIds={unreviewableLemmaIds()} />
}
