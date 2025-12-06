import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToMany,
    OneToOne,
} from 'typeorm';
import { User } from './user.entity';
import { Rating } from './rating.entity';

@Entity('Stores')
export class Store {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 60 })
    name: string;

    @Column({ unique: true })
    email: string;

    @Column({ length: 400 })
    address: string;

    @OneToMany(() => Rating, rating => rating.store)
    ratings: Rating[];

    @OneToOne(() => User, user => user.ownedStore)
    owner: User;
}
