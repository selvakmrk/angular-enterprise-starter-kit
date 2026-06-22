'use strict';

/**
 * Request body validation middleware.
 * Pass an array of field names that are required in req.body.
 *
 * Usage:
 *   router.post('/login', validate(['email', 'password']), controller)
 *
 * @param {string[]} fields
 */
const validate = (fields) => {
  return (req, res, next) => {
    const missing = fields.filter(
      (f) => req.body[f] === undefined || req.body[f] === null || req.body[f] === ''
    );

    if (missing.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missing.join(', ')}`,
      });
    }

    next();
  };
};

module.exports = { validate };
