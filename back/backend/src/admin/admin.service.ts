import {ConflictException, Injectable} from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {Like, Repository} from 'typeorm';
import {User, UserRole} from '../models/user.entity';
import {Store} from '../models/store.entity';
import {Rating} from '../models/rating.entity';
import {CreateUserDto} from './dto/create-user.dto';
import {CreateStoreDto} from './dto/create-store.dto';
import {QueryDto} from './dto/query.dto';
import * as bcrypt from "bcrypt";

interface DashboardStats {
    totalUsers: number;
    totalStores: number;
    totalRatings: number;
}

@Injectable()
export class AdminService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
        @InjectRepository(Store)
        private storeRepository: Repository<Store>,
        @InjectRepository(Rating)
        private ratingRepository: Repository<Rating>,
    ) {}

    async getDashboardStats(): Promise<DashboardStats> {
        const [totalUsers, totalStores, totalRatings] = await Promise.all([
            this.userRepository.count(),
            this.storeRepository.count(),
            this.ratingRepository.count(),
        ]);

        return { totalUsers, totalStores, totalRatings };
    }

    async createUser(createUserDto: CreateUserDto): Promise<User> {
        const { email, ...userData } = createUserDto;

        const existingUser = await this.userRepository.findOne({ where: { email } });
        if (existingUser) {
            throw new ConflictException('Email already exists');
        }

        const hashedPassword = await bcrypt.hash(userData.password, 10);

        const user = this.userRepository.create({
            email,
            ...userData,
            role: createUserDto.role || UserRole.USER,
            password: hashedPassword,
        });

        return this.userRepository.save(user);
    }

    async createStore(createStoreDto: CreateStoreDto): Promise<{ store: Store; owner: User }> {
        const { email: storeEmail, ...storeData } = createStoreDto;

        const existingStore = await this.storeRepository.findOne({ where: { email: storeEmail } });
        if (existingStore) {
            throw new ConflictException('Store email already exists');
        }

        const existingOwner = await this.userRepository.findOne({
            where: { email: createStoreDto.ownerEmail }
        });
        if (existingOwner) {
            throw new ConflictException('Owner email already exists');
        }

        const store = this.storeRepository.create({
            name: storeData.name,
            email: storeEmail,
            address: storeData.address,
        });
        const savedStore = await this.storeRepository.save(store);

        const hashedPassword = await bcrypt.hash(createStoreDto.ownerPassword, 10);

        const owner = this.userRepository.create({
            name: createStoreDto.ownerName,
            email: createStoreDto.ownerEmail,
            password: hashedPassword,
            address: createStoreDto.ownerAddress,
            role: UserRole.STORE_OWNER,
            storeId: savedStore.id,
        });

        const savedOwner = await this.userRepository.save(owner);

        return { store: savedStore, owner: savedOwner };
    }

    async getStores(query: QueryDto): Promise<any[]> {
        const where: any = {};
        if (query.name) where.name = Like(`%${query.name}%`);
        if (query.email) where.email = Like(`%${query.email}%`);
        if (query.address) where.address = Like(`%${query.address}%`);

        const stores = await this.storeRepository.find({
            where,
            order: { [query.sortBy || 'name']: query.order || 'ASC' },
        });

        return await Promise.all(
            stores.map(async (store) => {
                const avgResult = await this.ratingRepository
                    .createQueryBuilder('rating')
                    .select('AVG(rating.rating)', 'avgRating')
                    .where('rating.storeId = :storeId', {storeId: store.id})
                    .getRawOne();

                return {
                    ...store,
                    averageRating: Number(avgResult?.avgRating || 0),
                };
            }),
        );
    }

    async getUsers(query: QueryDto): Promise<any[]> {
        const where: any = {};
        if (query.name) where.name = Like(`%${query.name}%`);
        if (query.email) where.email = Like(`%${query.email}%`);
        if (query.address) where.address = Like(`%${query.address}%`);
        if (query.role) where.role = query.role;

        const users = await this.userRepository.find({
            where,
            select: ['id', 'name', 'email', 'address', 'role', 'storeId'],
            order: { [query.sortBy || 'name']: query.order || 'ASC' },
        });

        return await Promise.all(
            users.map(async (user) => {
                let storeRating : number = 0;
                if (user.role === 'store_owner' && user.storeId) {
                    const avgResult = await this.ratingRepository
                        .createQueryBuilder('rating')
                        .select('AVG(rating.rating)', 'avgRating')
                        .where('rating.storeId = :storeId', {storeId: user.storeId})
                        .getRawOne();
                    storeRating = Number(avgResult?.avgRating || 0);
                }

                return {...user, storeRating};
            }),
        );
    }
}
