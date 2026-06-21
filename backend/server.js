require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const connectDB = require('./config/db');

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');

const app = express();

/**
 * Database Connection
 */
connectDB();

/**
 * Middleware
 */
app.use(cors());

app.use(helmet());

app.use(morgan('dev'));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

/**
 * Health Check
 */
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API Running Successfully'
  });
});

/**
 * Routes
 */
app.use('/api/auth', authRoutes);

app.use('/api/users', userRoutes);

/**
 * Global Error Handler
 */
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    success: false,
    message: 'Internal Server Error'
  });
});

/**
 * Server
 */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});