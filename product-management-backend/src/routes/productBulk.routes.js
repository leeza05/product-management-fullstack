const express = require('express');
const router = express.Router();

const upload = require('../utils/upload');
const controller = require('../controllers/productBulk.controller');

router.post('/upload', upload.single('file'), controller.bulkUpload);

module.exports = router;
