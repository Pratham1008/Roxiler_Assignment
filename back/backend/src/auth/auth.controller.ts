import {
    Controller,
    Post,
    Body,
    Put,
    UseGuards,
    Request,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('signup')
    @ApiOperation({ summary: 'User registration' })
    @ApiResponse({ status: 201, description: 'User created successfully' })
    async signup(@Body() signupDto: SignupDto) {
        return {
            message: 'User registered successfully',
            ...await this.authService.signup(signupDto),
        };
    }

    @Post('login')
    @ApiOperation({ summary: 'User login' })
    @ApiResponse({ status: 200, description: 'Login successful' })
    async login(@Body() loginDto: LoginDto) {
        return {
            message: 'Login successful',
            ...await this.authService.login(loginDto),
        };
    }

    @Put('update-password')
    @UseGuards(JwtAuthGuard)
    @ApiOperation({ summary: 'Update user password' })
    @ApiResponse({ status: 200, description: 'Password updated' })
    async updatePassword(
        @Request() req,
        @Body() updatePasswordDto: UpdatePasswordDto,
    ) {
        await this.authService.updatePassword(req.user.id, updatePasswordDto);
        return { message: 'Password updated successfully' };
    }
}
