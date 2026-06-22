'use strict';

const { Router } = require('express');
const {
  getAll,
  getById,
  create,
  update,
  deactivate,
} = require('../controllers/user.controller');
const { protect, authorize } = require('../middleware/auth.middleware');
const { validate } = require('../middleware/validate.middleware');

const router = Router();

// All user routes require authentication
router.use(protect);

// GET  /api/users?page=1&limit=10&search=
router.get('/', getAll);

// GET  /api/users/:id
router.get('/:id', getById);

// POST /api/users  — ADMIN / MANAGER only
router.post(
  '/',
  authorize('ADMIN', 'MANAGER'),
  validate(['firstName', 'lastName', 'email', 'password']),
  create
);

// PUT  /api/users/:id  — ADMIN / MANAGER only
router.put('/:id', authorize('ADMIN', 'MANAGER'), update);

// DELETE /api/users/:id  — ADMIN only (soft-delete)
router.delete('/:id', authorize('ADMIN'), deactivate);

module.exports = router;
