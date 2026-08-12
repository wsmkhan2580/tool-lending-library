const dotenv = require('dotenv');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

dotenv.config();

const connectDB = require('./config/db');
const toolRoutes = require('./routes/toolRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

// Connect to MongoDB before handling any requests.
connectDB();

const app = express();

// ---------- Security & Utility Middleware ----------
app.use(helmet());

const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. curl, mobile apps, Postman)
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
}

// ---------- Routes ----------
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Tool Lending Library API is running',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/tools', toolRoutes);

// ---------- Error Handling ----------
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(
    `[Server] Running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`
  );
});

/**
 * Safety net for promise rejections that escape all try/catch blocks
 * (e.g. a rare async bug in a third-party library). Logs the error and
 * shuts down gracefully rather than leaving the process in an unknown
 * state, which is safer than silently swallowing it.
 */
process.on('unhandledRejection', (err) => {
  console.error(`[Server] Unhandled Rejection: ${err.message}`);
  server.close(() => process.exit(1));
});

/**
 * Handles termination signals (e.g. from Render/Docker/Ctrl+C) by
 * closing the HTTP server cleanly instead of dropping in-flight
 * requests abruptly.
 */
process.on('SIGTERM', () => {
  console.log('[Server] SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('[Server] Process terminated.');
  });
});

module.exports = app;
