const router = (require('express')).Router();
const reqRole = require('../../middleware/privilege.js');
const controller = require('./user.controller.js');

router.get('/list', controller.getAll);

module.exports = router;