const router = (require('express')).Router();
const reqRole = require('../../middleware/privilege.js');
const controller = require('./report.controller.js');

router.get('/list', controller.getAll);
router.get('/name', controller.getByName);

module.exports = router;