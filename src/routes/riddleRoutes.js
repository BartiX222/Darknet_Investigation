const router = require('express').Router();
const controller = require('../controllers/riddleController');
const path = require('path');

router.get('/riddles/tutaj', controller.level1);
router.get('/riddles/4', controller.level2);
router.get('/riddles/4/cien', controller.level3);
router.get('/riddles/67/cien', controller.level4);

module.exports = router;

