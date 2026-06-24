const express = require('express');
const router = express.Router();
const { verifyJWT } = require('../auth/auth.middleware');
const { generateResume } = require('./pdf.controller');

router.get('/resume', verifyJWT, generateResume);

module.exports = router;
