import {
    Controller,
    Get,
    Post,
    Body,
    Query,
    UseGuards,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { CreateUserDto } from './dto/create-user.dto';
import { CreateStoreDto } from './dto/create-store.dto';
import { QueryDto } from './dto/query.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { DashboardStats } from '../types';

@ApiTags('admin')
@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AdminController {
    constructor(private readonly adminService: AdminService) {}

    @Get('dashboard')
    @Roles('admin')
    @ApiOperation({ summary: 'Get admin dashboard stats' })
    async getDashboardStats():Promise<DashboardStats> {
        return this.adminService.getDashboardStats();
    }

    @Post('users')
    @Roles('admin')
    @ApiOperation({ summary: 'Create new user (any role)' })
    async createUser(@Body() createUserDto: CreateUserDto) {
        const user = await this.adminService.createUser(createUserDto);
        return {
            message: 'User created successfully',
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                address: user.address,
                role: user.role,
            },
        };
    }

    @Post('stores')
    @Roles('admin')
    @ApiOperation({ summary: 'Create store + owner account' })
    async createStore(@Body() createStoreDto: CreateStoreDto) {
        const result = await this.adminService.createStore(createStoreDto);
        return {
            message: 'Store and owner created successfully',
            store: result.store,
            owner: {
                id: result.owner.id,
                name: result.owner.name,
                email: result.owner.email,
            },
        };
    }

    @Get('stores')
    @Roles('admin')
    @ApiOperation({ summary: 'List stores with filters' })
    @ApiQuery({ name: 'name', required: false })
    @ApiQuery({ name: 'email', required: false })
    @ApiQuery({ name: 'address', required: false })
    async getStores(@Query() query: QueryDto) {
        return this.adminService.getStores(query);
    }

    @Get('users')
    @Roles('admin')
    @ApiOperation({ summary: 'List users with filters' })
    @ApiQuery({ name: 'name', required: false })
    @ApiQuery({ name: 'email', required: false })
    @ApiQuery({ name: 'role', required: false })
    async getUsers(@Query() query: QueryDto) {
        return this.adminService.getUsers(query);
    }
}
