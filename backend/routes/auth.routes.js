'use strict';

const { Router } = require('express');
const { register, login, getMe } = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth.middleware');
const { validate } = require('../middleware/validate.middleware');

const router = Router();

// POST /api/auth/register
router.post(
  '/register',
  validate(['firstName', 'lastName', 'email', 'password']),
  register
);

// POST /api/auth/login
router.post(
  '/login',
  validate(['email', 'password']),
  login
);

// GET /api/auth/me  — returns the current logged-in user
router.get('/me', protect, getMe);

module.exports = router;
