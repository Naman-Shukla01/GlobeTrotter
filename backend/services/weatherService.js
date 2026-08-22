import { OPEN_METEO_FORECAST_URL } from '../config/externalApis.js';
import { getCoordinates } from './geocodingService.js';

const TIMEOUT_MS = 5000;
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

// In-memory cache: key = cityId, value = { data, expiresAt }
const weatherCache = new Map();

const fetchWithTimeout = (url, ms) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  return fetch(url, { signal: controller.signal }).finally(() => clearTimeout(timer));
};

/**
 * Returns current weather + 7-day daily forecast for a City DB record.
 * Caches results in memory for 15 minutes to limit external API calls.
 * Returns null if the external API is unavailable — callers must handle this gracefully.
 * @param {object} cityRecord - A Sequelize City model instance
 * @returns {object | null}
 */
export const getWeatherForCity = async (cityRecord) => {
  const cached = weatherCache.get(cityRecord.id);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  const coords = await getCoordinates(cityRecord);
  if (!coords) return null;

  try {
    const { latitude, longitude } = coords;
    const params = new URLSearchParams({
      latitude,
      longitude,
      current_weather: true,
      daily: 'temperature_2m_max,temperature_2m_min,precipitation_sum,weathercode',
      timezone: 'auto',
      forecast_days: 7,
    });

    const res = await fetchWithTimeout(`${OPEN_METEO_FORECAST_URL}?${params}`, TIMEOUT_MS);
    if (!res.ok) return null;

    const raw = await res.json();

    const result = {
      current: {
        temperature: raw.current_weather?.temperature,
        windspeed: raw.current_weather?.windspeed,
        weathercode: raw.current_weather?.weathercode,
        isDay: raw.current_weather?.is_day === 1,
        time: raw.current_weather?.time,
      },
      forecast: (raw.daily?.time || []).map((date, i) => ({
        date,
        tempMax: raw.daily.temperature_2m_max[i],
        tempMin: raw.daily.temperature_2m_min[i],
        precipitation: raw.daily.precipitation_sum[i],
        weathercode: raw.daily.weathercode[i],
      })),
      units: raw.daily_units,
      timezone: raw.timezone,
    };

    weatherCache.set(cityRecord.id, { data: result, expiresAt: Date.now() + CACHE_TTL_MS });

    return result;
  } catch {
    return null;
  }
};
