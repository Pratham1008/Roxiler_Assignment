import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Store } from '../models/store.entity';
import { Rating } from '../models/rating.entity';
import { User } from '../models/user.entity';

@Injectable()
export class StoreService {
    constructor(
        @InjectRepository(Store)
        private storeRepository: Repository<Store>,
        @InjectRepository(Rating)
        private ratingRepository: Repository<Rating>,
        @InjectRepository(User)
        private userRepository: Repository<User>,
    ) {}

    async getDashboard(userId: number) {
        const user = await this.userRepository.findOne({
            where: { id: userId },
            relations: ['ownedStore', 'ownedStore.ratings'],
        });

        if (!user?.storeId) {
            throw new Error('No store associated with this account');
        }

        const store = await this.storeRepository.findOne({
            where: { id: user.storeId },
            relations: ['ratings', 'ratings.user'],
        });

        if (!store) {
            throw new Error('Store not found');
        }

        const avgResult = await this.ratingRepository
            .createQueryBuilder('rating')
            .select('AVG(rating.rating)', 'avgRating')
            .where('rating.storeId = :storeId', { storeId: store.id })
            .getRawOne();

        const storeWithAvg = {
            ...store,
            averageRating: Number(avgResult?.avgRating || 0),
        };

        return {
            store: storeWithAvg,
            ratings: store.ratings || [],
        };
    }
}
