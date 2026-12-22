import { notFound } from 'next/navigation'
import { PATHWAY_MODULES } from '@/lib/pathway/catalog'
import CheckClient from './CheckClient'

export function generateStaticParams() {
  return PATHWAY_MODULES.map((module) => ({ moduleId: module.id }))
}

export default async function ModuleCheckPage({ params }: { params: Promise<{ moduleId: string }> }) {
  const { moduleId } = await params
  const pathwayModule = PATHWAY_MODULES.find((item) => item.id === moduleId)
  if (!pathwayModule) notFound()
  return <CheckClient moduleId={moduleId} moduleOrder={pathwayModule.orderIndex} moduleTitle={pathwayModule.title} />
}
