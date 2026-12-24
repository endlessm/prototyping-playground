import { reactive } from 'vue'

// What Contribute's cursors have done to the hero's words and main action (v08). The hero draws these; the cursors
// change them. A `held` value is the colour of the cursor holding that part, which draws its selection.
export const meddle = reactive({
  // "Help", tilted by so many degrees.
  tilt: 0,
  wordHeld: '',
  // The first sentence's full stop: in place, carried in by a cursor, or taken away.
  stop: 'placed' as 'placed' | 'carried' | 'gone',
  stopHeld: '',
  // How many pixels the main action's right edge has been dragged out.
  wide: 0,
  edgeHeld: '',
})

export function resetMeddle() {
  Object.assign(meddle, { tilt: 0, wordHeld: '', stop: 'placed', stopHeld: '', wide: 0, edgeHeld: '' })
}
