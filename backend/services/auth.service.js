'use strict';

const User = require('../models/User');
const { generateToken } = require('../utils/jwt.util');

/**
 * Register a new user.
 * @param {{ firstName, lastName, email, password, role }} data
 * @returns {{ user, token }}
 */
const register = async ({ firstName, lastName, email, password, role }) => {
  const existing = await User.findOne({ email });
  if (existing) {
    const err = new Error('Email is already registered');
    err.statusCode = 409;
    throw err;
  }

  const user = await User.create({ firstName, lastName, email, password, role });
  const token = generateToken({ id: user._id, role: user.role });

  return { user, token };
};

/**
 * Authenticate an existing user.
 * @param {{ email, password }} credentials
 * @returns {{ user, token }}
 */
const login = async ({ email, password }) => {
  // Explicitly select password (excluded by default via schema)
  const user = await User.findOne({ email }).select('+password');

  if (!user || !user.active) {
    const err = new Error('Invalid credentials');
    err.statusCode = 401;
    throw err;
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    const err = new Error('Invalid credentials');
    err.statusCode = 401;
    throw err;
  }

  const token = generateToken({ id: user._id, role: user.role });

  // Remove password from the object before returning
  user.password = undefined;

  return { user, token };
};

module.exports = { register, login };
