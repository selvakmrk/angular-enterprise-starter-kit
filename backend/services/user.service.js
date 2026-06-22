'use strict';

const User = require('../models/User');

/**
 * Get all users (paginated).
 * @param {{ page, limit, search }} options
 */
const getAll = async ({ page = 1, limit = 10, search = '' } = {}) => {
  const filter = search
    ? {
        $or: [
          { firstName: { $regex: search, $options: 'i' } },
          { lastName:  { $regex: search, $options: 'i' } },
          { email:     { $regex: search, $options: 'i' } },
        ],
      }
    : {};

  const skip = (page - 1) * limit;

  const [users, total] = await Promise.all([
    User.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }),
    User.countDocuments(filter),
  ]);

  return {
    users,
    pagination: { total, page, limit, pages: Math.ceil(total / limit) },
  };
};

/**
 * Get a single user by ID.
 * @param {string} id
 */
const getById = async (id) => {
  const user = await User.findById(id);
  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }
  return user;
};

/**
 * Create a new user.
 * @param {object} data
 */
const create = async (data) => {
  const user = await User.create(data);
  return user;
};

/**
 * Update a user by ID.
 * @param {string} id
 * @param {object} updates
 */
const update = async (id, updates) => {
  // Prevent password change via this method — use a dedicated endpoint
  delete updates.password;

  const user = await User.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  });

  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }

  return user;
};

/**
 * Soft-delete: deactivate a user.
 * @param {string} id
 */
const deactivate = async (id) => {
  const user = await User.findByIdAndUpdate(
    id,
    { active: false },
    { new: true }
  );

  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }

  return user;
};

module.exports = { getAll, getById, create, update, deactivate };
