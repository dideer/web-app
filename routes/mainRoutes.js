const express = require('express');
const router = express.Router();

const homeController = require('../controllers/homeController');
const aboutController = require('../controllers/aboutController');
const contactController = require('../controllers/contactController');

// Routes
router.get('/', homeController.getHome);
router.get('/about', aboutController.getAbout);
router.get('/contact', contactController.getContact);

module.exports = router;
