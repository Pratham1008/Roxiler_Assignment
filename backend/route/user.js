const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const { getStores, submitRating } = require('../controller/userController');
const { ratingValidation, validate } = require('../middleware/validation');

router.use(auth, authorize('user'));

router.get('/stores', getStores);
router.post('/ratings', ratingValidation, validate, submitRating);

module.exports = router;
