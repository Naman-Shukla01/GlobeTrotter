import models from '../models/index.js';
import { Op } from 'sequelize';

// @desc    Get all cities (with optional search query)
// @route   GET /api/cities
// @access  Public
export const getCities = async (req, res, next) => {
  try {
    const { search, country } = req.query;
    
    let whereClause = {};
    
    if (search) {
      whereClause.name = {
        [Op.iLike]: `%${search}%`
      };
    }
    
    if (country) {
      whereClause.country = {
        [Op.iLike]: `%${country}%`
      };
    }

    const cities = await models.City.findAll({
      where: whereClause,
      order: [['popularity', 'DESC'], ['name', 'ASC']],
    });

    res.status(200).json({ success: true, count: cities.length, data: cities });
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
