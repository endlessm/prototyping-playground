// Four short notes, rendered locally so the exact sound heard in the
// playtest can be taken away as a WAV. No AudioContext, network, or uploads.
export const pitches = [
  { name: 'C', hz: 261.63, color: '#ffac82' },
  { name: 'D', hz: 293.66, color: '#fbd578' },
  { name: 'E', hz: 329.63, color: '#c4dc84' },
  { name: 'G', hz: 392, color: '#88d7e5' },
  { name: 'A', hz: 440, color: '#c3a5f5' },
]
export const step = 0.22
export function renderCue(notes: number[]) {
  const rate = 22050
  const ring = 0.56
  const count = Math.ceil(rate * (step * (notes.length - 1) + ring))
  const data = new DataView(new ArrayBuffer(44 + count * 2))
  const tag = (offset: number, label: string) => {
    for (let i = 0; i < label.length; i++)
      data.setUint8(offset + i, label.charCodeAt(i))
  }
  tag(0, 'RIFF')
  data.setUint32(4, 36 + count * 2, true)
  tag(8, 'WAVEfmt ')
  data.setUint32(16, 16, true)
  data.setUint16(20, 1, true)
  data.setUint16(22, 1, true)
  data.setUint32(24, rate, true)
  data.setUint32(28, rate * 2, true)
  data.setUint16(32, 2, true)
  data.setUint16(34, 16, true)
  tag(36, 'data')
  data.setUint32(40, count * 2, true)
  notes.forEach((note, index) => {
    const pitch = pitches[note]!
    const start = Math.round(index * rate * step)
    for (let i = 0; i < Math.round(ring * rate); i++) {
      const t = i / rate
      const phase = 2 * Math.PI * pitch.hz * t
      const tone =
        Math.sin(phase) +
        0.26 * Math.sin(2 * phase) +
        0.14 * Math.sin(3 * phase)
      const envelope =
        Math.min(1, t / 0.008, (ring - t) / 0.05) * Math.exp(-7 * t)
      const pos = 44 + (start + i) * 2
      data.setInt16(
        pos,
        data.getInt16(pos, true) + 10600 * tone * envelope,
        true,
      )
    }
  })
  return new Blob([data.buffer], { type: 'audio/wav' })
}
