import endstarLogo from '~/assets/images/games/endstar-avatar.png'
import threadbareLogo from './art/brand/thread-256-tb.png'
import godotMark from './art/brand/godot-icon.svg'
import { AVATARS } from './data'

// No grey avatars (Joana, 15 Dec 2026): every person gets a picture from the preset library, picked from their name
// so the same person always looks the same; games and tools post with their own logo (Threadbare's spool from its
// repo, the app's Endstar avatar, Godot's mark).
export const LOGOS: Record<string, string> = { Threadbare: threadbareLogo, Endstar: endstarLogo, Godot: godotMark }

export function avatarFor(name?: string | null): string {
  if (name && LOGOS[name]) return LOGOS[name]!
  let h = 0
  for (const ch of name ?? '') h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return AVATARS[h % AVATARS.length]!
}
