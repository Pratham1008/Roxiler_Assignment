const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const { getDashboard } = require('../controller/storeController');

router.use(auth, authorize('store_owner'));

router.get('/dashboard', getDashboard);

module.exports = router;
