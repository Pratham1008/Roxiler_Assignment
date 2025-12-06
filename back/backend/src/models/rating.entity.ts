import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    JoinColumn,
    Unique,
} from 'typeorm';
import { User } from './user.entity';
import { Store } from './store.entity';

@Entity('Ratings')
@Unique(['userId', 'storeId'])
export class Rating {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    userId: number;

    @Column()
    storeId: number;

    @Column({ type: 'int', width: 1 })
    rating: number;

    @ManyToOne(() => User, user => user.ratings)
    @JoinColumn({ name: 'userId' })
    user: User;

    @ManyToOne(() => Store, store => store.ratings)
    @JoinColumn({ name: 'storeId' })
    store: Store;
}
