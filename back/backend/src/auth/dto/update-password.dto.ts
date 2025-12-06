import { IsString, MinLength, MaxLength, Matches } from 'class-validator';

export class UpdatePasswordDto {
    @IsString()
    @MinLength(8)
    @MaxLength(16)
    @Matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])/)
    currentPassword: string;

    @IsString()
    @MinLength(8)
    @MaxLength(16)
    @Matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])/)
    newPassword: string;
}
