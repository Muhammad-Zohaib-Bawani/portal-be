const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');

const app = express();

// Middlewares
app.use(cors()); // Allow all origins for now
app.use(express.json()); // Body parser

// Default route for health check
app.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: '🚀 Welcome to Portal Backend API',
    version: '1.0.0',
    documentation: '/api/auth'
  });
});

// Routes
app.use('/api/auth', authRoutes);

// Error Handling Middleware
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack
  });
});

module.exports = app;
