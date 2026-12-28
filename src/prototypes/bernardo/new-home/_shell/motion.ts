// How the floating sidebar opens and closes: PlayfulSidebar.vue moves by PLAYFUL.

export type Curve =
  | { type: 'easing'; duration: number; ease: [number, number, number, number] }
  | {
      type: 'spring'
      visualDuration?: number
      bounce?: number
      stiffness?: number
      damping?: number
      mass?: number
    }

export interface Settings {
  open: { card: Curve; labelFade: number; labelDelay: number; stagger: number }
  close: { card: Curve; labelFade: number }
  labels: { slide: number; blur: number }
  press: { scale: number }
}

// As Bernardo tuned it. A bouncy spring: the card lands about 15px past its place when it
// opens and 7px when it closes, then settles, and the labels arrive one after the other.
export const PLAYFUL: Settings = {
  open: {
    card: { type: 'spring', visualDuration: 0.3, bounce: 0.4 },
    labelFade: 300,
    labelDelay: 60,
    stagger: 40,
  },
  close: { card: { type: 'spring', visualDuration: 0.25, bounce: 0.3 }, labelFade: 120 },
  labels: { slide: 10, blur: 3 },
  press: { scale: 0.94 },
}

// The tab that comes out from behind the closed card: a smaller piece, so it bounces more.
export const PEEK: Curve = { type: 'spring', visualDuration: 0.34, bounce: 0.55 }

// A submenu coming out from behind the closed card. It travels its whole width, so it takes less bounce than the tab to
// pass its place by the same 7px or so.
export const SHELF: Curve = { type: 'spring', visualDuration: 0.3, bounce: 0.3 }

// A curve as CSS. A spring has no duration of its own: it becomes a linear() easing sampled until it rests.
export function timing(curve: Curve): { ms: number; easing: string } {
  if (curve.type === 'easing')
    return { ms: curve.duration * 1000, easing: `cubic-bezier(${curve.ease.join(', ')})` }
  let speed: number
  let ratio: number
  if (curve.stiffness !== undefined) {
    const mass = curve.mass ?? 1
    speed = Math.sqrt(curve.stiffness / mass)
    ratio = (curve.damping ?? 10) / (2 * Math.sqrt(curve.stiffness * mass))
  } else {
    speed = (2 * Math.PI) / ((curve.visualDuration ?? 0.3) * 1.2)
    ratio = 1 - (curve.bounce ?? 0)
  }
  ratio = Math.min(1, Math.max(0.05, ratio))
  const seconds = Math.min(7.5 / (ratio * speed), 4)
  const swing = speed * Math.sqrt(1 - ratio ** 2)
  const points = Array.from({ length: 61 }, (_, n) => {
    if (n === 60) return 1
    const time = (n / 60) * seconds
    const decay = Math.exp(-ratio * speed * time)
    return swing > 0
      ? 1 - decay * (Math.cos(swing * time) + ((ratio * speed) / swing) * Math.sin(swing * time))
      : 1 - decay * (1 + speed * time)
  })
  return {
    ms: Math.round(seconds * 1000),
    easing: `linear(${points.map((point) => point.toFixed(4)).join(', ')})`,
  }
}
