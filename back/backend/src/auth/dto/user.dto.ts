import {
    IsString,
    IsEmail,
    MinLength,
    MaxLength,
    IsEnum, IsNotEmpty,
} from 'class-validator';
import {UserRole} from "../../models/user.entity";

export class userDto {

    @IsNotEmpty()
    id: number;

    @IsString()
    @MinLength(10)
    @MaxLength(60)
    name: string;

    @IsEnum(UserRole)
    role: UserRole;

    @IsEmail()
    email: string;

    @IsString()
    @MaxLength(400)
    address: string;
}
