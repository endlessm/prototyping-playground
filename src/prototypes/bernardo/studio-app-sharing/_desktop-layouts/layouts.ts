export type LayoutId = 'dock' | 'inspector' | 'drawer' | 'filmstrip' | 'rail'

export const layouts = [
  {
    id: 'dock',
    title: 'Left dock',
    file: '01 Left dock',
    icon: 'i-lucide-panel-left',
    summary:
      'Review tools sit below the view list. The canvas stays open beside them.',
    tradeoff:
      'Best for short notes and scanning. More than one long thread will need scrolling.',
  },
  {
    id: 'inspector',
    title: 'Canvas inspector',
    file: '02 Canvas inspector',
    icon: 'i-lucide-panel-top',
    summary: 'An inspector opens beside the canvas, between the work and chat.',
    tradeoff:
      'Best for working through a review. The open inspector narrows the canvas.',
  },
  {
    id: 'drawer',
    title: 'Bottom drawer',
    file: '03 Bottom drawer',
    icon: 'i-lucide-panel-bottom',
    summary:
      'Comments and alternatives open below the canvas; its width stays intact.',
    tradeoff:
      'Best for wide views or comparing several options. An open drawer takes vertical space.',
  },
  {
    id: 'filmstrip',
    title: 'Pinned canvas + filmstrip',
    file: '04 Pinned canvas and filmstrip',
    icon: 'i-lucide-panels-top-left',
    summary:
      'Comments open next to their pins; alternatives sit in a filmstrip below the canvas.',
    tradeoff:
      'Best for tracing feedback to a specific element. Long threads work better in a dock.',
  },
  {
    id: 'rail',
    title: 'Canvas tool rail',
    file: '05 Canvas tool rail',
    icon: 'i-lucide-panel-left-dashed',
    summary:
      'A narrow tool rail opens a floating panel over the canvas, not over conversation.',
    tradeoff:
      'Best for occasional lookup. The open panel covers the edge of the work.',
  },
] as const

export type ReviewTool = 'comments' | 'alternates'
