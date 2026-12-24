// The frog's croak, made in the browser when the visitor asks for it (never by itself): two short rattling chirps,
// "rib" and "bit". Returns how long it lasts, in ms.
let context: AudioContext | undefined

export function croak(): number {
  const Ctor = globalThis.AudioContext ?? (globalThis as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor) return 0
  context ??= new Ctor()
  const ac = context
  if (ac.state === 'suspended') void ac.resume()
  const start = ac.currentTime + 0.02

  const out = ac.createGain()
  out.gain.value = 0.5
  out.connect(ac.destination)

  const chirp = (at: number, length: number, from: number, to: number) => {
    const voice = ac.createOscillator()
    voice.type = 'sawtooth'
    voice.frequency.setValueAtTime(from, at)
    voice.frequency.exponentialRampToValueAtTime(to, at + length)

    // The rattle: the voice switched on and off about 34 times a second.
    const rattle = ac.createOscillator()
    rattle.type = 'square'
    rattle.frequency.value = 34
    const depth = ac.createGain()
    depth.gain.value = 0.5
    const amp = ac.createGain()
    amp.gain.value = 0.5
    rattle.connect(depth).connect(amp.gain)

    const throat = ac.createBiquadFilter()
    throat.type = 'bandpass'
    throat.frequency.value = 720
    throat.Q.value = 3

    const envelope = ac.createGain()
    envelope.gain.setValueAtTime(0.0001, at)
    envelope.gain.exponentialRampToValueAtTime(0.9, at + 0.015)
    envelope.gain.exponentialRampToValueAtTime(0.0001, at + length)

    voice.connect(amp).connect(throat).connect(envelope).connect(out)
    voice.start(at)
    rattle.start(at)
    voice.stop(at + length + 0.02)
    rattle.stop(at + length + 0.02)
  }

  chirp(start, 0.16, 150, 105)
  chirp(start + 0.24, 0.2, 165, 95)
  return 480
}
