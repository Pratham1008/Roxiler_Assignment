import { IsOptional, IsString, IsEnum } from 'class-validator';
import { Transform } from 'class-transformer';
import { UserRole } from '../../models/user.entity';

export class QueryDto {
    @IsOptional()
    @IsString()
    @Transform(({ value }) => value || 'name')
    sortBy?: string;

    @IsOptional()
    @IsString()
    @Transform(({ value }) => value || 'ASC')
    order?: string;

    @IsOptional()
    @IsString()
    name?: string;

    @IsOptional()
    @IsString()
    email?: string;

    @IsOptional()
    @IsString()
    address?: string;

    @IsOptional()
    @IsEnum(UserRole)
    role?: UserRole;
}
