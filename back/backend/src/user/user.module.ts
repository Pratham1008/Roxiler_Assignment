import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { Store } from '../models/store.entity';
import { Rating } from '../models/rating.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Store, Rating])],
    controllers: [UserController],
    providers: [UserService],
})
export class UserModule {}
