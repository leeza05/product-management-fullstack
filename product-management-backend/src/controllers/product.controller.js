const productService = require('../services/product.service');
const { Product } = require('../models');

const createProduct = async (req, res) => {
  try {
    const product = await productService.createProduct(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const getAllProducts = async (req, res) => {
  try {
    const products = await productService.getAllProducts();
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getProductsWithFilters = async (req, res) => {
  try {
    const result = await productService.getProductsWithFilters(req.query);
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, price, categoryId } = req.body;

  const product = await Product.findByPk(id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  product.name = name;
  product.price = price;
  product.categoryId = categoryId;

  await product.save();
  res.json(product);
};

const deleteProduct = async (req, res) => {
  const { id } = req.params;

  const product = await Product.findByPk(id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  await product.destroy();
  res.json({ message: 'Product deleted successfully' });
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductsWithFilters,
  updateProduct,
  deleteProduct
};
