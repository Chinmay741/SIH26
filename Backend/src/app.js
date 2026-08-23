const express = require('express');
const path = require('path');
const { query } = require('./db');
const authRoutes = require('./routes/auth.routes');
const farmRoutes = require('./routes/farm.routes');
const auditRoutes = require('./routes/audit.routes');
const cropRecordRoutes = require('./routes/cropRecord.routes');
const schemeRoutes = require('./routes/scheme.routes');
const recommendationRoutes = require('./routes/recommendation.routes');
const mlRoutes = require('./routes/ml.routes');
const sustainabilityScoreRoutes = require('./routes/sustainabilityScore.routes');
const groundwaterHeatmapRoutes = require('./routes/groundwaterHeatmap.routes');
const agricultureRoutes = require('./routes/agriculture.routes');

const app = express();

// Enable CORS for all frontend origins (port 5173, 5174, 5175, etc.)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static developer demo dashboard
app.use(express.static(path.join(__dirname, '../frontend')));

// Root route handler
app.get('/', (req, res) => {
  const indexPath = path.join(__dirname, '../frontend/index.html');
  const fs = require('fs');
  if (fs.existsSync(indexPath)) {
    return res.sendFile(indexPath);
  }
  res.status(200).json({
    status: 'ok',
    service: 'JalSaarthi API Engine',
    health: '/api/health'
  });
});

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api', agricultureRoutes);
app.use('/api', sustainabilityScoreRoutes);
app.use('/api/groundwater', groundwaterHeatmapRoutes);
app.use('/api/farms', farmRoutes);
app.use('/api/audits', auditRoutes);
app.use('/api/schemes', schemeRoutes);
app.use('/api', cropRecordRoutes);
app.use('/api', recommendationRoutes);
app.use('/api/ml', mlRoutes);

// Health check endpoint
app.get('/api/health', async (req, res) => {
  try {
    const dbResult = await query('SELECT NOW()');
    res.status(200).json({
      status: 'ok',
      message: 'API is running',
      database: {
        status: 'connected',
        serverTime: dbResult.rows[0].now
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'API is running but database is unreachable',
      error: error.message
    });
  }
});

module.exports = app;
