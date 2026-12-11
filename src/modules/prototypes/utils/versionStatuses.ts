import type {
  VersionStatus,
  ViewVersion,
} from '../../../../tooling/manifest/versions'

/**
 * The versions with one version's new status, as the handler writes it: a
 * new pick puts the previous one back in the running.
 */
export function withStatus(
  versions: readonly ViewVersion[],
  id: string,
  status: VersionStatus,
): ViewVersion[] {
  return versions.map((version) =>
    version.id === id
      ? { ...version, status }
      : status === 'picked' && version.status === 'picked'
        ? { ...version, status: 'running' }
        : version,
  )
}

/** Whether the versions already show every status given. */
export const showsStatuses = (
  versions: readonly ViewVersion[],
  statuses: Record<string, VersionStatus>,
) => versions.every(({ id, status }) => (statuses[id] ?? status) === status)
