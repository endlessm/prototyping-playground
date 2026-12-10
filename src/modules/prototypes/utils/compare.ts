import type { ViewVersion } from '../../../../tooling/manifest/versions'

/**
 * The version Compare shows beside the open one (`current`): the one the
 * person chose, else the picked one, else the next newer, else the next
 * older. Never the open one; none when the view has a single version.
 * `versions` are oldest first, as the manifest lists them.
 */
export function comparedVersion(
  versions: readonly ViewVersion[],
  current: string,
  chosen?: string,
): ViewVersion | undefined {
  const index = versions.findIndex(({ id }) => id === current)
  if (index < 0) return undefined
  const others = (version: ViewVersion | undefined) =>
    version && version.id !== current ? version : undefined
  return (
    others(versions.find(({ id }) => id === chosen)) ??
    others(versions.find(({ status }) => status === 'picked')) ??
    versions[index + 1] ??
    versions[index - 1]
  )
}
