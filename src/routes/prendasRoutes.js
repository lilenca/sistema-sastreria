const express = require('express');
const router = express.Router();
const prendasController = require('../controllers/prendasController');

router.get('/', prendasController.getPrendas);
router.get('/:id', prendasController.getPrendaById);
router.post('/', prendasController.createPrenda);
router.put('/:id', prendasController.updatePrenda);
router.delete('/:id', prendasController.deletePrenda);

module.exports = router;
