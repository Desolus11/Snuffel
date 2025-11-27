const express = require('express');
const router = express.Router();

// Import controller methods
const { getClients, createClient, updateClient, deleteClient } = require('../controllers/clients');

router.route('/').get(getClients).post(createClient);
router.route('/:id').put(updateClient).delete(deleteClient);

module.exports = router;
