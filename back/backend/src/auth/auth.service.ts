import {ConflictException, Injectable, UnauthorizedException} from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {Repository} from 'typeorm';
import {JwtService} from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import {User, UserRole} from '../models/user.entity';
import {SignupDto} from './dto/signup.dto';
import {LoginDto} from './dto/login.dto';
import {UpdatePasswordDto} from './dto/update-password.dto';
import {userDto} from "./dto/user.dto";

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
        private jwtService: JwtService,
    ) {}

    async signup(createUserDto: SignupDto): Promise<{ token: string; user: userDto }> {
        const { email, ...userData } = createUserDto;

        const existingUser = await this.userRepository.findOne({ where: { email } });
        if (existingUser) {
            throw new ConflictException('Email already registered');
        }

        const hashedPassword = await bcrypt.hash(userData.password, 10);

        const user = this.userRepository.create({
            email,
            ...userData,
            role: UserRole.USER,
            password: hashedPassword,
        });

        await this.userRepository.save(user);

        const token = this.jwtService.sign({ id: user.id });

        return {
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                address: user.address,
                role: user.role,
            },
        };
    }

    async login(loginDto: LoginDto): Promise<{ token: string; user: userDto }> {
        const { email, password } = loginDto;

        const user = await this.userRepository.findOne({
            where: { email },
            select: ['id', 'name', 'email', 'password', 'address', 'role', 'storeId'],
        });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const token = this.jwtService.sign({ id: user.id });

        return {
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                address: user.address,
                role: user.role,
            },
        };
    }

    async updatePassword(userId: number, updatePasswordDto: UpdatePasswordDto): Promise<void> {
        const { currentPassword, newPassword } = updatePasswordDto;

        const user = await this.userRepository.findOne({
            where: { id: userId },
            select: ['id', 'password'],
        });

        if (!user || !(await bcrypt.compare(currentPassword, user.password))) {
            throw new UnauthorizedException('Current password is incorrect');
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await this.userRepository.update(userId, { password: hashedPassword });
    }
}
