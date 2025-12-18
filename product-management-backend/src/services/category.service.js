const { Category } = require('../models');

const createCategory = async (name) => {
  if (!name) {
    throw new Error('Category name is required');
  }

  const existing = await Category.findOne({ where: { name } });
  if (existing) {
    throw new Error('Category already exists');
  }

  return await Category.create({ name });
};

const getAllCategories = async () => {
  return await Category.findAll({
    order: [['createdAt', 'DESC']]
  });
};

module.exports = {
  createCategory,
  getAllCategories
};
