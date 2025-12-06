const sequelize = require('../config/database');
const { User, Store, Rating } = require('../model');
const { Op } = require('sequelize');

exports.getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.count({ where: { role: { [Op.ne]: 'admin' } } });
        const totalStores = await Store.count();
        const totalRatings = await Rating.count();

        res.json({
            totalUsers,
            totalStores,
            totalRatings
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.createUser = async (req, res) => {
    try {
        const { name, email, password, address, role } = req.body;

        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already exists' });
        }

        const user = await User.create({
            name,
            email,
            password,
            address,
            role: role || 'user'
        });

        res.status(201).json({
            message: 'User created successfully',
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                address: user.address,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.createStore = async (req, res) => {
    try {
        const { name, email, address, ownerName, ownerEmail, ownerPassword, ownerAddress } = req.body;

        const existingStore = await Store.findOne({ where: { email } });
        if (existingStore) {
            return res.status(400).json({ message: 'Store email already exists' });
        }

        const store = await Store.create({ name, email, address });

        const owner = await User.create({
            name: ownerName,
            email: ownerEmail,
            password: ownerPassword,
            address: ownerAddress,
            role: 'store_owner',
            storeId: store.id
        });

        res.status(201).json({
            message: 'Store and owner created successfully',
            store: {
                id: store.id,
                name: store.name,
                email: store.email,
                address: store.address
            },
            owner: {
                id: owner.id,
                name: owner.name,
                email: owner.email
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.getStores = async (req, res) => {
    try {
        const { sortBy = 'name', order = 'ASC', name, email, address } = req.query;

        const where = {};
        if (name) where.name = { [Op.iLike]: `%${name}%` };
        if (email) where.email = { [Op.iLike]: `%${email}%` };
        if (address) where.address = { [Op.iLike]: `%${address}%` };

        const stores = await Store.findAll({
            where,
            order: [[sortBy, order.toUpperCase()]],
        });

        const storesWithAvg = await Promise.all(
            stores.map(async (s) => {
                const avg = await Rating.findOne({
                    where: { storeId: s.id },
                    attributes: [
                        [sequelize.fn('AVG', sequelize.col('rating')), 'averageRating'],
                    ],
                    raw: true,
                });

                return {
                    ...s.toJSON(),
                    averageRating: Number(avg?.averageRating || 0),
                };
            })
        );

        res.json(storesWithAvg);
    } catch (error) {
        console.error('getStores error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const { sortBy = 'name', order = 'ASC', name, email, address, role } = req.query;

        const where = {};
        if (name) where.name = { [Op.iLike]: `%${name}%` };
        if (email) where.email = { [Op.iLike]: `%${email}%` };
        if (address) where.address = { [Op.iLike]: `%${address}%` };
        if (role) where.role = role;

        const users = await User.findAll({
            where,
            attributes: { exclude: ['password'] },
            order: [[sortBy, order.toUpperCase()]],
        });

        const usersWithRating = await Promise.all(
            users.map(async (u) => {
                let storeRating = null;

                if (u.role === 'store_owner' && u.storeId) {
                    const avg = await Rating.findOne({
                        where: { storeId: u.storeId },
                        attributes: [
                            [sequelize.fn('AVG', sequelize.col('rating')), 'averageRating'],
                        ],
                        raw: true,
                    });
                    storeRating = Number(avg?.averageRating || 0);
                }

                return {
                    ...u.toJSON(),
                    storeRating,
                };
            })
        );

        res.json(usersWithRating);
    } catch (error) {
        console.error('getUsers error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};


exports.getUserDetails = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findByPk(id, {
            attributes: { exclude: ['password'] },
            include: [{
                model: Store,
                as: 'ownedStore',
                required: false,
                include: [{
                    model: Rating,
                    attributes: []
                }],
                attributes: {
                    include: [
                        [
                            sequelize.fn('COALESCE', sequelize.fn('AVG', sequelize.col('ownedStore.Ratings.rating')), 0),
                            'averageRating'
                        ]
                    ]
                }
            }]
        });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
