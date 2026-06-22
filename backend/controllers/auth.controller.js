'use strict';

const authService = require('../services/auth.service');

/**
 * POST /api/auth/register
 */
const register = async (req, res, next) => {
  try {
    const { firstName, lastName, email, password, role } = req.body;
    const { user, token } = await authService.register({
      firstName,
      lastName,
      email,
      password,
      role,
    });

    res.status(201).json({ success: true, token, user });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/auth/login
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { user, token } = await authService.login({ email, password });

    res.json({ success: true, token, user });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/auth/me  (protected)
 */
const getMe = (req, res) => {
  res.json({ success: true, user: req.user });
};

module.exports = { register, login, getMe };
