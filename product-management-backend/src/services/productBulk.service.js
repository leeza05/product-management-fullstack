const fs = require('fs');
const csv = require('csv-parser');
const { Product, Category } = require('../models');

const bulkUploadProducts = async (filePath) => {
  return new Promise((resolve, reject) => {
    const products = [];
    const BATCH_SIZE = 100;

    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', async (row) => {
        products.push({
          name: row.name,
          price: row.price,
          categoryId: row.categoryId,
          image: row.image
        });

        if (products.length === BATCH_SIZE) {
          await Product.bulkCreate(products);
          products.length = 0; // clear batch
        }
      })
      .on('end', async () => {
        if (products.length > 0) {
          await Product.bulkCreate(products);
        }
        resolve();
      })
      .on('error', reject);
  });
};

module.exports = {
  bulkUploadProducts
};
