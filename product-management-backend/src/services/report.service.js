const { Product, Category } = require('../models');
const { stringify } = require('csv-stringify');
const ExcelJS = require('exceljs');

const generateCSVReport = async (res) => {
  const csvStream = stringify({
    header: true,
    columns: ['Product Name', 'Price', 'Category']
  });

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=products_report.csv');

  csvStream.pipe(res);

  const products = await Product.findAll({
    include: [{ model: Category, attributes: ['name'] }]
  });

  for (const product of products) {
    csvStream.write([
      product.name,
      product.price,
      product.Category.name
    ]);
  }

  csvStream.end();
};

const generateXLSXReport = async (res) => {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Products');

  sheet.columns = [
    { header: 'Product Name', key: 'name', width: 30 },
    { header: 'Price', key: 'price', width: 15 },
    { header: 'Category', key: 'category', width: 20 }
  ];

  const products = await Product.findAll({
    include: [{ model: Category, attributes: ['name'] }]
  });

  products.forEach(product => {
    sheet.addRow({
      name: product.name,
      price: product.price,
      category: product.Category.name
    });
  });

  res.setHeader(
    'Content-Type',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  );
  res.setHeader(
    'Content-Disposition',
    'attachment; filename=products_report.xlsx'
  );

  await workbook.xlsx.write(res);
  res.end();
};

module.exports = {
  generateCSVReport,
  generateXLSXReport
};
