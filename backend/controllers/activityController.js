import models from '../models/index.js';
import { buildSequelizeQuery, buildPaginationMetadata } from '../utils/queryHelper.js';

export const getActivities = async (req, res, next) => {
  try {
    const allowedFilters = ['cityId', 'type', 'estimatedCost', 'duration'];
    const searchFields = ['name'];

    const { where, limit, offset, order, page } = buildSequelizeQuery(
      req.query,
      allowedFilters,
      searchFields
    );

    const finalOrder = order.length > 0 ? order : [['name', 'ASC']];

    const { count, rows: activities } = await models.Activity.findAndCountAll({
      where,
      limit,
      offset,
      order: finalOrder,
      include: [{ model: models.City, as: 'city', attributes: ['id', 'name', 'country'] }]
    });

    const pagination = buildPaginationMetadata(count, page, limit);

    res.status(200).json({ success: true, pagination, count: activities.length, data: activities });
  } catch (error) {
    next(error);
  }
};

export const getActivityById = async (req, res, next) => {
  try {
    const activity = await models.Activity.findByPk(req.params.id, {
      include: [{ model: models.City, as: 'city' }]
    });

    if (!activity) {
      return res.status(404).json({ success: false, message: 'Activity not found' });
    }

    res.status(200).json({ success: true, data: activity });
  } catch (error) {
    next(error);
  }
};
