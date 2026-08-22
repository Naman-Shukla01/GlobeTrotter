const OSM_TILE_TEMPLATE = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const OSM_ATTRIBUTION = '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

/**
 * Returns the OSM tile URL template and attribution string for the frontend.
 * No server-side tile requests are made — the frontend renders tiles directly,
 * which is the correct and policy-compliant way to use OpenStreetMap.
 * @param {number} latitude
 * @param {number} longitude
 * @returns {object}
 */
export const getMapInfo = (latitude, longitude) => ({
  tileUrl: OSM_TILE_TEMPLATE,
  attribution: OSM_ATTRIBUTION,
  center: { latitude, longitude },
  defaultZoom: 12,
});
