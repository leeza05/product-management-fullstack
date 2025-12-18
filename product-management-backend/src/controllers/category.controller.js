const categoryService = require('../services/category.service');
const { Category } = require('../models');

const createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const category = await categoryService.createCategory(name);
    res.status(201).json(category);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const getAllCategories = async (req, res) => {
  try {
    const categories = await categoryService.getAllCategories();
    res.status(200).json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateCategory = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  const category = await Category.findByPk(id);
  if (!category) {
    return res.status(404).json({ message: 'Category not found' });
  }

  category.name = name;
  await category.save();

  res.json(category);
};

const deleteCategory = async (req, res) => {
  const { id } = req.params;

  const category = await Category.findByPk(id);
  if (!category) {
    return res.status(404).json({ message: 'Category not found' });
  }

  await category.destroy();
  res.json({ message: 'Category deleted successfully' });
};


module.exports = {
  createCategory,
  getAllCategories,
  updateCategory,
  deleteCategory
};
