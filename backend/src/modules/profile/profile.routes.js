const express = require('express');
const router = express.Router();
const c = require('./profile.controller');
const { verifyJWT } = require('../auth/auth.middleware');

router.use(verifyJWT);

router.get('/', c.getProfile);
router.put('/', c.updateProfile);

// Education
router.post('/education', c.addEducation);
router.put('/education/:id', c.updateEducation);
router.delete('/education/:id', c.deleteEducation);

// Skills
router.post('/skills', c.addSkill);
router.put('/skills/:id', c.updateSkill);
router.delete('/skills/:id', c.deleteSkill);

// Experience
router.post('/experience', c.addExperience);
router.put('/experience/:id', c.updateExperience);
router.delete('/experience/:id', c.deleteExperience);

// Projects
router.post('/projects', c.addProject);
router.put('/projects/:id', c.updateProject);
router.delete('/projects/:id', c.deleteProject);

// Certifications
router.post('/certifications', c.addCertification);
router.put('/certifications/:id', c.updateCertification);
router.delete('/certifications/:id', c.deleteCertification);

module.exports = router;
