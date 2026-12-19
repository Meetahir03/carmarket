export const fuelClass = (fuel) => {
  if (fuel === 'EV')      return 'badge-ev'
  if (fuel === 'Diesel')  return 'badge-diesel'
  if (fuel === 'Petrol')  return 'badge-petrol'
  return 'badge-ev'
}

export const IMG_FALLBACK =
  'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80'
