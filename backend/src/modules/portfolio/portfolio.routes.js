const express = require('express');
const router = express.Router();
const c = require('./portfolio.controller');
const { verifyJWT } = require('../auth/auth.middleware');

router.get('/templates', verifyJWT, c.getTemplates);
router.get('/preview', verifyJWT, c.getPreview);
router.get('/', verifyJWT, c.getPortfolio);
router.put('/template', verifyJWT, c.selectTemplate);
router.post('/publish', verifyJWT, c.publish);
router.delete('/publish', verifyJWT, c.unpublish);
router.get('/public/:slug', c.getPublicPortfolio);

module.exports = router;
