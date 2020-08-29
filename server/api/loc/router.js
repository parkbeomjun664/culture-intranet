const router = (require('express')).Router();
const reqRole = require('../../middleware/privilege.js');
const masterController = require('./loc.master.controller.js');
const statusController = require('./loc.status.controller.js');

// Master
router.get('/master/list', masterController.getAll);
router.get('/master/id', masterController.getById);


// Status
router.get('/status/list', statusController.getAll);
router.get('/status/lotId', statusController.getByLotId);
router.get('/status/locId', statusController.getByLocId);

router.get('/status/count/date', statusController.getCountByDate);
router.get('/status/count/country', statusController.getCountByCountry);

module.exports = router;