import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { AdminModule } from './admin/admin.module';
import { UserModule } from './user/user.module';
import { StoreModule } from './store/store.module';
import { User } from './models/user.entity';
import { Store } from './models/store.entity';
import { Rating } from './models/rating.entity';

@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        TypeOrmModule.forRoot({
            type: 'postgres',
            url: process.env.DATABASE_URL,
            entities: [User, Store, Rating],
            synchronize: true,
            ssl: { rejectUnauthorized: false },
        }),
        AuthModule,
        AdminModule,
        UserModule,
        StoreModule,
    ],
})
export class AppModule {}
