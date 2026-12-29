import { inject, provide, type InjectionKey } from 'vue'

// The variant of the home's cards. Each version of the page chooses one; the earlier ones keep the hairline border.
export type CardVariant = 'bordered' | 'shaded'

const key: InjectionKey<CardVariant> = Symbol('home-cards')

export const provideCardVariant = (variant: CardVariant) => provide(key, variant)
export const useCardVariant = () => inject(key, 'bordered')
