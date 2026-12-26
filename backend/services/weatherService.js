/**
 * Free Open-Meteo geocoding + 7-day weather outlook service for Smart Crop Planner 2.0.
 * Uses open-access Open-Meteo endpoints with no API keys or paid services.
 * Falls back cleanly to { available: false } if offline or location is not found.
 */

const GEOCODING_ENDPOINT = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_ENDPOINT = 'https://api.open-meteo.com/v1/forecast'
const WEATHER_TIMEOUT_MS = 4500

function describeWeatherCode(code) {
  if (code === 0) return 'clear'
  if (code === 1 || code === 2 || code === 3) return 'cloudy'
  if (code === 45 || code === 48) return 'fog'
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain'
  if (code >= 71 && code <= 77) return 'snow'
  if (code >= 95) return 'thunderstorm'
  return 'variable'
}

function pickBestGeocodeMatch(results, stateName) {
  if (!Array.isArray(results) || results.length === 0) return null

  const normalizedState = (stateName || '').trim().toLowerCase()
  const stateMatch = results.find(
    (item) =>
      typeof item.admin1 === 'string' &&
      normalizedState &&
      (item.admin1.toLowerCase().includes(normalizedState) ||
        normalizedState.includes(item.admin1.toLowerCase()))
  )
  if (stateMatch) return stateMatch

  const indiaMatch = results.find(
    (item) => typeof item.country_code === 'string' && item.country_code.toUpperCase() === 'IN'
  )
  return indiaMatch || results[0]
}

async function geocodeDistrict(district, state) {
  const queries = [`${district}, ${state}`, district]

  for (const query of queries) {
    const url = `${GEOCODING_ENDPOINT}?name=${encodeURIComponent(
      query
    )}&count=6&language=en&format=json`
    const response = await fetch(url, {
      signal: AbortSignal.timeout(WEATHER_TIMEOUT_MS),
    })
    if (!response.ok) continue

    const data = await response.json()
    const match = pickBestGeocodeMatch(data?.results, state)
    if (match && typeof match.latitude === 'number' && typeof match.longitude === 'number') {
      return match
    }
  }

  return null
}

/**
 * Fetches current conditions and 7-day forecast metrics for a district/state.
 * Never throws; returns structured availability status when offline.
 */
export async function getLocationWeather({ state, district }) {
  try {
    const place = await geocodeDistrict(district, state)
    if (!place) {
      return {
        available: false,
        status: 'location_not_found',
        source: 'Open-Meteo (Free Open-Access API)',
        message: `Live weather lookup could not match "${district}, ${state}". Using soil, season, and water rules.`,
      }
    }

    const forecastUrl =
      `${FORECAST_ENDPOINT}?latitude=${place.latitude}&longitude=${place.longitude}` +
      `&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code` +
      `&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max` +
      `&timezone=auto&forecast_days=7`

    const forecastRes = await fetch(forecastUrl, {
      signal: AbortSignal.timeout(WEATHER_TIMEOUT_MS),
    })

    if (!forecastRes.ok) {
      return {
        available: false,
        status: 'service_error',
        source: 'Open-Meteo (Free Open-Access API)',
        message: 'Free weather forecast service did not respond normally. Using agronomic rules only.',
      }
    }

    const forecastData = await forecastRes.json()
    const current = forecastData?.current || {}
    const daily = forecastData?.daily || {}

    const maxTemps = Array.isArray(daily.temperature_2m_max)
      ? daily.temperature_2m_max.filter((v) => typeof v === 'number')
      : []
    const minTemps = Array.isArray(daily.temperature_2m_min)
      ? daily.temperature_2m_min.filter((v) => typeof v === 'number')
      : []
    const rainSums = Array.isArray(daily.precipitation_sum)
      ? daily.precipitation_sum.filter((v) => typeof v === 'number')
      : []
    const rainProbs = Array.isArray(daily.precipitation_probability_max)
      ? daily.precipitation_probability_max.filter((v) => typeof v === 'number')
      : []

    const avgMaxTempC = maxTemps.length
      ? Number((maxTemps.reduce((a, b) => a + b, 0) / maxTemps.length).toFixed(1))
      : null
    const avgMinTempC = minTemps.length
      ? Number((minTemps.reduce((a, b) => a + b, 0) / minTemps.length).toFixed(1))
      : null
    const totalRain7dMm = rainSums.length
      ? Number(rainSums.reduce((a, b) => a + b, 0).toFixed(1))
      : 0
    const maxRainProbPct = rainProbs.length ? Math.round(Math.max(...rainProbs)) : null

    const currentTempC =
      typeof current.temperature_2m === 'number'
        ? Number(current.temperature_2m.toFixed(1))
        : null
    const humidityPct =
      typeof current.relative_humidity_2m === 'number'
        ? Math.round(current.relative_humidity_2m)
        : null
    const windSpeedKmh =
      typeof current.wind_speed_10m === 'number'
        ? Number(current.wind_speed_10m.toFixed(1))
        : null
    const conditionKey = describeWeatherCode(current.weather_code)

    const flags = {
      heatStressRisk: avgMaxTempC !== null && avgMaxTempC >= 37,
      warmWeather: avgMaxTempC !== null && avgMaxTempC >= 32 && avgMaxTempC < 37,
      coldStressRisk: avgMinTempC !== null && avgMinTempC <= 10,
      heavyRainRisk: totalRain7dMm >= 75,
      wetOutlook: totalRain7dMm >= 25 && totalRain7dMm < 75,
      dryOutlook: totalRain7dMm < 5,
    }

    return {
      available: true,
      status: 'ok',
      source: 'Open-Meteo (Free Open-Access API)',
      resolvedLocation: {
        name: place.name,
        admin1: place.admin1 || state,
        country: place.country || '',
        latitude: Number(place.latitude.toFixed(3)),
        longitude: Number(place.longitude.toFixed(3)),
      },
      current: {
        temperatureC: currentTempC,
        humidityPct,
        windSpeedKmh,
        conditionKey,
      },
      forecast7d: {
        avgMaxTempC,
        avgMinTempC,
        totalRainMm: totalRain7dMm,
        maxRainProbPct,
      },
      flags,
      observedAt: current.time || new Date().toISOString(),
    }
  } catch {
    return {
      available: false,
      status: 'offline',
      source: 'Open-Meteo (Free Open-Access API)',
      message: 'Live weather could not be reached (offline or timed out). Recommendations remain grounded in season, soil, and water rules.',
    }
  }
}
