import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StoreController } from './store.controller';
import { StoreService } from './store.service';
import { Store } from '../models/store.entity';
import { Rating } from '../models/rating.entity';
import { User } from '../models/user.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Store, Rating, User])],
    controllers: [StoreController],
    providers: [StoreService],
})
export class StoreModule {}
