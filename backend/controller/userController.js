const { Store, Rating, User } = require('../model');
const { Op } = require('sequelize');
const sequelize = require('../config/database');

exports.getStores = async (req, res) => {
    try {
        const { sortBy = 'name', order = 'ASC', name, address } = req.query;

        const where = {};
        if (name) where.name = { [Op.iLike]: `%${name}%` };
        if (address) where.address = { [Op.iLike]: `%${address}%` };

        const stores = await Store.findAll({
            where,
            include: [
                {
                    model: Rating,
                    attributes: [],
                    required: false
                }
            ],
            attributes: {
                include: [
                    [
                        sequelize.fn('COALESCE', sequelize.fn('AVG', sequelize.col('Ratings.rating')), 0),
                        'averageRating'
                    ],
                    [
                        sequelize.literal(`(
              SELECT rating FROM "Ratings" 
              WHERE "Ratings"."storeId" = "Store"."id" 
              AND "Ratings"."userId" = ${req.user.id}
              LIMIT 1
            )`),
                        'userRating'
                    ]
                ]
            },
            group: ['Store.id'],
            order: [[sortBy, order.toUpperCase()]],
            subQuery: false
        });

        res.json(stores);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.submitRating = async (req, res) => {
    try {
        const { storeId, rating } = req.body;

        const store = await Store.findByPk(storeId);
        if (!store) {
            return res.status(404).json({ message: 'Store not found' });
        }

        const [ratingRecord, created] = await Rating.findOrCreate({
            where: { userId: req.user.id, storeId },
            defaults: { rating }
        });

        if (!created) {
            ratingRecord.rating = rating;
            await ratingRecord.save();
        }

        res.json({
            message: created ? 'Rating submitted successfully' : 'Rating updated successfully',
            rating: ratingRecord
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
