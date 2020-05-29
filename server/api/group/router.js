const router = (require('express')).Router();
const reqRole = require('../../middleware/privilege.js');
const controller = require('./group.controller.js');

router.get('/list', controller.getAll);

module.exports = router;