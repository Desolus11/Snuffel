const express = require('express');
const router = express.Router();

// Import controller methods
const { getServices, createService, updateService, deleteService } = require('../controllers/services');

router.route('/').get(getServices).post(createService);
router.route('/:id').put(updateService).delete(deleteService);

module.exports = router;
