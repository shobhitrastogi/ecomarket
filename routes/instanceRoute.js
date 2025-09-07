const express =require('express')
const router = express.Router()
const instanceController = require('../controllers/instanceController')
router.post('/',instanceController.createInstance)
router.get('/',instanceController.getInstances)
router.get('/:id', instanceController.getInstanceById);
router.put('/:id', instanceController.updateInstance);
router.delete('/:id', instanceController.deleteInstance);

module.exports = router