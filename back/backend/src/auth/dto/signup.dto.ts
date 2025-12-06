import {
    IsString,
    IsEmail,
    MinLength,
    MaxLength,
    Matches,
} from 'class-validator';

export class SignupDto {
    @IsString()
    @MinLength(2)
    @MaxLength(60)
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    @MinLength(8)
    @MaxLength(16)
    @Matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])/, {
        message: 'Password must contain 1 uppercase & 1 special character',
    })
    password: string;

    @IsString()
    @MaxLength(400)
    address: string;
}
