import { OPEN_METEO_GEOCODING_URL } from '../config/externalApis.js';
import models from '../models/index.js';

const TIMEOUT_MS = 5000;

const fetchWithTimeout = (url, ms) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  return fetch(url, { signal: controller.signal }).finally(() => clearTimeout(timer));
};

/**
 * Resolves coordinates for a city name via Open-Meteo Geocoding API.
 * Caches the result in the DB so the external call only happens once per city.
 * @param {object} cityRecord - A Sequelize City model instance
 * @returns {{ latitude: number, longitude: number } | null}
 */
export const getCoordinates = async (cityRecord) => {
  if (cityRecord.latitude != null && cityRecord.longitude != null) {
    return { latitude: cityRecord.latitude, longitude: cityRecord.longitude };
  }

  try {
    const query = encodeURIComponent(cityRecord.name);
    const url = `${OPEN_METEO_GEOCODING_URL}?name=${query}&count=5&language=en&format=json`;
    const res = await fetchWithTimeout(url, TIMEOUT_MS);

    if (!res.ok) return null;

    const data = await res.json();
    if (!data.results || data.results.length === 0) return null;

    // Prefer a result matching the city's country, fall back to the top result
    const match =
      data.results.find(r => r.country?.toLowerCase() === cityRecord.country?.toLowerCase())
      ?? data.results[0];

    const { latitude, longitude } = match;

    // Persist to DB so this call never happens again for this city
    await models.City.update({ latitude, longitude }, { where: { id: cityRecord.id } });

    return { latitude, longitude };
  } catch {
    return null;
  }
};
