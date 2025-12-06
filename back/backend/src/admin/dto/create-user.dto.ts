import {
    IsString,
    IsEmail,
    MinLength,
    MaxLength,
    IsEnum,
    IsOptional,
} from 'class-validator';
import { UserRole } from '../../models/user.entity';

export class CreateUserDto {
    @IsString()
    @MinLength(2)
    @MaxLength(60)
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    @MinLength(8)
    @MaxLength(16)
    password: string;

    @IsString()
    @MaxLength(400)
    address: string;

    @IsEnum(UserRole)
    @IsOptional()
    role?: UserRole;
}
