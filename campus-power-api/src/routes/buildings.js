const express = require('express');
const router = express.Router();
const pool = require('../config/db');

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM buildings');
    res.json(result.rows);
  } catch (err) {
    console.error('Error querying buildings:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
