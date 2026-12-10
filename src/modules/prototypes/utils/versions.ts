import type { ManifestArtifact } from '../../../../app/composables/useManifest'
import type { FileNode } from '../../../../app/utils/fileTree'
import type { ManifestVersionedView } from '../../../../tooling/manifest/build'

// A versioned view in the navigation: one row for the folder, opening the
// picked version, else the newest. Each version keeps its own address.

/** The versioned views among a prototype's artifacts, by folder. */
export function versionedViews(artifacts: readonly ManifestArtifact[]) {
  const views = new Map<string, ManifestVersionedView>()
  for (const { versionOf } of artifacts)
    if (versionOf && !views.has(versionOf.path))
      views.set(versionOf.path, versionOf)
  return views
}

/** What opening an artifact from a list opens: a version opens its view's. */
export const opensFor = (artifact: ManifestArtifact) =>
  artifact.versionOf?.opens ?? artifact.id

/** The tree with each versioned view's folder shown as one row, no files. */
export function collapseVersions(
  nodes: FileNode[],
  folders: ReadonlySet<string>,
): FileNode[] {
  return nodes.map((node) => {
    if (!node.dir) return node
    if (folders.has(node.path)) return { ...node, children: [] }
    return { ...node, children: collapseVersions(node.children ?? [], folders) }
  })
}
