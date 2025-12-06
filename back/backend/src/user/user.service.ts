import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Store } from '../models/store.entity';
import { Rating } from '../models/rating.entity';
import { QueryDto } from '../admin/dto/query.dto';

interface StoreWithRating extends Store {
    averageRating: number;
    userRating?: number;
}

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(Store)
        private storeRepository: Repository<Store>,
        @InjectRepository(Rating)
        private ratingRepository: Repository<Rating>,
    ) {}

    async getStores(query: QueryDto): Promise<StoreWithRating[]> {
        const where: any = {};
        if (query.name) where.name = Like(`%${query.name}%`);
        if (query.address) where.address = Like(`%${query.address}%`);

        const stores = await this.storeRepository.find({
            where,
            order: { [query.sortBy || 'name']: query.order || 'ASC' },
        });

        return Promise.all(
            stores.map(async (store) => {
                const avgResult = await this.ratingRepository
                    .createQueryBuilder('rating')
                    .select('AVG(rating.rating)', 'avgRating')
                    .where('rating.storeId = :storeId', { storeId: store.id })
                    .getRawOne();

                const userRatingResult = await this.ratingRepository
                    .createQueryBuilder('rating')
                    .select('rating.rating', 'userRating')
                    .where('rating.storeId = :storeId', { storeId: store.id })
                    .andWhere('rating.userId = :userId', { userId: 1 }) // From JWT
                    .getRawOne();

                return {
                    ...store,
                    averageRating: Number(avgResult?.avgRating || 0),
                    userRating: Number(userRatingResult?.userRating || 0),
                };
            }),
        );
    }

    async submitRating(userId: number, storeId: number, rating: number): Promise<any> {
        const store = await this.storeRepository.findOne({ where: { id: storeId } });
        if (!store) {
            throw new NotFoundException('Store not found');
        }

        const existingRating = await this.ratingRepository.findOne({
            where: { userId, storeId },
        });

        if (existingRating) {
            existingRating.rating = rating;
            await this.ratingRepository.save(existingRating);
            return { message: 'Rating updated successfully', rating: existingRating };
        } else {
            const newRating = this.ratingRepository.create({ userId, storeId, rating });
            const savedRating = await this.ratingRepository.save(newRating);
            return { message: 'Rating submitted successfully', rating: savedRating };
        }
    }
}
