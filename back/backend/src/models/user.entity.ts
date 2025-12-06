import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    BeforeInsert,
    BeforeUpdate,
    OneToMany,
    OneToOne,
    JoinColumn,
} from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Store } from './store.entity';
import { Rating } from './rating.entity';

export enum UserRole {
    ADMIN = 'admin',
    USER = 'user',
    STORE_OWNER = 'store_owner',
}

@Entity('Users')
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 60 })
    name: string;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    @Column({ length: 400 })
    address: string;

    @Column({
        type: 'enum',
        enum: UserRole,
        default: UserRole.USER,
    })
    role: UserRole;

    @Column({ nullable: true })
    storeId: number;

    @OneToOne(() => Store, store => store.owner)
    @JoinColumn({ name: 'storeId' })
    ownedStore: Store;

    @OneToMany(() => Rating, rating => rating.user)
    ratings: Rating[];

    @BeforeInsert()
    @BeforeUpdate()
    async hashPassword() {
        if (this.password) {
            const salt = await bcrypt.genSalt(10);
            this.password = await bcrypt.hash(this.password, salt);
        }
    }

    async comparePassword(candidatePassword: string): Promise<boolean> {
        return bcrypt.compare(candidatePassword, this.password);
    }
}
