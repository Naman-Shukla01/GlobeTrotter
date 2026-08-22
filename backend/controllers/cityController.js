import models from '../models/index.js';
import { buildSequelizeQuery, buildPaginationMetadata } from '../utils/queryHelper.js';

// @desc    Get all cities (with optional search query)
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

    // Default sort if none provided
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

// @desc    Get single city
// @route   GET /api/cities/:id
// @access  Public
export const getCityById = async (req, res, next) => {
  try {
    const city = await models.City.findByPk(req.params.id);

    if (!city) {
      return res.status(404).json({ success: false, message: 'City not found' });
    }

    res.status(200).json({ success: true, data: city });
  } catch (error) {
    next(error);
  }
};
