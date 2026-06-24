const express = require('express');
const router = express.Router();
const c = require('./admin.controller');
const { verifyJWT, requireAdmin } = require('../auth/auth.middleware');

router.use(verifyJWT, requireAdmin);

router.get('/stats', c.getStats);
router.get('/users', c.getUsers);
router.put('/users/:id/toggle', c.toggleUserStatus);

module.exports = router;
