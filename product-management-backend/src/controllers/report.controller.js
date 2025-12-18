const reportService = require('../services/report.service');

const downloadCSVReport = async (req, res) => {
  try {
    await reportService.generateCSVReport(res);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const downloadXLSXReport = async (req, res) => {
  try {
    await reportService.generateXLSXReport(res);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  downloadCSVReport,
  downloadXLSXReport
};
