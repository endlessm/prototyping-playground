import type { GridChoice } from './r3-copy'
import type { GridMetrics } from './r3-grid'
import { menuChoices } from './r4-copy'

// The grid hero's denser grid (v11): half again as many lines, so a cell is 38 pixels where it was 56 (three cells
// now for every two). 38 because the site's container, 1216 pixels, is exactly 32 of them: the container's edges
// are grid lines, so the hero's rows line up with the top bar, with the sections under it and with the grid.
// The menu keeps its size by taking more cells: 22 across, and two or three down.

export const DENSE_MENU_CELLS = 22
const CONTAINER = 1216
const CELL_MAX = 38
const CELL_MIN = 16
// The menu is as many cells tall as it takes to be easy to tap.
const TAP_MIN = 44

// How many cells each word takes in the denser menu. They add up to DENSE_MENU_CELLS, an even number like the
// container's 32, so the menu sits in the middle of the page and on the grid at once.
const spans: Record<string, number> = { play: 5, learn: 5, contribute: 7, teach: 5 }

export const denseChoices: GridChoice[] = menuChoices.map((choice) => ({ ...choice, span: spans[choice.id]! }))

export function measureDense(width: number, height: number): GridMetrics {
  const cell = Math.max(CELL_MIN, Math.min(CELL_MAX, Math.floor((width - 32) / DENSE_MENU_CELLS)))
  // At full size the grid is laid from the container's left edge, where the page's rows start; the menu begins a
  // whole number of cells in from it. Smaller, the menu is centred and the grid follows it.
  const menuX =
    cell === CELL_MAX
      ? Math.floor((width - CONTAINER) / 2) + ((CONTAINER / cell - DENSE_MENU_CELLS) / 2) * cell
      : Math.floor((width - DENSE_MENU_CELLS * cell - 1) / 2)
  const x0 = menuX - Math.ceil(menuX / cell) * cell
  return { width, height, cell, x0, menuX, menuRows: Math.max(2, Math.ceil(TAP_MIN / cell)) }
}
