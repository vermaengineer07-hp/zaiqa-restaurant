import { useEffect, useState } from 'react'
import { siteConfig } from '../data/siteConfig'

// Current time in India, regardless of where the visitor is browsing from.
export function istTime() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', weekday: 'short', hourCycle: 'h23',
  }).formatToParts(new Date())
  const get = type => parts.find(p => p.type === type)?.value
  return { hour: Number(get('hour')), minute: Number(get('minute')), weekday: get('weekday') }
}

export const formatHour = h => {
  const suffix = h >= 12 && h < 24 ? 'PM' : 'AM'
  const hr = h % 12 === 0 ? 12 : h % 12
  return `${hr} ${suffix}`
}

export function skyPhaseFor(hour) {
  if (hour >= 5 && hour < 8) return 'dawn'
  if (hour >= 8 && hour < 16) return 'day'
  if (hour >= 16 && hour < 19) return 'dusk'
  return 'night'
}

function compute() {
  const { hour, minute, weekday } = istTime()
  const now = hour * 60 + minute
  const open = siteConfig.openHour * 60
  const close = siteConfig.closeHour * 60
  const isOpen = now >= open && now < close
  const closingSoon = isOpen && close - now <= 45
  let label
  if (closingSoon) label = `Closing soon · last orders before ${formatHour(siteConfig.closeHour)}`
  else if (isOpen) label = `Open now · until ${formatHour(siteConfig.closeHour)}`
  else label = `Closed now · opens ${formatHour(siteConfig.openHour)}`
  return { isOpen, closingSoon, label, hour, weekday, phase: skyPhaseFor(hour) }
}

export function useOpenStatus() {
  const [status, setStatus] = useState(compute)
  useEffect(() => {
    const id = setInterval(() => setStatus(compute()), 30000)
    return () => clearInterval(id)
  }, [])
  return status
}
