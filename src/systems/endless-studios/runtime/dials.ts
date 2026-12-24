import {
  createDialKit,
  createDialRoot,
  type DialConfig,
  type ResolvedValues,
} from 'dialkit/vanilla'
import 'dialkit/vanilla/styles.css'
import { onBeforeUnmount, shallowRef, type ShallowRef } from 'vue'

export type { DialConfig } from 'dialkit/vanilla'

// One floating DialKit for the whole preview document, shared by every panel a view opens.
let root: ReturnType<typeof createDialRoot> | undefined
let panels = 0

/**
 * Live controls for a prototype view: a DialKit panel floating over the
 * preview, and its values as a ref. Prototypes can't import packages or global
 * CSS, so they reach DialKit through this file. The panel goes when the view
 * unmounts.
 */
export function useDials<T extends DialConfig>(
  name: string,
  config: T,
  onAction?: (action: string) => void,
): ShallowRef<ResolvedValues<T>> {
  if (!root)
    root = createDialRoot({
      position: 'top-right',
      theme: 'light',
      defaultOpen: true,
    })
  panels++
  // Values and saved presets survive a reload of the preview.
  const kit = createDialKit(name, config, {
    persist: { key: `design-studio:dials:${name}`, presets: true },
    onAction,
  })
  const values = shallowRef(kit.getValues())
  const stop = kit.subscribe((next) => (values.value = { ...next }))
  onBeforeUnmount(() => {
    stop()
    kit.destroy()
    if (--panels === 0) {
      root?.destroy()
      root = undefined
    }
  })
  return values
}
