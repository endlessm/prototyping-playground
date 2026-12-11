import type { ViewVersion } from '../../../../tooling/manifest/versions'

/**
 * The version Compare shows beside the open one (`current`): the one the
 * person chose, else the picked one, else the nearest newer one that isn't
 * rejected, else the nearest older one that isn't, else the next newer or
 * older whatever its status. Never the open one; none when the view has a
 * single version. `versions` are oldest first, as the manifest lists them.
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
  const kept = ({ status }: ViewVersion) => status !== 'rejected'
  return (
    others(versions.find(({ id }) => id === chosen)) ??
    others(versions.find(({ status }) => status === 'picked')) ??
    versions.slice(index + 1).find(kept) ??
    versions.slice(0, index).findLast(kept) ??
    versions[index + 1] ??
    versions[index - 1]
  )
}
