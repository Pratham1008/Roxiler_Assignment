const { Store, Rating, User } = require('../model');
const sequelize = require('../config/database');

exports.getDashboard = async (req, res) => {
    try {
        const storeId = req.user.storeId;

        if (!storeId) {
            return res.status(400).json({ message: 'No store associated with this account' });
        }

        const store = await Store.findByPk(storeId, {
            include: [{
                model: Rating,
                attributes: [],
                required: false
            }],
            attributes: {
                include: [
                    [
                        sequelize.fn('COALESCE', sequelize.fn('AVG', sequelize.col('Ratings.rating')), 0),
                        'averageRating'
                    ]
                ]
            },
            group: ['Store.id']
        });

        const ratings = await Rating.findAll({
            where: { storeId },
            include: [{
                model: User,
                attributes: ['id', 'name', 'email']
            }],
            order: [['createdAt', 'DESC']]
        });

        res.json({
            store,
            ratings
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
