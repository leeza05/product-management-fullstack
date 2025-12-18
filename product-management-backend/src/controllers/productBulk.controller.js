const bulkService = require('../services/productBulk.service');

const bulkUpload = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'CSV file required' });
    }

    await bulkService.bulkUploadProducts(req.file.path);

    res.status(200).json({ message: 'Bulk upload successful' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  bulkUpload
};
