import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

// The grid hero's one grid: the lines, the lit cells and the menu all read these numbers, so they never drift apart.
export interface GridMetrics {
  width: number
  height: number
  // One cell's side, in whole pixels.
  cell: number
  // Where the first vertical line sits, at or left of the area's edge. Lines repeat every `cell` from it.
  x0: number
  // The menu's left line. The menu is MENU_CELLS wide and centred, so the grid is laid out around it.
  menuX: number
  // The menu takes two rows where one cell is too short to tap.
  menuRows: number
}

export const MENU_CELLS = 13
export const CELL_MAX = 56
const CELL_MIN = 24
const TAP_MIN = 40

export function measureGrid(width: number, height: number): GridMetrics {
  const cell = Math.max(CELL_MIN, Math.min(CELL_MAX, Math.floor((width - 32) / MENU_CELLS)))
  const menuX = Math.round((width - MENU_CELLS * cell) / 2)
  const x0 = menuX - Math.ceil(menuX / cell) * cell
  return { width, height, cell, x0, menuX, menuRows: cell < TAP_MIN ? 2 : 1 }
}

// `measure` lays the grid out for a size: a later version passes its own, for a grid of another density.
export function useGridMetrics(target: Ref<HTMLElement | undefined>, measure_ = measureGrid) {
  const metrics = ref<GridMetrics>(measure_(1440, 840))
  let observer: ResizeObserver | undefined

  function measure() {
    const area = target.value
    if (!area) return
    const next = measure_(area.clientWidth, area.clientHeight)
    const now = metrics.value
    if (next.width !== now.width || next.height !== now.height) metrics.value = next
  }

  onMounted(() => {
    measure()
    observer = new ResizeObserver(measure)
    if (target.value) observer.observe(target.value)
  })
  onBeforeUnmount(() => observer?.disconnect())

  return metrics
}
