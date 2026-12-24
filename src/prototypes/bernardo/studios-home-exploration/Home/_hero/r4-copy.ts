import type { HeroChoiceId } from '../_kit/tokens'
import { gridChoices, type GridChoice } from './r3-copy'

// The grid hero's choices in the order its menu has from v09 on: Play, Learn, Contribute, Teach.
const order: HeroChoiceId[] = ['play', 'learn', 'contribute', 'teach']

export const menuChoices: GridChoice[] = order.map((id) => gridChoices.find((choice) => choice.id === id)!)
