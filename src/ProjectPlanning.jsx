export const timelineOptions = ['As soon as possible', 'Within 1–3 months', 'Within 3–6 months', '6+ months', 'Flexible / exploring']

export const bookingUrl = /^https:\/\//i.test(import.meta.env.VITE_BOOKING_URL || '') ? import.meta.env.VITE_BOOKING_URL : ''
