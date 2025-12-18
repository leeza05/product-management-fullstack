const express = require('express');
require('dotenv').config();

const { sequelize } = require('./models');

const app = express();
app.use(express.json());

const categoryRoutes = require('./routes/category.routes');
app.use('/categories', categoryRoutes);

const productRoutes = require('./routes/product.routes');
app.use('/products', productRoutes);

const bulkRoutes = require('./routes/productBulk.routes');
app.use('/products', bulkRoutes);

const reportRoutes = require('./routes/report.routes');
app.use('/reports', reportRoutes);

app.get('/health', (req, res) => {
  res.send('Server is running');
});

sequelize.authenticate()
  .then(() => console.log('DB connected'))
  .catch(err => console.error('DB connection failed', err));

sequelize.sync()
  .then(() => console.log('Models synced'))
  .catch(err => console.error(err));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
