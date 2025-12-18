const express = require('express');
const router = express.Router();

const reportController = require('../controllers/report.controller');

router.get('/products/csv', reportController.downloadCSVReport);
router.get('/products/xlsx', reportController.downloadXLSXReport);

module.exports = router;
