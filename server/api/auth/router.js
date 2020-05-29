const router = (require('express')).Router();
const authMiddleware = require("../../middleware/auth").apiAuth;
const reqRole = require('../../middleware/privilege.js');
const controller = require('./auth.controller.js');

router.post('/logout', controller.logout);
router.post('/login', controller.login);
// router.post('/register', controller.register);
router.get('/check', authMiddleware, reqRole(["normal"]), controller.check);


module.exports = router;