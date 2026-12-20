import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Estimate ride fare in OMR based on distance (km) and duration (min)
export function calculateEstimatedFare(
  distanceKm: number,
  durationMin: number,
  surgeMultiplier: number = 1.0,
): number {
  const baseFare = 0.8
  const costPerKm = 0.18
  const costPerMin = 0.05
  const bookingFee = 0.3
  const minimumFare = 1.2

  const rawTotal = baseFare + (costPerKm * distanceKm) + (costPerMin * durationMin) + bookingFee
  const withMinimum = Math.max(rawTotal, minimumFare)
  const withSurge = withMinimum * (surgeMultiplier > 0 ? surgeMultiplier : 1.0)

  return Math.round(withSurge * 100) / 100
}
