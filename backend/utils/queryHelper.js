import { Op } from 'sequelize';

export const buildSequelizeQuery = (query, allowedFilters = [], searchFields = []) => {
  const where = {};
  
  // 1. Pagination
  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || 10;
  const offset = (page - 1) * limit;

  // 2. Sorting
  // Default sort is createdAt desc if sorting is not provided (or we let controller handle default)
  let order = [];
  if (query.sort) {
    const sortBy = query.sort.split(',').map(field => {
      if (field.startsWith('-')) {
        return [field.substring(1), 'DESC'];
      }
      return [field, 'ASC'];
    });
    order = sortBy;
  }

  // 3. Search
  if (query.search && searchFields.length > 0) {
    where[Op.or] = searchFields.map(field => ({
      [field]: { [Op.iLike]: `%${query.search}%` }
    }));
  }

  // 4. Filtering
  allowedFilters.forEach(filter => {
    if (query[filter] !== undefined) {
      if (typeof query[filter] === 'object') {
        // Handle advanced filtering like { lte: '50' } -> { [Op.lte]: 50 }
        // For this simple implementation, we support exact match.
        // A more advanced implementation could map lte, gte, etc.
        const opMap = {
          gte: Op.gte,
          gt: Op.gt,
          lte: Op.lte,
          lt: Op.lt
        };
        const conditions = {};
        for (const [key, val] of Object.entries(query[filter])) {
          if (opMap[key]) {
            conditions[opMap[key]] = val;
          }
        }
        where[filter] = conditions;
      } else {
        // Exact match
        where[filter] = query[filter];
      }
    }
  });

  return { where, limit, offset, order, page };
};

export const buildPaginationMetadata = (count, page, limit) => {
  const pages = Math.ceil(count / limit);
  return {
    total: count,
    page,
    pages,
    limit,
    hasNextPage: page < pages,
    hasPrevPage: page > 1,
  };
};
