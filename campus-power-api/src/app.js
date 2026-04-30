const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const buildingsRouter = require('./routes/buildings');
const devicesRouter = require('./routes/devices');
const trendRouter = require('./routes/trend');

const app = express();

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(cors());
app.use(express.json());
app.use(apiLimiter);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/buildings', buildingsRouter);
app.use('/devices', devicesRouter);
app.use('/trend', trendRouter);

module.exports = app;
