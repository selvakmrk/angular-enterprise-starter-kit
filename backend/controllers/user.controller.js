'use strict';

const userService = require('../services/user.service');

/**
 * GET /api/users
 */
const getAll = async (req, res, next) => {
  try {
    const { page, limit, search } = req.query;
    const result = await userService.getAll({
      page: Number(page) || 1,
      limit: Number(limit) || 10,
      search: search || '',
    });

    res.json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/users/:id
 */
const getById = async (req, res, next) => {
  try {
    const user = await userService.getById(req.params.id);
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/users
 */
const create = async (req, res, next) => {
  try {
    const user = await userService.create(req.body);
    res.status(201).json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/users/:id
 */
const update = async (req, res, next) => {
  try {
    const user = await userService.update(req.params.id, req.body);
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/users/:id  (soft delete)
 */
const deactivate = async (req, res, next) => {
  try {
    await userService.deactivate(req.params.id);
    res.json({ success: true, message: 'User deactivated' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById, create, update, deactivate };
