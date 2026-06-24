const express = require('express');
const router = express.Router();
const { verifyJWT } = require('../auth/auth.middleware');
const { uploadMiddleware, uploadPhoto } = require('./upload.controller');

router.post('/photo', verifyJWT, uploadMiddleware, uploadPhoto);

module.exports = router;
