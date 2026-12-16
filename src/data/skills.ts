/**
 * Compétences telles que Pierre les a décrites (décembre 2026). Les textes sont dans les
 * dictionnaires (`skills.items`), les outils ici. `usedIn` : slugs des projets où la
 * compétence a réellement servi (lien vers leur page).
 */
export const skillGroups = [
  { id: 'web', tags: ['Python', 'JavaScript', 'HTML', 'CSS'], usedIn: ['kilos-russie-afrique'] },
  { id: 'data', tags: ['SQL', 'MySQL'], usedIn: [] },
  { id: 'tools', tags: ['GitHub'], usedIn: [] },
  { id: 'business', tags: ['1C', 'SPSS'], usedIn: [] },
  { id: 'ai', tags: ['Prompt engineering'], usedIn: ['pronomax', 'code-quest'] },
] as const
