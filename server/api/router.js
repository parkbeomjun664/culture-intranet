const router = (require('express')).Router();

router.use('/auth', require('./auth/router.js'));
router.use('/report', require('./report/router.js'));
router.use('/loc', require('./loc/router.js'));
router.use('/group', require('./group/router.js'));
router.use('/user', require('./user/router.js'));

module.exports = router;