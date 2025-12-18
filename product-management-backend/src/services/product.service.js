const { Product, Category } = require('../models');
const { Op } = require('sequelize');

const createProduct = async (data) => {
  const { name, price, categoryId, image } = data;

  // validation
  if (!name || !price || !categoryId) {
    throw new Error('Name, price and category are required');
  }

  // check if category exists
  const category = await Category.findByPk(categoryId);
  if (!category) {
    throw new Error('Invalid category');
  }

  return await Product.create({
    name,
    price,
    categoryId,
    image
  });
};

const getAllProducts = async () => {
  return await Product.findAll({
    include: [
      {
        model: Category,
        attributes: ['id', 'name']
      }
    ],
    order: [['createdAt', 'DESC']]
  });
};

const getProductsWithFilters = async (query) => {
  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || 10;
  const offset = (page - 1) * limit;

  const sortOrder = query.sort === 'asc' ? 'ASC' : 'DESC';
  const search = query.search?.trim() || '';

  const whereCondition = search
    ? {
        [Op.or]: [
          { name: { [Op.like]: `%${search}%` } },
          { '$Category.name$': { [Op.like]: `%${search}%` } }
        ]
      }
    : undefined;

  const { rows, count } = await Product.findAndCountAll({
    where: whereCondition,
    include: [
      {
        model: Category,
        attributes: ['id', 'name']
      }
    ],
    order: [['price', sortOrder]],
    limit,
    offset,
    distinct: true
  });

  return {
    totalRecords: count,
    currentPage: page,
    totalPages: Math.ceil(count / limit),
    data: rows
  };
};

module.exports = {
  getProductsWithFilters
};


module.exports = {
  createProduct,
  getAllProducts,
  getProductsWithFilters
};
