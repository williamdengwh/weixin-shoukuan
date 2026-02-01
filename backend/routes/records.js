const express = require('express');
const { getRecords, getStats } = require('../store');
const router = express.Router();

router.get('/', (req, res) => {
  const { startDate, endDate, limit } = req.query;
  const records = getRecords({ startDate, endDate, limit: limit ? parseInt(limit, 10) : 100 });
  res.json({ list: records });
});

router.get('/stats', (req, res) => {
  const { startDate, endDate } = req.query;
  const stats = getStats({ startDate, endDate });
  res.json(stats);
});

module.exports = router;
