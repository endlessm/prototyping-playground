export interface TimeDuration {
  duration: number
  unit: 's' | 'm' | 'h' | 'D' | 'M' | 'Y'
}

/**
 * Returns the approximate duration between two timestamps as a
 * human-readable magnitude and unit, choosing the largest unit that applies.
 */
export function calcTimeBetween(endtime: number, start: number): TimeDuration {
  const timeDiff = endtime - start

  const MS_PER_MINUTE = 60 * 1000
  const MS_PER_HOUR = 60 * MS_PER_MINUTE
  const MS_PER_DAY = 24 * MS_PER_HOUR
  const days = timeDiff / MS_PER_DAY

  if (timeDiff < 1000) {
    return { duration: 1, unit: 's' }
  } else if (days >= 365) {
    return { duration: Math.ceil(days / 365), unit: 'Y' }
  } else if (days >= 30) {
    return { duration: Math.ceil(days / 30), unit: 'M' }
  } else if (days >= 1) {
    return { duration: Math.ceil(days), unit: 'D' }
  } else if (timeDiff >= MS_PER_HOUR) {
    return { duration: Math.ceil(timeDiff / MS_PER_HOUR), unit: 'h' }
  } else {
    return { duration: Math.ceil(timeDiff / MS_PER_MINUTE), unit: 'm' }
  }
}
