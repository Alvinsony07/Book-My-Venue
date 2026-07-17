import { useState, useEffect } from 'react'

// ── Open-Meteo Types ─────────────────────────────────────────────────────────
interface DailyWeather {
  time: string[]
  temperature_2m_max: number[]
  temperature_2m_min: number[]
  precipitation_probability_max: number[]
  weather_code: number[]
}

interface WeatherData {
  current: {
    temperature_2m: number
    weather_code: number
    wind_speed_10m: number
    relative_humidity_2m: number
  }
  daily: DailyWeather
}

// ── WMO Weather Code → label + icon ─────────────────────────────────────────
const weatherInfo: Record<number, { label: string; icon: string }> = {
  0:  { label: 'Clear sky',        icon: '☀️' },
  1:  { label: 'Mainly clear',     icon: '🌤️' },
  2:  { label: 'Partly cloudy',    icon: '⛅' },
  3:  { label: 'Overcast',         icon: '☁️' },
  45: { label: 'Foggy',            icon: '🌫️' },
  48: { label: 'Rime fog',         icon: '🌫️' },
  51: { label: 'Light drizzle',    icon: '🌦️' },
  53: { label: 'Moderate drizzle', icon: '🌦️' },
  55: { label: 'Dense drizzle',    icon: '🌧️' },
  61: { label: 'Slight rain',      icon: '🌧️' },
  63: { label: 'Moderate rain',    icon: '🌧️' },
  65: { label: 'Heavy rain',       icon: '🌧️' },
  71: { label: 'Slight snow',      icon: '🌨️' },
  73: { label: 'Moderate snow',    icon: '🌨️' },
  75: { label: 'Heavy snow',       icon: '❄️' },
  80: { label: 'Rain showers',     icon: '🌦️' },
  81: { label: 'Moderate showers', icon: '🌧️' },
  82: { label: 'Violent showers',  icon: '⛈️' },
  95: { label: 'Thunderstorm',     icon: '⛈️' },
  96: { label: 'Thunderstorm + hail', icon: '⛈️' },
  99: { label: 'Thunderstorm + heavy hail', icon: '⛈️' },
}

function getWeatherInfo(code: number) {
  return weatherInfo[code] ?? { label: 'Unknown', icon: '🌡️' }
}

function dayName(dateStr: string, idx: number): string {
  if (idx === 0) return 'Today'
  if (idx === 1) return 'Tomorrow'
  return new Date(dateStr).toLocaleDateString('en-IN', { weekday: 'short' })
}

// ── Component ────────────────────────────────────────────────────────────────
type Props = {
  latitude: number
  longitude: number
}

export function VenueWeather({ latitude, longitude }: Props) {
  const [data, setData] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(false)

    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
      `&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m` +
      `&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code` +
      `&timezone=auto&forecast_days=7`

    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error('Weather fetch failed')
        return r.json()
      })
      .then((json) => {
        if (!cancelled) setData(json)
      })
      .catch(() => {
        if (!cancelled) setError(true)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => { cancelled = true }
  }, [latitude, longitude])

  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-6 w-40 rounded bg-zinc-100 dark:bg-ink-800" />
        <div className="flex gap-3 overflow-hidden">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="h-28 w-20 shrink-0 rounded-2xl bg-zinc-100 dark:bg-ink-800" />
          ))}
        </div>
      </div>
    )
  }

  if (error || !data) {
    return null // Silently hide the section if weather can't be loaded
  }

  const current = data.current
  const currentInfo = getWeatherInfo(current.weather_code)

  return (
    <div>
      <h2 className="mb-6 text-xl font-semibold text-zinc-900 dark:text-zinc-100">
        Weather at this venue
      </h2>

      {/* Current weather */}
      <div className="mb-6 flex items-center gap-4 rounded-2xl border border-zinc-100 bg-zinc-50 px-6 py-5 dark:border-ink-800 dark:bg-ink-900">
        <span className="text-4xl">{currentInfo.icon}</span>
        <div>
          <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            {Math.round(current.temperature_2m)}°C
          </p>
          <p className="text-sm text-zinc-500">{currentInfo.label}</p>
        </div>
        <div className="ml-auto flex gap-6">
          <div className="text-center">
            <p className="text-xs text-zinc-400">Wind</p>
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              {Math.round(current.wind_speed_10m)} km/h
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-zinc-400">Humidity</p>
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              {current.relative_humidity_2m}%
            </p>
          </div>
        </div>
      </div>

      {/* 7-day forecast */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {data.daily.time.map((date, i) => {
          const info = getWeatherInfo(data.daily.weather_code[i])
          const rainPct = data.daily.precipitation_probability_max[i]
          return (
            <div
              key={date}
              className="flex min-w-[80px] shrink-0 flex-col items-center gap-1.5 rounded-2xl border border-zinc-100 bg-white px-3 py-4 dark:border-ink-800 dark:bg-ink-900"
            >
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {dayName(date, i)}
              </span>
              <span className="text-2xl">{info.icon}</span>
              <div className="flex items-baseline gap-1">
                <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {Math.round(data.daily.temperature_2m_max[i])}°
                </span>
                <span className="text-xs text-zinc-400">
                  {Math.round(data.daily.temperature_2m_min[i])}°
                </span>
              </div>
              {rainPct > 0 && (
                <span className="text-[10px] text-blue-500">💧 {rainPct}%</span>
              )}
            </div>
          )
        })}
      </div>

      <p className="mt-3 text-[11px] text-zinc-400">
        Live weather data from{' '}
        <a
          href="https://open-meteo.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-zinc-500"
        >
          Open-Meteo
        </a>
        . Useful for planning outdoor events.
      </p>
    </div>
  )
}
