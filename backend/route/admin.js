const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const {
    getDashboardStats,
    createUser,
    createStore,
    getStores,
    getUsers,
    getUserDetails
} = require('../controller/adminController');
const { userValidation, storeValidation, validate } = require('../middleware/validation');

router.use(auth, authorize('admin'));

router.get('/dashboard', getDashboardStats);
router.post('/users', userValidation, validate, createUser);
router.post('/stores', storeValidation, validate, createStore);
router.get('/stores', getStores);
router.get('/users', getUsers);
router.get('/users/:id', getUserDetails);

module.exports = router;
