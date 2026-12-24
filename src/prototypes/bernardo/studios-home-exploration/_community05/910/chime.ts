// The preview and the download share the very same mono PCM buffer.
export function chime(frequencies: number[]) {
  const rate = 22050
  const count = Math.floor(rate * (frequencies.length * 0.4 + 0.5))
  const data = new DataView(new ArrayBuffer(44 + count * 2))
  function tag(offset: number, word: string) {
    for (let i = 0; i < word.length; i++)
      data.setUint8(offset + i, word.charCodeAt(i))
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
  for (let i = 0; i < count; i++) {
    let value = 0
    for (const [j, f] of frequencies.entries()) {
      const t = i / rate - j * 0.4
      if (t < 0 || t > 0.9) continue
      const angle = t * 2 * Math.PI * f
      const envelope = Math.min(1, t * 100, (0.9 - t) * 20) * Math.exp(-5 * t)
      value += envelope * (Math.sin(angle) + 0.2 * Math.sin(angle * 2.01))
    }
    data.setInt16(44 + 2 * i, Math.round(value * 6800), true)
  }
  return URL.createObjectURL(new Blob([data.buffer], { type: 'audio/wav' }))
}
