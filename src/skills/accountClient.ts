import { forAccount } from '../accountApi'
import type { Language } from '../types'
import * as client from './client'
import { skillOwner } from './repository'
import type { Skill, Value } from './types'

// Peticiones de Skills de una cuenta: comprueban antes la sesión, como las de
// `accountApi.ts`. Van aparte para no cargarlas con la biblioteca de prompts.
export const inferSkill = forAccount(
  (skill: Skill, values: Record<string, Value>, language: Language, provider: string, model: string) =>
    client.inferSkill(skill, values, language, provider, model),
)
export const proposeSkill = forAccount((goal: string, language: Language, provider: string, model: string) =>
  client.proposeSkill(goal, language, provider, model),
)
export const remoteSkills = forAccount(() => client.remoteSkills())
export const putSkill = forAccount((skill: Skill) => client.putSkill(skill))
const deleteAccountSkill = forAccount((id: string) => client.deleteRemoteSkill(id))
export function deleteRemoteSkill(sub: string | undefined, skill: Skill) {
  // Conserva el borrado original si ya había una skill local marcada como sincronizada.
  if (!sub && skill.ownerId === skillOwner()) return client.deleteRemoteSkill(skill.id)
  return deleteAccountSkill(sub, skill.id)
}
