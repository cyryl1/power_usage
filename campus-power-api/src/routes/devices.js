const router = require('express').Router();
const pool = require('../config/db');

router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT device_type,
             ROUND(SUM(power_kwh * usage_hours)::numeric, 2) AS total_power
      FROM power_usage
      GROUP BY device_type
      ORDER BY total_power DESC
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;