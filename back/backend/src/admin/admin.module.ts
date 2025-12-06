import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { User } from '../models/user.entity';
import { Store } from '../models/store.entity';
import { Rating } from '../models/rating.entity';

@Module({
    imports: [TypeOrmModule.forFeature([User, Store, Rating])],
    controllers: [AdminController],
    providers: [AdminService],
})
export class AdminModule {}
