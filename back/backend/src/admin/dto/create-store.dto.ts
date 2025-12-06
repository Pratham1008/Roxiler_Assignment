import {
    IsString,
    IsEmail,
    MinLength,
    MaxLength,
} from 'class-validator';

export class CreateStoreDto {
    @IsString()
    @MinLength(20)
    @MaxLength(60)
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    @MaxLength(400)
    address: string;
    
    @IsString()
    @MinLength(20)
    @MaxLength(60)
    ownerName: string;

    @IsEmail()
    ownerEmail: string;

    @IsString()
    @MinLength(8)
    @MaxLength(16)
    ownerPassword: string;

    @IsString()
    @MaxLength(400)
    ownerAddress: string;
}
