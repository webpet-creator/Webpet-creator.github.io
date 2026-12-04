import type { ProjectStatus } from '../../data/projects'
import { getDict, type Lang } from '../../i18n'
import { Tag } from './Tag'

/** État d'un projet : plein pour « en ligne », pointillé pour le reste. */
export function StatusTag({ status, lang }: { status: ProjectStatus; lang: Lang }) {
  const t = getDict(lang).status
  const label = status === 'live' ? t.live : status === 'paused' ? t.paused : t.inProgress
  return <Tag variant={status === 'live' ? 'solid' : 'dashed'}>{label}</Tag>
}
