import models from '../models/index.js';
import { buildSequelizeQuery, buildPaginationMetadata } from '../utils/queryHelper.js';
import { getCoordinates } from '../services/geocodingService.js';
import { getWeatherForCity } from '../services/weatherService.js';
import { getMapInfo } from '../services/mapService.js';

// @desc    Get all cities (with optional filters/search)
// @route   GET /api/cities
// @access  Public
export const getCities = async (req, res, next) => {
  try {
    const allowedFilters = ['country', 'region', 'costIndex'];
    const searchFields = ['name'];

    const { where, limit, offset, order, page } = buildSequelizeQuery(
      req.query,
      allowedFilters,
      searchFields
    );

    const finalOrder = order.length > 0 ? order : [['popularity', 'DESC'], ['name', 'ASC']];

    const { count, rows: cities } = await models.City.findAndCountAll({
      where,
      limit,
      offset,
      order: finalOrder,
    });

    const pagination = buildPaginationMetadata(count, page, limit);

    res.status(200).json({ success: true, pagination, count: cities.length, data: cities });
  } catch (error) {
    next(error);
  }
};

// @desc    Search cities by name (dedicated search endpoint)
// @route   GET /api/cities/search?q=
// @access  Public
export const searchCities = async (req, res, next) => {
  try {
    const { q, limit: limitParam = 10, page: pageParam = 1 } = req.query;

    if (!q || q.trim().length < 1) {
      return res.status(400).json({ success: false, message: 'Search query (q) is required' });
    }

    const { Op } = models.Sequelize;
    const limit = Math.min(parseInt(limitParam, 10) || 10, 50);
    const page = parseInt(pageParam, 10) || 1;
    const offset = (page - 1) * limit;

    const { count, rows: cities } = await models.City.findAndCountAll({
      where: {
        [Op.or]: [
          { name: { [Op.iLike]: `%${q}%` } },
          { country: { [Op.iLike]: `%${q}%` } },
        ],
      },
      limit,
      offset,
      order: [['popularity', 'DESC']],
    });

    const pagination = buildPaginationMetadata(count, page, limit);

    res.status(200).json({ success: true, pagination, count: cities.length, data: cities });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single city with coordinates and map info
// @route   GET /api/cities/:id
// @access  Public
export const getCityById = async (req, res, next) => {
  try {
    const city = await models.City.findByPk(req.params.id);

    if (!city) {
      return res.status(404).json({ success: false, message: 'City not found' });
    }

    // Resolve coordinates (DB cache hit or external API call)
    const coords = await getCoordinates(city);

    const cityData = city.toJSON();
    if (coords) {
      cityData.latitude = coords.latitude;
      cityData.longitude = coords.longitude;
      cityData.map = getMapInfo(coords.latitude, coords.longitude);
    }

    res.status(200).json({ success: true, data: cityData });
  } catch (error) {
    next(error);
  }
};

// @desc    Get weather for a city
// @route   GET /api/cities/:id/weather
// @access  Public
export const getCityWeather = async (req, res, next) => {
  try {
    const city = await models.City.findByPk(req.params.id);

    if (!city) {
      return res.status(404).json({ success: false, message: 'City not found' });
    }

    const weather = await getWeatherForCity(city);

    if (!weather) {
      return res.status(200).json({
        success: true,
        data: null,
        message: 'Weather data is currently unavailable for this city',
      });
    }

    res.status(200).json({ success: true, city: city.name, data: weather });
  } catch (error) {
    next(error);
  }
};
