// Making a plain view versioned: `Home.vue` becomes `Home/v01.vue` beside a
// `versions.json` that lists it, keeping its permanent ID, so its address,
// comments and named states stay. The tree (`tree.ts`) checks who may change
// the prototype and moves the file with its usual move, which repairs the
// references to it and in it; this file decides what may be converted and
// writes the folder around the move, undoing all of it on failure.
import {
  existsSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  rmdirSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import path from 'node:path'
import {
  formatVersionsFile,
  VERSIONS_FILE,
  versionFileName,
} from '../manifest/versions.ts'
import type { FileServiceOptions } from './source.ts'
import { FileServiceError } from './source.ts'

/** The file type that can have versions. */
export const VERSIONED_TYPE = 'view'

const refuse = (status: number, code: string, message: string) =>
  new FileServiceError(status, code, message)

/**
 * The view's permanent ID, refusing a file that can't become versioned: not
 * a view, a helper, already a version, or without an ID yet.
 */
export function versionableView(
  dir: string,
  file: string,
  type: FileServiceOptions['fileTypes'][number] | undefined,
) {
  if (!statSync(file).isFile() || type?.id !== VERSIONED_TYPE)
    throw refuse(400, 'invalid', 'Only a view can have versions.')
  const relative = path.relative(realpathSync(dir), file).split(path.sep)
  if (relative.some((part) => part.startsWith('_')))
    throw refuse(400, 'invalid', 'A helper can’t have versions.')
  if (existsSync(path.join(path.dirname(file), VERSIONS_FILE)))
    throw refuse(400, 'invalid', 'This view is already a version.')
  let id: string | null
  try {
    id = type.identity.read(readFileSync(file, 'utf8'))
  } catch {
    id = null
  }
  if (!id)
    throw refuse(
      400,
      'invalid',
      'This view has no permanent ID yet, so it can’t have versions.',
    )
  return id
}

/**
 * Moves the view into a new folder named after it as its first version and
 * writes `versions.json`. `move` is the tree's own move, repairing the
 * references; if anything fails, the view goes back and the folder goes.
 */
export function convertToVersions(
  file: string,
  id: string,
  move: (source: string, target: string) => { relinked: number },
) {
  const folder = file.slice(0, -path.extname(file).length)
  const clash = () =>
    refuse(
      409,
      'exists',
      `Something named “${path.basename(folder)}” already exists there.`,
    )
  if (existsSync(folder)) throw clash()
  try {
    mkdirSync(folder)
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'EEXIST') throw clash()
    throw error
  }
  const target = path.join(folder, versionFileName(1))
  let moved: { relinked: number }
  try {
    moved = move(file, target)
  } catch (error) {
    rmdirSync(folder)
    throw error
  }
  try {
    writeFileSync(
      path.join(folder, VERSIONS_FILE),
      formatVersionsFile({ order: [id], status: {}, direction: {} }),
      { flag: 'wx' },
    )
  } catch (error) {
    move(target, file)
    rmdirSync(folder)
    throw error
  }
  return { folder, relinked: moved.relinked }
}
