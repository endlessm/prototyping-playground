/** Reactions on posts and makes (Proposed, Joana, 15 Dec 2026): Like became React. The icons are the system's
 *  (Lucide), each with its own colour: an ink for the icon and a soft tint behind it. */
export type Reaction = { id: string; icon: string; label: string; ink: string; soft: string }
export const REACTIONS: Reaction[] = [
  { id: 'love', icon: 'i-lucide-heart', label: 'Love it', ink: 'text-rose-500', soft: 'bg-rose-100' },
  { id: 'fire', icon: 'i-lucide-flame', label: 'So good', ink: 'text-orange-500', soft: 'bg-orange-100' },
  { id: 'gg', icon: 'i-lucide-gamepad-2', label: 'GG', ink: 'text-cyan-600', soft: 'bg-cyan-100' },
  { id: 'lol', icon: 'i-lucide-laugh', label: 'Funny', ink: 'text-amber-500', soft: 'bg-amber-100' },
  { id: 'wow', icon: 'i-lucide-sparkles', label: 'Mind blown', ink: 'text-violet-500', soft: 'bg-violet-100' },
  { id: 'clap', icon: 'i-lucide-party-popper', label: 'Well done', ink: 'text-green-600', soft: 'bg-green-100' },
]
